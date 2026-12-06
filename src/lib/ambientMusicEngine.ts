// Motor musical em Web Audio API — Arranjo original de 16 compassos em Ré Menor (Dm, ~62 BPM)
// Estrutura emocional:
// Compassos 1–4:   Piano grave + Violoncelo (abertura íntima)
// Compassos 5–12:  Percussão cinematográfica orquestral (Gran Cassa, Tímpanos, Taiko, Frame Drum e Pratos) + Solo grave de Violoncelo
// Compassos 13–16: Decrescendo suave — a música vai abaixando até repousar novamente

type StateListener = (state: AmbientMusicState) => void;

export interface AmbientMusicState {
  isPlaying: boolean;
  isMutedByUser: boolean;
  awaitingInteraction: boolean;
}

interface TimedNote {
  step: number;
  freq: number;
  dur: number;
  vel?: number;
  slideFrom?: number;
}

interface DrumHit {
  step: number;
  type: 'granCassa' | 'taiko' | 'timpani' | 'frameDrum' | 'piatti' | 'cymbalSwell';
  vel?: number;
  freq?: number;
}

interface MeasureScore {
  dynamicMul: number;
  pianoBass: number[];
  pianoArp: TimedNote[];
  cello: TimedNote[];
  deepSolo: TimedNote[];
  drums: DrumHit[];
}

const N = {
  F1: 43.65,
  G1: 49.0,
  A1: 55.0,
  Bb1: 58.27,
  D2: 73.42,
  E2: 82.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  C3: 130.81,
  Cs3: 138.59,
  D3: 146.83,
  Eb3: 155.56,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  G3: 196.0,
  Ab3: 207.65,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
};

const STEP_SECONDS = 0.48; // ~62 BPM (colcheia = 0.48s = 125 BPM half-time trap)
const STEPS_PER_BAR = 8;
const BAR_DURATION = STEP_SECONDS * STEPS_PER_BAR;

function buildCinematicPercussion(
  rootFreq: number,
  variant: 'steady' | 'epic' | 'resolve'
): DrumHit[] {
  // Grade rítmica rigorosa em 4/4 (tempos 1=0, 2=2, 3=4, 4=6 e colcheias 1,3,5,7)
  // Sem frações soltas: cada batida acompanha o piano e sustenta o solo grave com firmeza
  const hits: DrumHit[] = [
    // Tempo 1 (step 0): Gran Cassa profunda + Tímpano afinado na tônica
    {step: 0, type: 'granCassa', vel: variant === 'epic' ? 1.0 : 0.92},
    {step: 0, type: 'timpani', vel: 0.78, freq: rootFreq},

    // Contratempo leve de feltro (colcheia "e" do tempo 1)
    {step: 1, type: 'frameDrum', vel: variant === 'epic' ? 0.36 : 0.28},

    // Tempo 2 (step 2): Taiko marcante respondendo ao tempo 1
    {step: 2, type: 'taiko', vel: variant === 'epic' ? 0.88 : 0.78},

    // Contratempo leve de feltro (colcheia "e" do tempo 2)
    {step: 3, type: 'frameDrum', vel: variant === 'epic' ? 0.4 : 0.3},

    // Tempo 3 (step 4): Gran Cassa + Taiko reforçando o meio do compasso
    {step: 4, type: 'granCassa', vel: variant === 'epic' ? 0.94 : 0.82},
    {step: 4, type: 'taiko', vel: variant === 'epic' ? 0.74 : 0.58},

    // Contratempo leve de feltro (colcheia "e" do tempo 3)
    {step: 5, type: 'frameDrum', vel: variant === 'epic' ? 0.38 : 0.28},

    // Tempo 4 (step 6): Taiko marcante + Tímpano fechando o compasso com peso
    {step: 6, type: 'taiko', vel: variant === 'epic' ? 0.92 : 0.82},
    {step: 6, type: 'timpani', vel: variant === 'epic' ? 0.66 : 0.52, freq: rootFreq},
  ];

  if (variant === 'steady' || variant === 'epic') {
    // Chamada limpa na última colcheia (step 7) levando direto para o tempo 1 seguinte
    hits.push({
      step: 7,
      type: variant === 'epic' ? 'taiko' : 'frameDrum',
      vel: variant === 'epic' ? 0.68 : 0.44,
    });
  }

  return hits;
}

const COMPOSITION: MeasureScore[] = [
  // ================= COMPASSOS 1–4: PIANO GRAVE + VIOLONCELO =================
  {
    // 1. Dm9
    dynamicMul: 0.82,
    pianoBass: [N.D2, N.D3],
    pianoArp: [
      {step: 0, freq: N.A3, dur: 2.6, vel: 0.72},
      {step: 1, freq: N.D4, dur: 2.2, vel: 0.66},
      {step: 2, freq: N.F4, dur: 2.4, vel: 0.74},
      {step: 4, freq: N.E4, dur: 2.0, vel: 0.64},
      {step: 6, freq: N.D4, dur: 2.0, vel: 0.6},
    ],
    cello: [
      {step: 0, freq: N.D3, dur: 1.9, vel: 0.88},
      {step: 4, freq: N.F3, dur: 1.85, vel: 0.94},
    ],
    deepSolo: [],
    drums: [],
  },
  {
    // 2. Bbmaj7
    dynamicMul: 0.86,
    pianoBass: [N.Bb1, N.Bb2],
    pianoArp: [
      {step: 0, freq: N.F3, dur: 2.6, vel: 0.72},
      {step: 1, freq: N.Bb3, dur: 2.4, vel: 0.68},
      {step: 2, freq: N.D4, dur: 2.4, vel: 0.76},
      {step: 4, freq: N.A3, dur: 2.2, vel: 0.66},
      {step: 6, freq: N.F3, dur: 1.8, vel: 0.58},
    ],
    cello: [
      {step: 0, freq: N.F3, dur: 1.4, vel: 0.88},
      {step: 3, freq: N.G3, dur: 1.0, vel: 0.86},
      {step: 5, freq: N.A3, dur: 1.6, vel: 0.96},
    ],
    deepSolo: [],
    drums: [],
  },
  {
    // 3. Gm9
    dynamicMul: 0.9,
    pianoBass: [N.G2, N.G3],
    pianoArp: [
      {step: 0, freq: N.Bb3, dur: 2.6, vel: 0.74},
      {step: 1, freq: N.D4, dur: 2.4, vel: 0.7},
      {step: 2, freq: N.A3, dur: 2.4, vel: 0.76},
      {step: 4, freq: N.G3, dur: 2.0, vel: 0.64},
      {step: 6, freq: N.D4, dur: 1.8, vel: 0.62},
    ],
    cello: [
      {step: 0, freq: N.Bb3, dur: 1.85, vel: 0.96},
      {step: 4, freq: N.A3, dur: 1.0, vel: 0.88},
      {step: 6, freq: N.G3, dur: 1.1, vel: 0.84},
    ],
    deepSolo: [],
    drums: [],
  },
  {
    // 4. A7sus4 -> A7 (prato crescente e rufo suave de tímpano preparando a percussão cinematográfica)
    dynamicMul: 0.94,
    pianoBass: [N.A1, N.A2],
    pianoArp: [
      {step: 0, freq: N.E3, dur: 2.2, vel: 0.72},
      {step: 1, freq: N.A3, dur: 2.2, vel: 0.7},
      {step: 2, freq: N.D4, dur: 1.8, vel: 0.74},
      {step: 4, freq: N.Cs4, dur: 2.2, vel: 0.82},
      {step: 6, freq: N.A3, dur: 1.8, vel: 0.68},
    ],
    cello: [
      {step: 0, freq: N.E3, dur: 1.85, vel: 0.92},
      {step: 4, freq: N.Cs3, dur: 1.9, vel: 0.9},
    ],
    deepSolo: [],
    drums: [
      {step: 4, type: 'cymbalSwell', vel: 0.82},
      {step: 5, type: 'timpani', vel: 0.34, freq: N.A1},
      {step: 6, type: 'timpani', vel: 0.48, freq: N.A1},
      {step: 7, type: 'taiko', vel: 0.64},
    ],
  },

  // ================= COMPASSOS 5–12: PERCUSSÃO CINEMATOGRÁFICA + SOLO GRAVE =================
  {
    // 5. Dm9 — Entrada marcante no tempo 1 (Gran Cassa, Piatti e Taiko no ritmo) + solo grave
    dynamicMul: 1.0,
    pianoBass: [N.D2],
    pianoArp: [
      {step: 0, freq: N.A3, dur: 2.3, vel: 0.62},
      {step: 2, freq: N.F4, dur: 2.1, vel: 0.6},
      {step: 4, freq: N.E4, dur: 1.9, vel: 0.56},
    ],
    cello: [],
    deepSolo: [
      {step: 0, freq: N.D3, dur: 1.35, vel: 0.95},
      {step: 3, freq: N.A3, dur: 1.45, vel: 1.0, slideFrom: N.F3},
      {step: 6, freq: N.G3, dur: 0.55, vel: 0.9},
      {step: 7, freq: N.F3, dur: 0.55, vel: 0.86},
    ],
    drums: [{step: 0, type: 'piatti', vel: 0.82}, ...buildCinematicPercussion(N.D2, 'steady')],
  },
  {
    // 6. Bbmaj7 — Pulso firme e cadenciado complementando o piano e o violoncelo
    dynamicMul: 1.02,
    pianoBass: [N.Bb1],
    pianoArp: [
      {step: 0, freq: N.F3, dur: 2.3, vel: 0.62},
      {step: 2, freq: N.D4, dur: 2.1, vel: 0.6},
      {step: 4, freq: N.A3, dur: 1.9, vel: 0.56},
    ],
    cello: [],
    deepSolo: [
      {step: 0, freq: N.D3, dur: 1.45, vel: 0.94, slideFrom: N.E3},
      {step: 3.5, freq: N.Bb3, dur: 1.5, vel: 1.02, slideFrom: N.G3},
      {step: 6.5, freq: N.A3, dur: 0.8, vel: 0.92},
    ],
    drums: buildCinematicPercussion(N.Bb1, 'steady'),
  },
  {
    // 7. Gm9 — Tímpanos e Taikos cravados nos tempos 1, 2, 3, 4
    dynamicMul: 1.04,
    pianoBass: [N.G2],
    pianoArp: [
      {step: 0, freq: N.Bb3, dur: 2.3, vel: 0.62},
      {step: 2, freq: N.D4, dur: 2.1, vel: 0.6},
      {step: 4, freq: N.A3, dur: 1.9, vel: 0.58},
    ],
    cello: [],
    deepSolo: [
      {step: 0, freq: N.G3, dur: 1.35, vel: 0.98},
      {step: 3, freq: N.Bb3, dur: 1.0, vel: 0.96},
      {step: 5, freq: N.A3, dur: 0.9, vel: 0.92},
      {step: 6.5, freq: N.G3, dur: 0.85, vel: 0.88},
    ],
    drums: buildCinematicPercussion(N.G2, 'steady'),
  },
  {
    // 8. A7 — Crescendo de pratos e virada precisa em colcheias preparando o clímax
    dynamicMul: 1.06,
    pianoBass: [N.A1],
    pianoArp: [
      {step: 0, freq: N.E3, dur: 2.2, vel: 0.62},
      {step: 2, freq: N.Cs4, dur: 2.2, vel: 0.66},
      {step: 4, freq: N.A3, dur: 1.8, vel: 0.58},
    ],
    cello: [],
    deepSolo: [
      {step: 0, freq: N.E3, dur: 1.5, vel: 0.94},
      {step: 3.5, freq: N.Cs3, dur: 1.15, vel: 0.9},
      {step: 6, freq: N.A3, dur: 1.0, vel: 1.0, slideFrom: N.E3},
    ],
    drums: [
      ...buildCinematicPercussion(N.A1, 'resolve'),
      {step: 4, type: 'cymbalSwell', vel: 0.86},
      {step: 7, type: 'taiko', vel: 0.86},
    ],
  },
  {
    // 9. Dm/F — Clímax cinematográfico com Gran Cassa, Taikos e Piatti
    dynamicMul: 1.1,
    pianoBass: [N.F2],
    pianoArp: [
      {step: 0, freq: N.A3, dur: 2.4, vel: 0.66},
      {step: 2, freq: N.F4, dur: 2.2, vel: 0.64},
      {step: 4, freq: N.D4, dur: 2.0, vel: 0.6},
    ],
    cello: [],
    deepSolo: [
      {step: 0, freq: N.D4, dur: 1.85, vel: 1.06, slideFrom: N.A3},
      {step: 4, freq: N.C4, dur: 0.95, vel: 0.98},
      {step: 6, freq: N.A3, dur: 1.1, vel: 0.96},
    ],
    drums: [{step: 0, type: 'piatti', vel: 0.92}, ...buildCinematicPercussion(N.F2, 'epic')],
  },
  {
    // 10. Bbmaj7 — Sustento orquestral amplo e intenso no grave
    dynamicMul: 1.08,
    pianoBass: [N.Bb1],
    pianoArp: [
      {step: 0, freq: N.F3, dur: 2.4, vel: 0.64},
      {step: 2, freq: N.D4, dur: 2.2, vel: 0.62},
      {step: 4, freq: N.A3, dur: 2.0, vel: 0.6},
    ],
    cello: [],
    deepSolo: [
      {step: 0, freq: N.Bb3, dur: 1.8, vel: 1.04, slideFrom: N.A3},
      {step: 4, freq: N.A3, dur: 0.95, vel: 0.96},
      {step: 6, freq: N.G3, dur: 1.05, vel: 0.92},
    ],
    drums: buildCinematicPercussion(N.Bb1, 'epic'),
  },
  {
    // 11. Gm7 -> Em7b5 — Descida lírica no grave com taikos mais suaves
    dynamicMul: 0.98,
    pianoBass: [N.G2, N.E2],
    pianoArp: [
      {step: 0, freq: N.Bb3, dur: 2.2, vel: 0.62},
      {step: 2, freq: N.D4, dur: 2.1, vel: 0.6},
      {step: 4, freq: N.G3, dur: 1.9, vel: 0.58},
    ],
    cello: [],
    deepSolo: [
      {step: 0, freq: N.F3, dur: 1.35, vel: 0.96},
      {step: 3, freq: N.E3, dur: 1.35, vel: 0.9},
      {step: 6, freq: N.D3, dur: 1.15, vel: 0.86},
    ],
    drums: buildCinematicPercussion(N.G2, 'resolve'),
  },
  {
    // 12. A7 — Percussão desacelera com solenidade antes do decrescendo
    dynamicMul: 0.88,
    pianoBass: [N.A1],
    pianoArp: [
      {step: 0, freq: N.E3, dur: 2.4, vel: 0.6},
      {step: 2, freq: N.Cs4, dur: 2.2, vel: 0.62},
      {step: 4, freq: N.A3, dur: 2.0, vel: 0.56},
    ],
    cello: [],
    deepSolo: [
      {step: 0, freq: N.E3, dur: 2.0, vel: 0.92, slideFrom: N.D3},
      {step: 4.5, freq: N.Cs3, dur: 1.6, vel: 0.84},
    ],
    drums: [
      {step: 0, type: 'granCassa', vel: 0.78},
      {step: 0, type: 'timpani', vel: 0.68, freq: N.A1},
      {step: 2, type: 'taiko', vel: 0.62},
      {step: 4, type: 'granCassa', vel: 0.54},
      {step: 6, type: 'frameDrum', vel: 0.36},
    ],
  },

  // ================= COMPASSOS 13–16: A MÚSICA VAI ABAIXANDO =================
  {
    // 13. Dm9 — Prato suspenso e último tímpano suave; solo grave repousa em D3
    dynamicMul: 0.72,
    pianoBass: [N.D2, N.D3],
    pianoArp: [
      {step: 0, freq: N.A3, dur: 2.8, vel: 0.62},
      {step: 2, freq: N.F4, dur: 2.6, vel: 0.6},
      {step: 4, freq: N.E4, dur: 2.2, vel: 0.54},
    ],
    cello: [],
    deepSolo: [{step: 0, freq: N.D3, dur: 3.1, vel: 0.84, slideFrom: N.Cs3}],
    drums: [
      {step: 0, type: 'piatti', vel: 0.36},
      {step: 0, type: 'timpani', vel: 0.44, freq: N.D2},
    ],
  },
  {
    // 14. Bbmaj7 — Mais baixo e íntimo
    dynamicMul: 0.56,
    pianoBass: [N.Bb1],
    pianoArp: [
      {step: 0, freq: N.F3, dur: 2.8, vel: 0.6},
      {step: 2, freq: N.D4, dur: 2.6, vel: 0.56},
      {step: 5, freq: N.A3, dur: 2.2, vel: 0.5},
    ],
    cello: [
      {step: 0, freq: N.F3, dur: 1.9, vel: 0.72},
      {step: 4, freq: N.D3, dur: 1.8, vel: 0.66},
    ],
    deepSolo: [],
    drums: [],
  },
  {
    // 15. Gm7 -> A7sus4 — Quase um sussurro musical
    dynamicMul: 0.42,
    pianoBass: [N.G2],
    pianoArp: [
      {step: 0, freq: N.D4, dur: 2.6, vel: 0.52},
      {step: 4, freq: N.Cs4, dur: 2.6, vel: 0.46},
    ],
    cello: [
      {step: 0, freq: N.Bb2, dur: 1.8, vel: 0.62},
      {step: 4, freq: N.A2, dur: 1.8, vel: 0.55},
    ],
    deepSolo: [],
    drums: [],
  },
  {
    // 16. Dm9 — Repouso sereno e baixinho antes do próximo ciclo
    dynamicMul: 0.32,
    pianoBass: [N.D2],
    pianoArp: [
      {step: 0, freq: N.A3, dur: 3.2, vel: 0.46},
      {step: 2, freq: N.E4, dur: 3.0, vel: 0.42},
    ],
    cello: [{step: 0, freq: N.D3, dur: 3.4, vel: 0.52}],
    deepSolo: [],
    drums: [],
  },
];

const SESSION_MUTE_KEY = 'pd_ambient_music_muted';
const TARGET_MASTER_GAIN = 0.28;

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private roomBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private subSatCurve: Float32Array<ArrayBuffer> | null = null;
  private schedulerTimer: number | null = null;
  private nextBarTime = 0;
  private currentBarIndex = 0;
  private isPlaying = false;
  private isMutedByUser = false;
  private awaitingInteraction = false;
  private listeners = new Set<StateListener>();
  private interactionBound = false;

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

  private ensureNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;
    const length = Math.floor(ctx.sampleRate * 2.0);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private ensureSubSatCurve(): Float32Array<ArrayBuffer> {
    if (this.subSatCurve) return this.subSatCurve;
    const samples = 512;
    const buffer = new ArrayBuffer(samples * Float32Array.BYTES_PER_ELEMENT);
    const curve = new Float32Array(buffer);
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = Math.tanh(x * 2.4);
    }
    this.subSatCurve = curve;
    return curve;
  }

  private ensureGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 12;
      compressor.ratio.value = 4.0;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.22;

      // Sala de concerto quente
      const roomInput = ctx.createGain();
      roomInput.gain.value = 0.36;

      const delayL = ctx.createDelay(1.2);
      delayL.delayTime.value = 0.34;
      const delayR = ctx.createDelay(1.2);
      delayR.delayTime.value = 0.49;

      const feedbackFilter = ctx.createBiquadFilter();
      feedbackFilter.type = 'lowpass';
      feedbackFilter.frequency.value = 820;

      const feedbackGain = ctx.createGain();
      feedbackGain.gain.value = 0.32;

      const merger = ctx.createChannelMerger(2);

      roomInput.connect(delayL);
      roomInput.connect(delayR);
      delayL.connect(feedbackFilter);
      delayR.connect(feedbackFilter);
      feedbackFilter.connect(feedbackGain);
      feedbackGain.connect(delayL);

      delayL.connect(merger, 0, 0);
      delayR.connect(merger, 0, 1);

      merger.connect(compressor);
      compressor.connect(master);
      master.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
      this.roomBus = roomInput;
    }

    return this.ctx;
  }

  private playDeepPianoNote(
    freq: number,
    time: number,
    duration: number,
    velocity: number,
    isBass: boolean
  ) {
    if (!this.ctx || !this.masterGain || !this.roomBus) return;

    const fund = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const body = this.ctx.createOscillator();

    fund.type = 'triangle';
    fund.frequency.setValueAtTime(freq, time);

    overtone.type = 'sawtooth';
    overtone.frequency.setValueAtTime(freq * 2, time);

    body.type = 'sine';
    body.frequency.setValueAtTime(freq, time);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = isBass ? 0.09 : 0.15;

    const bodyGain = this.ctx.createGain();
    bodyGain.gain.value = isBass ? 0.56 : 0.34;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isBass ? 520 : 1400, time);
    filter.frequency.exponentialRampToValueAtTime(
      isBass ? 200 : 320,
      time + duration * 0.75
    );

    const gain = this.ctx.createGain();
    const peak = (isBass ? 0.15 : 0.088) * velocity;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.018);
    gain.gain.exponentialRampToValueAtTime(peak * 0.36, time + 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0006, time + duration);

    fund.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    body.connect(bodyGain);
    bodyGain.connect(filter);

    filter.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.roomBus);

    fund.start(time);
    overtone.start(time);
    body.start(time);
    fund.stop(time + duration + 0.1);
    overtone.stop(time + duration + 0.1);
    body.stop(time + duration + 0.1);
  }

  private playCelloNote(
    freq: number,
    time: number,
    duration: number,
    velocity: number
  ) {
    if (!this.ctx || !this.masterGain || !this.roomBus) return;

    const bowA = this.ctx.createOscillator();
    const bowB = this.ctx.createOscillator();
    const chest = this.ctx.createOscillator();

    bowA.type = 'sawtooth';
    bowB.type = 'sawtooth';
    chest.type = 'triangle';

    bowA.frequency.setValueAtTime(freq, time);
    bowB.frequency.setValueAtTime(freq, time);
    chest.frequency.setValueAtTime(freq, time);
    bowA.detune.setValueAtTime(-5, time);
    bowB.detune.setValueAtTime(5, time);

    const vibratoOsc = this.ctx.createOscillator();
    const vibratoDepth = this.ctx.createGain();
    vibratoOsc.type = 'sine';
    vibratoOsc.frequency.setValueAtTime(5.1, time);
    vibratoDepth.gain.setValueAtTime(0.0, time);
    vibratoDepth.gain.linearRampToValueAtTime(7.0, time + 0.42);

    vibratoOsc.connect(vibratoDepth);
    vibratoDepth.connect(bowA.detune);
    vibratoDepth.connect(bowB.detune);
    vibratoDepth.connect(chest.detune);

    const bowMix = this.ctx.createGain();
    bowMix.gain.value = 0.25;

    const chestMix = this.ctx.createGain();
    chestMix.gain.value = 0.46;

    const woodFilter = this.ctx.createBiquadFilter();
    woodFilter.type = 'lowpass';
    woodFilter.Q.value = 1.3;
    woodFilter.frequency.setValueAtTime(400, time);
    woodFilter.frequency.linearRampToValueAtTime(800, time + duration * 0.42);
    woodFilter.frequency.linearRampToValueAtTime(440, time + duration);

    const gain = this.ctx.createGain();
    const peak = 0.115 * velocity;
    const attackTime = Math.min(0.28, duration * 0.25);
    const releaseStart = Math.max(time + attackTime + 0.05, time + duration - 0.35);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak, time + attackTime);
    gain.gain.setValueAtTime(peak * 0.9, releaseStart);
    gain.gain.exponentialRampToValueAtTime(0.0006, time + duration + 0.12);

    bowA.connect(bowMix);
    bowB.connect(bowMix);
    bowMix.connect(woodFilter);
    chest.connect(chestMix);
    chestMix.connect(woodFilter);

    woodFilter.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.roomBus);

    bowA.start(time);
    bowB.start(time);
    chest.start(time);
    vibratoOsc.start(time);

    const stopAt = time + duration + 0.18;
    bowA.stop(stopAt);
    bowB.stop(stopAt);
    chest.stop(stopAt);
    vibratoOsc.stop(stopAt);
  }

  private playDeepCelloSoloNote(
    freq: number,
    time: number,
    duration: number,
    velocity: number,
    slideFrom?: number
  ) {
    if (!this.ctx || !this.masterGain || !this.roomBus) return;

    // Timbre orgânico grave: corpo de madeira (triangle + sine) dominante,
    // com camada bem suave de arco para zero aspereza sintética
    const chest = this.ctx.createOscillator();
    const subWarmth = this.ctx.createOscillator();
    const bowA = this.ctx.createOscillator();
    const bowB = this.ctx.createOscillator();

    chest.type = 'triangle';
    subWarmth.type = 'sine';
    bowA.type = 'sawtooth';
    bowB.type = 'sawtooth';

    const startFreq = slideFrom ?? freq;
    chest.frequency.setValueAtTime(startFreq, time);
    subWarmth.frequency.setValueAtTime(startFreq, time);
    bowA.frequency.setValueAtTime(startFreq, time);
    bowB.frequency.setValueAtTime(startFreq, time);

    if (slideFrom) {
      const slideEnd = time + Math.min(0.095, duration * 0.2);
      chest.frequency.exponentialRampToValueAtTime(freq, slideEnd);
      subWarmth.frequency.exponentialRampToValueAtTime(freq, slideEnd);
      bowA.frequency.exponentialRampToValueAtTime(freq, slideEnd);
      bowB.frequency.exponentialRampToValueAtTime(freq, slideEnd);
    }

    bowA.detune.setValueAtTime(-3.2, time);
    bowB.detune.setValueAtTime(3.2, time);

    // Vibrato humano discreto e orgânico (máx. 4.8 cents)
    const vibratoOsc = this.ctx.createOscillator();
    const vibratoDepth = this.ctx.createGain();
    vibratoOsc.type = 'sine';
    vibratoOsc.frequency.setValueAtTime(4.65, time);
    vibratoDepth.gain.setValueAtTime(0.0, time);
    vibratoDepth.gain.linearRampToValueAtTime(4.8, time + Math.min(0.36, duration * 0.45));

    vibratoOsc.connect(vibratoDepth);
    vibratoDepth.connect(chest.detune);
    vibratoDepth.connect(subWarmth.detune);
    vibratoDepth.connect(bowA.detune);
    vibratoDepth.connect(bowB.detune);

    const chestMix = this.ctx.createGain();
    chestMix.gain.value = 0.54;

    const subMix = this.ctx.createGain();
    subMix.gain.value = 0.42;

    const bowMix = this.ctx.createGain();
    bowMix.gain.value = 0.13;

    // Ressonância grave da caixa de madeira (~210 Hz) + corte passa-baixa bem quente
    const woodBody = this.ctx.createBiquadFilter();
    woodBody.type = 'peaking';
    woodBody.frequency.value = 210;
    woodBody.Q.value = 1.1;
    woodBody.gain.value = 3.2;

    const warmthFilter = this.ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.Q.value = 0.85;
    warmthFilter.frequency.setValueAtTime(360, time);
    warmthFilter.frequency.linearRampToValueAtTime(760, time + duration * 0.4);
    warmthFilter.frequency.linearRampToValueAtTime(400, time + duration);

    const env = this.ctx.createGain();
    const peak = 0.145 * velocity;
    const attack = Math.min(0.24, duration * 0.25);
    const releaseStart = Math.max(time + attack + 0.04, time + duration - 0.3);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + attack);
    env.gain.setValueAtTime(peak * 0.9, releaseStart);
    env.gain.exponentialRampToValueAtTime(0.0006, time + duration + 0.15);

    chest.connect(chestMix);
    chestMix.connect(woodBody);
    subWarmth.connect(subMix);
    subMix.connect(woodBody);
    bowA.connect(bowMix);
    bowB.connect(bowMix);
    bowMix.connect(woodBody);

    woodBody.connect(warmthFilter);
    warmthFilter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.roomBus);

    chest.start(time);
    subWarmth.start(time);
    bowA.start(time);
    bowB.start(time);
    vibratoOsc.start(time);

    const stopAt = time + duration + 0.2;
    chest.stop(stopAt);
    subWarmth.stop(stopAt);
    bowA.stop(stopAt);
    bowB.stop(stopAt);
    vibratoOsc.stop(stopAt);
  }

  private playDrumHit(hit: DrumHit, time: number, velocity: number) {
    if (!this.ctx || !this.masterGain || !this.roomBus) return;
    const noiseBuf = this.ensureNoiseBuffer(this.ctx);

    if (hit.type === 'granCassa') {
      // Bombo sinfônico com ataque imediato (4ms) para cravar no tempo com o piano
      const membrane = this.ctx.createOscillator();
      membrane.type = 'sine';
      membrane.frequency.setValueAtTime(92, time);
      membrane.frequency.exponentialRampToValueAtTime(38, time + 0.1);

      const chest = this.ctx.createOscillator();
      chest.type = 'triangle';
      chest.frequency.setValueAtTime(118, time);
      chest.frequency.exponentialRampToValueAtTime(52, time + 0.085);

      const shaper = this.ctx.createWaveShaper();
      shaper.curve = this.ensureSubSatCurve();

      const lowFilter = this.ctx.createBiquadFilter();
      lowFilter.type = 'lowpass';
      lowFilter.frequency.value = 195;

      const bodyGain = this.ctx.createGain();
      bodyGain.gain.setValueAtTime(0.0001, time);
      bodyGain.gain.linearRampToValueAtTime(0.45 * velocity, time + 0.004);
      bodyGain.gain.exponentialRampToValueAtTime(0.18 * velocity, time + 0.22);
      bodyGain.gain.exponentialRampToValueAtTime(0.0008, time + 0.78);

      // Toque firme e definido da baqueta na pele
      const malletNoise = this.ctx.createBufferSource();
      malletNoise.buffer = noiseBuf;
      const malletFilter = this.ctx.createBiquadFilter();
      malletFilter.type = 'lowpass';
      malletFilter.frequency.value = 340;

      const malletGain = this.ctx.createGain();
      malletGain.gain.setValueAtTime(0.0001, time);
      malletGain.gain.linearRampToValueAtTime(0.24 * velocity, time + 0.004);
      malletGain.gain.exponentialRampToValueAtTime(0.0008, time + 0.16);

      const chestMix = this.ctx.createGain();
      chestMix.gain.value = 0.36;

      membrane.connect(shaper);
      chest.connect(chestMix);
      chestMix.connect(shaper);
      shaper.connect(lowFilter);
      lowFilter.connect(bodyGain);

      malletNoise.connect(malletFilter);
      malletFilter.connect(malletGain);

      bodyGain.connect(this.masterGain);
      bodyGain.connect(this.roomBus);
      malletGain.connect(this.masterGain);
      malletGain.connect(this.roomBus);

      membrane.start(time);
      chest.start(time);
      malletNoise.start(time);
      membrane.stop(time + 0.85);
      chest.stop(time + 0.85);
      malletNoise.stop(time + 0.2);
      return;
    }

    if (hit.type === 'timpani') {
      // Tímpano orquestral afinado com ataque preciso (5ms)
      const pitch = hit.freq ?? N.D2;
      const fund = this.ctx.createOscillator();
      fund.type = 'triangle';
      fund.frequency.setValueAtTime(pitch * 1.15, time);
      fund.frequency.exponentialRampToValueAtTime(pitch, time + 0.042);

      const overtone = this.ctx.createOscillator();
      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(pitch * 1.5, time);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.22 * velocity, time);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0008, time + 0.36);

      const headFilter = this.ctx.createBiquadFilter();
      headFilter.type = 'lowpass';
      headFilter.frequency.setValueAtTime(440, time);
      headFilter.frequency.exponentialRampToValueAtTime(175, time + 0.72);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.3 * velocity, time + 0.005);
      env.gain.exponentialRampToValueAtTime(0.12 * velocity, time + 0.24);
      env.gain.exponentialRampToValueAtTime(0.0008, time + 0.92);

      // Toque nítido da baqueta de feltro
      const skin = this.ctx.createBufferSource();
      skin.buffer = noiseBuf;
      const skinBp = this.ctx.createBiquadFilter();
      skinBp.type = 'bandpass';
      skinBp.frequency.value = 380;
      skinBp.Q.value = 1.2;

      const skinGain = this.ctx.createGain();
      skinGain.gain.setValueAtTime(0.0001, time);
      skinGain.gain.linearRampToValueAtTime(0.15 * velocity, time + 0.004);
      skinGain.gain.exponentialRampToValueAtTime(0.0008, time + 0.095);

      fund.connect(headFilter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(headFilter);
      headFilter.connect(env);

      skin.connect(skinBp);
      skinBp.connect(skinGain);

      env.connect(this.masterGain);
      env.connect(this.roomBus);
      skinGain.connect(this.masterGain);
      skinGain.connect(this.roomBus);

      fund.start(time);
      overtone.start(time);
      skin.start(time);
      fund.stop(time + 1.0);
      overtone.stop(time + 0.45);
      skin.stop(time + 0.14);
      return;
    }

    if (hit.type === 'taiko') {
      // Taiko marcante nos tempos 2 e 4: corpo firme + ataque definido que se destaca na mix
      const drumA = this.ctx.createOscillator();
      const drumB = this.ctx.createOscillator();
      drumA.type = 'triangle';
      drumB.type = 'sine';

      drumA.frequency.setValueAtTime(168, time);
      drumA.frequency.exponentialRampToValueAtTime(84, time + 0.07);
      drumB.frequency.setValueAtTime(228, time);
      drumB.frequency.exponentialRampToValueAtTime(112, time + 0.06);

      const bMix = this.ctx.createGain();
      bMix.gain.value = 0.58;

      const woodFilter = this.ctx.createBiquadFilter();
      woodFilter.type = 'lowpass';
      woodFilter.frequency.setValueAtTime(620, time);
      woodFilter.frequency.exponentialRampToValueAtTime(210, time + 0.28);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.32 * velocity, time + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0008, time + 0.36);

      const stick = this.ctx.createBufferSource();
      stick.buffer = noiseBuf;
      const stickBp = this.ctx.createBiquadFilter();
      stickBp.type = 'bandpass';
      stickBp.frequency.value = 820;
      stickBp.Q.value = 0.95;

      const stickGain = this.ctx.createGain();
      stickGain.gain.setValueAtTime(0.0001, time);
      stickGain.gain.linearRampToValueAtTime(0.18 * velocity, time + 0.003);
      stickGain.gain.exponentialRampToValueAtTime(0.0008, time + 0.08);

      drumA.connect(woodFilter);
      drumB.connect(bMix);
      bMix.connect(woodFilter);
      woodFilter.connect(env);

      stick.connect(stickBp);
      stickBp.connect(stickGain);

      env.connect(this.masterGain);
      env.connect(this.roomBus);
      stickGain.connect(this.masterGain);
      stickGain.connect(this.roomBus);

      drumA.start(time);
      drumB.start(time);
      stick.start(time);
      drumA.stop(time + 0.42);
      drumB.stop(time + 0.42);
      stick.stop(time + 0.12);
      return;
    }

    if (hit.type === 'frameDrum') {
      // Toque curto de feltro nas colcheias para dar cadência sem embolar o ritmo
      const skinOsc = this.ctx.createOscillator();
      skinOsc.type = 'sine';
      skinOsc.frequency.setValueAtTime(155, time);
      skinOsc.frequency.exponentialRampToValueAtTime(104, time + 0.045);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 320;

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.14 * velocity, time + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0008, time + 0.14);

      const brush = this.ctx.createBufferSource();
      brush.buffer = noiseBuf;
      const brushBp = this.ctx.createBiquadFilter();
      brushBp.type = 'bandpass';
      brushBp.frequency.value = 960;
      brushBp.Q.value = 1.1;

      const brushGain = this.ctx.createGain();
      brushGain.gain.setValueAtTime(0.0001, time);
      brushGain.gain.linearRampToValueAtTime(0.055 * velocity, time + 0.004);
      brushGain.gain.exponentialRampToValueAtTime(0.0008, time + 0.065);

      skinOsc.connect(filter);
      filter.connect(env);
      brush.connect(brushBp);
      brushBp.connect(brushGain);

      env.connect(this.masterGain);
      env.connect(this.roomBus);
      brushGain.connect(this.masterGain);
      brushGain.connect(this.roomBus);

      skinOsc.start(time);
      brush.start(time);
      skinOsc.stop(time + 0.18);
      brush.stop(time + 0.1);
      return;
    }

    if (hit.type === 'piatti') {
      // Pratos sinfônicos orquestrais amplos e escuros (sem brilho metálico estridente)
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 3100;
      bp.Q.value = 0.55;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.095 * velocity, time + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0006, time + 2.3);

      noise.connect(bp);
      bp.connect(gain);
      gain.connect(this.masterGain);
      gain.connect(this.roomBus);
      noise.start(time);
      noise.stop(time + 2.45);
      return;
    }

    if (hit.type === 'cymbalSwell') {
      // Prato suspenso crescendo suave conduzindo as entradas épicas
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1800, time);
      bp.frequency.linearRampToValueAtTime(3400, time + STEP_SECONDS * 3.5);
      bp.Q.value = 0.65;

      const swellDur = STEP_SECONDS * 3.5;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(0.088 * velocity, time + swellDur);
      gain.gain.exponentialRampToValueAtTime(0.0008, time + swellDur + 0.24);

      noise.connect(bp);
      bp.connect(gain);
      gain.connect(this.masterGain);
      gain.connect(this.roomBus);
      noise.start(time);
      noise.stop(time + swellDur + 0.32);
    }
  }

  private scheduleBar(barIndex: number, barStartTime: number) {
    const bar = COMPOSITION[barIndex % COMPOSITION.length];
    const dyn = bar.dynamicMul;

    bar.pianoBass.forEach((freq, idx) => {
      this.playDeepPianoNote(
        freq,
        barStartTime + idx * 0.03,
        BAR_DURATION * 0.98,
        0.86 * dyn,
        true
      );
    });

    bar.pianoArp.forEach((note) => {
      const noteTime = barStartTime + note.step * STEP_SECONDS;
      this.playDeepPianoNote(
        note.freq,
        noteTime,
        note.dur,
        (note.vel ?? 0.72) * dyn,
        false
      );
    });

    bar.cello.forEach((note) => {
      const noteTime = barStartTime + note.step * STEP_SECONDS;
      this.playCelloNote(
        note.freq,
        noteTime,
        note.dur,
        (note.vel ?? 0.9) * dyn
      );
    });

    bar.deepSolo.forEach((note) => {
      const noteTime = barStartTime + note.step * STEP_SECONDS;
      this.playDeepCelloSoloNote(
        note.freq,
        noteTime,
        note.dur,
        (note.vel ?? 0.94) * dyn,
        note.slideFrom
      );
    });

    bar.drums.forEach((hit) => {
      const hitTime = barStartTime + hit.step * STEP_SECONDS;
      this.playDrumHit(hit, hitTime, (hit.vel ?? 0.85) * dyn);
    });
  }

  private startScheduler() {
    if (!this.ctx) return;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
    }

    this.nextBarTime = this.ctx.currentTime + 0.08;
    const lookahead = () => {
      if (!this.ctx || !this.isPlaying) return;
      while (this.nextBarTime < this.ctx.currentTime + 1.4) {
        this.scheduleBar(this.currentBarIndex, this.nextBarTime);
        this.nextBarTime += BAR_DURATION;
        this.currentBarIndex = (this.currentBarIndex + 1) % COMPOSITION.length;
      }
    };

    lookahead();
    this.schedulerTimer = window.setInterval(lookahead, 450);
  }

  private fadeInMaster() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(TARGET_MASTER_GAIN, now + 2.0);
  }

  private fadeOutMaster() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
  }

  private bindFirstInteractionResume() {
    if (this.interactionBound || typeof window === 'undefined') return;
    this.interactionBound = true;

    const handleFirstGesture = async () => {
      cleanup();
      if (this.isMutedByUser || this.isPlaying) return;
      await this.play(false);
    };

    const events = ['pointerdown', 'keydown', 'touchstart'] as const;
    const cleanup = () => {
      events.forEach((evt) => window.removeEventListener(evt, handleFirstGesture));
      this.interactionBound = false;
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

    const ctx = this.ensureGraph();
    if (!ctx) return;

    if (ctx.state === 'running') {
      await this.play(false);
      return;
    }

    try {
      await ctx.resume();
      if ((ctx.state as AudioContextState) === 'running') {
        await this.play(false);
        return;
      }
    } catch {
      // Navegador exige interação prévia antes de reproduzir áudio
    }

    this.awaitingInteraction = true;
    this.emit();
    this.bindFirstInteractionResume();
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

    const ctx = this.ensureGraph();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        this.awaitingInteraction = true;
        this.emit();
        return;
      }
    }

    if (this.isPlaying) return;

    this.isPlaying = true;
    this.awaitingInteraction = false;
    this.fadeInMaster();
    this.startScheduler();
    this.emit();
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
    this.fadeOutMaster();

    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    this.emit();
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
