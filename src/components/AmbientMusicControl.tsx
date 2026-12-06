import {useEffect, useState} from 'react';
import {Volume2, VolumeX} from 'lucide-react';
import {AmbientMusicState, ambientMusicEngine} from '../lib/ambientMusicEngine';

export function AmbientMusicControl() {
  const [state, setState] = useState<AmbientMusicState>(() => ambientMusicEngine.getState());

  useEffect(() => {
    const unsubscribe = ambientMusicEngine.subscribe(setState);
    ambientMusicEngine.initAutoStart();
    return unsubscribe;
  }, []);

  const handleToggle = () => {
    ambientMusicEngine.toggle();
  };

  const tooltip = state.isPlaying
    ? 'Pausar música ambiente'
    : 'Tocar música ambiente';

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={state.isPlaying}
      aria-label={tooltip}
      title={tooltip}
      className="fixed bottom-5 left-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white/95 text-[#0A192F] shadow-md backdrop-blur-sm transition-colors hover:bg-[#F7F8FA]"
    >
      {state.isPlaying ? (
        <Volume2 className="h-4 w-4 shrink-0 text-[#0A192F]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
      )}
    </button>
  );
}
