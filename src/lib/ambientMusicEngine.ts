// Motor de reprodução contínua das 3 faixas reais enviadas para o site
// Ordem da playlist: Instrumental moderno -> Jazz AM 1 -> Jazz AM 2 (loop contínuo)

type StateListener = (state: AmbientMusicState) => void;

export interface AmbientMusicState {
  isPlaying: boolean;
  isMutedByUser: boolean;
  awaitingInteraction: boolean;
}

const PLAYLIST: readonly string[] = [
  '/assets/aistudio/Instrumental_1_.mp3_f18254b0.mpeg',
  '/assets/aistudio/Jazz_AM_.mp3_10e8e064.mpeg',
  '/assets/aistudio/Jazz_AM_2_.mp3_97a03fd4.mpeg',
];

const SESSION_MUTE_KEY = 'pd_ambient_music_muted';
const TARGET_VOLUME = 0.42;

class AmbientMusicEngine {
  private audio: HTMLAudioElement | null = null;
  private currentTrackIndex = 0;
  private isPlaying = false;
  private isMutedByUser = false;
  private awaitingInteraction = false;
  private listeners = new Set<StateListener>();
  private interactionBound = false;
  private fadeTimer: number | null = null;
  private consecutiveErrors = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.isMutedByUser = window.sessionStorage.getItem(SESSION_MUTE_KEY) === '1';
      } catch {
        this.isMutedByUser = false;
      }
    }
  }

  subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  getState(): AmbientMusicState {
    return {
      isPlaying: this.isPlaying,
      isMutedByUser: this.isMutedByUser,
      awaitingInteraction: this.awaitingInteraction,
    };
  }

  private emit() {
    const snapshot = this.getState();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  private clearFadeTimer() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeVolumeTo(target: number, durationMs: number, onComplete?: () => void) {
    const audio = this.audio;
    if (!audio) {
      onComplete?.();
      return;
    }

    this.clearFadeTimer();
    const startVol = audio.volume;
    const delta = target - startVol;
    if (Math.abs(delta) < 0.005 || durationMs <= 0) {
      audio.volume = Math.max(0, Math.min(1, target));
      onComplete?.();
      return;
    }

    const steps = Math.max(1, Math.round(durationMs / 35));
    let currentStep = 0;

    this.fadeTimer = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      audio.volume = Math.max(0, Math.min(1, startVol + delta * progress));

      if (progress >= 1) {
        this.clearFadeTimer();
        onComplete?.();
      }
    }, 35);
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;

    if (!this.audio) {
      const audio = new Audio();
      audio.preload = 'none';
      audio.volume = 0;
      audio.src = PLAYLIST[this.currentTrackIndex];

      audio.addEventListener('ended', () => {
        this.consecutiveErrors = 0;
        this.advanceAndPlay();
      });

      audio.addEventListener('error', () => {
        if (!this.isPlaying) return;
        this.consecutiveErrors += 1;
        if (this.consecutiveErrors < PLAYLIST.length) {
          this.advanceAndPlay();
        } else {
          this.isPlaying = false;
          this.emit();
        }
      });

      this.audio = audio;
    }

    return this.audio;
  }

  private async advanceAndPlay() {
    const audio = this.ensureAudio();
    if (!audio || !this.isPlaying) return;

    this.currentTrackIndex = (this.currentTrackIndex + 1) % PLAYLIST.length;
    audio.src = PLAYLIST[this.currentTrackIndex];
    audio.currentTime = 0;
    audio.volume = 0;

    try {
      await audio.play();
      this.fadeVolumeTo(TARGET_VOLUME, 900);
    } catch {
      this.isPlaying = false;
      this.awaitingInteraction = true;
      this.emit();
      this.bindFirstInteractionResume();
    }
  }

  private bindFirstInteractionResume() {
    if (this.interactionBound || typeof window === 'undefined') return;
    this.interactionBound = true;

    const events = ['pointerdown', 'keydown', 'touchstart'] as const;
    const cleanup = () => {
      events.forEach((evt) => window.removeEventListener(evt, handleFirstGesture));
      this.interactionBound = false;
    };

    const handleFirstGesture = async () => {
      cleanup();
      if (this.isMutedByUser || this.isPlaying) return;
      await this.play(false);
    };

    events.forEach((evt) =>
      window.addEventListener(evt, handleFirstGesture, {passive: true, once: true})
    );
  }

  async initAutoStart() {
    if (this.isMutedByUser) {
      this.awaitingInteraction = false;
      this.emit();
      return;
    }

    await this.play(false);
  }

  async play(explicitUserClick = true) {
    if (explicitUserClick) {
      this.isMutedByUser = false;
      try {
        window.sessionStorage.removeItem(SESSION_MUTE_KEY);
      } catch {
        // ignore storage restrictions
      }
    }

    const audio = this.ensureAudio();
    if (!audio) return;

    if (this.isPlaying && !audio.paused) {
      this.fadeVolumeTo(TARGET_VOLUME, 600);
      return;
    }

    this.clearFadeTimer();
    audio.preload = 'auto';
    if (!audio.src) {
      audio.src = PLAYLIST[this.currentTrackIndex];
    }
    audio.volume = Math.min(audio.volume, 0.02);

    try {
      await audio.play();
      this.consecutiveErrors = 0;
      this.isPlaying = true;
      this.awaitingInteraction = false;
      this.fadeVolumeTo(TARGET_VOLUME, 1100);
      this.emit();
    } catch {
      // Navegador bloqueou reprodução automática antes do primeiro toque/clique
      this.isPlaying = false;
      this.awaitingInteraction = true;
      this.emit();
      this.bindFirstInteractionResume();
    }
  }

  pause(explicitUserClick = true) {
    if (explicitUserClick) {
      this.isMutedByUser = true;
      try {
        window.sessionStorage.setItem(SESSION_MUTE_KEY, '1');
      } catch {
        // ignore storage restrictions
      }
    }

    this.isPlaying = false;
    this.awaitingInteraction = false;
    this.emit();

    const audio = this.audio;
    if (!audio) return;

    this.fadeVolumeTo(0, 320, () => {
      if (!this.isPlaying) {
        audio.pause();
      }
    });
  }

  async toggle() {
    if (this.isPlaying) {
      this.pause(true);
    } else {
      await this.play(true);
    }
  }
}

export const ambientMusicEngine = new AmbientMusicEngine();
