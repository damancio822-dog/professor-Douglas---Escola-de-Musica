import {useEffect, useRef, useState} from 'react';
import {ArrowRight, ChevronLeft, ChevronRight, MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../config/siteConfig';
import {
  LESSON_VIDEOS,
  REGION_FILTERS,
  REGIONAL_HASHTAG_DIRECTORY,
  RegionFilterKey,
} from '../data/lessonVideos';
import {ambientMusicEngine} from '../lib/ambientMusicEngine';
import {Link} from '../lib/router';

export function LessonVideosCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const [selectedRegion, setSelectedRegion] = useState<RegionFilterKey>('todas');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [playingClipId, setPlayingClipId] = useState<string | null>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  const visibleVideos = (
    selectedRegion === 'todas'
      ? LESSON_VIDEOS
      : LESSON_VIDEOS.filter((item) => item.regions.includes(selectedRegion))
  ).filter((item) => Boolean(item.videoUrl));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      {rootMargin: '420px 0px'}
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleRegionChange = (region: RegionFilterKey) => {
    setSelectedRegion(region);
    setActiveSlideIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({left: 0, behavior: 'smooth'});
    }
  };

  const scrollToSlide = (targetIndex: number) => {
    const container = trackRef.current;
    if (!container || visibleVideos.length === 0) return;
    const clamped = Math.max(0, Math.min(targetIndex, visibleVideos.length - 1));
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'start'});
    }
    setActiveSlideIndex(clamped);
  };

  const handleTrackScroll = () => {
    const container = trackRef.current;
    if (!container || visibleVideos.length === 0) return;
    const firstChild = container.children[0] as HTMLElement | undefined;
    if (!firstChild) return;
    const cardStep = firstChild.offsetWidth + 24;
    if (cardStep <= 0) return;
    const approxIndex = Math.round(container.scrollLeft / cardStep);
    setActiveSlideIndex(Math.max(0, Math.min(approxIndex, visibleVideos.length - 1)));
  };

  const handleVideoPlay = (clipId: string) => {
    setPlayingClipId(clipId);
    ambientMusicEngine.pause(false);

    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (id !== clipId && el && !el.paused) {
        el.pause();
      }
    });
  };

  const currentCounter = String(activeSlideIndex + 1).padStart(2, '0');
  const totalCounter = String(visibleVideos.length).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      id="videos-aulas"
      className="border-t border-slate-200 bg-[#06101F] py-16 text-white lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho + controles do carrossel */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-slate-300">
              Aulas na prática · Vídeos e região
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-white text-balance sm:text-4xl">
              Veja a dinâmica das aulas no estúdio.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Trechos de prática musical no endereço de Itapevi, atendendo alunos presenciais de
              toda a região e estudantes no formato online.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="mr-1 text-xs font-medium tracking-wider text-slate-300 tabular-nums">
              {currentCounter} / {totalCounter}
            </span>
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlideIndex - 1)}
              disabled={activeSlideIndex <= 0}
              aria-label="Vídeo anterior no carrossel"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/25 bg-white/[0.04] text-white transition-colors hover:border-white/60 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlideIndex + 1)}
              disabled={activeSlideIndex >= visibleVideos.length - 1}
              aria-label="Próximo vídeo no carrossel"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/25 bg-white/[0.04] text-white transition-colors hover:border-white/60 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Filtro interativo por hashtags da região */}
        <div
          role="tablist"
          aria-label="Filtrar vídeos por cidade da região"
          className="mt-8 flex flex-wrap gap-2"
        >
          {REGION_FILTERS.map((region) => {
            const active = selectedRegion === region.key;
            return (
              <button
                key={region.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleRegionChange(region.key)}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#0A192F]'
                    : 'border border-white/20 bg-white/[0.04] text-slate-200 hover:border-white/45 hover:bg-white/10 hover:text-white'
                }`}
              >
                {region.label}
              </button>
            );
          })}
        </div>

        {/* Trilha do carrossel horizontal */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-3 scroll-smooth"
        >
          {visibleVideos.map((clip, index) => {
            const isPlaying = playingClipId === clip.id;
            const shouldPreloadMetadata = isNearViewport && index <= activeSlideIndex + 2;

            return (
              <article
                key={clip.id}
                className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-white/15 bg-[#0A192F] sm:w-[60%] lg:w-[calc((100%-3rem)/3)]"
              >
                {/* Moldura do vídeo */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#040B16]">
                  <video
                    ref={(el) => {
                      videoRefs.current[clip.id] = el;
                    }}
                    src={`${clip.videoUrl}#t=0.2`}
                    controls
                    playsInline
                    preload={shouldPreloadMetadata ? 'metadata' : 'none'}
                    onPlay={() => handleVideoPlay(clip.id)}
                    onPause={() => {
                      if (isPlaying) setPlayingClipId(null);
                    }}
                    className="h-full w-full bg-[#040B16] object-contain"
                  />
                </div>

                {/* Conteúdo editorial do card */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-slate-300">
                      {clip.instrumentName} · {clip.modalityLabel}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-medium leading-snug text-white">
                      {clip.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {clip.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-xs leading-relaxed text-slate-400">
                      {clip.hashtags.join('  ')}
                    </p>
                    <Link
                      to={clip.instrumentPath}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-slate-200"
                    >
                      <span>Ver curso de {clip.instrumentName}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Diretório regional limpo de hashtags */}
        <div className="mt-10 border-t border-white/15 pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-white">
              Aulas presenciais em Itapevi para alunos da região e aulas online
            </p>
            <a
              href={buildWhatsAppUrl(
                'Olá, Douglas! Vi os vídeos das aulas no site e gostaria de saber mais sobre horários para a minha região.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Consultar disponibilidade na região</span>
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
            {REGIONAL_HASHTAG_DIRECTORY.map((entry) => (
              <a
                key={entry.tag}
                href={buildWhatsAppUrl(
                  `Olá, Douglas! Sou de ${entry.cityLabel} e gostaria de informações sobre as aulas de música.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-slate-300 transition-colors hover:text-white sm:text-sm"
              >
                {entry.tag}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
