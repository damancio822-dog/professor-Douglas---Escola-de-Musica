import {useState} from 'react';
import {ArrowRight, MessageCircle} from 'lucide-react';
import {SCHOOL_INFO} from '../config/siteConfig';
import {INSTRUMENTS} from '../data/instruments';
import {Link} from '../lib/router';

const HERO_HANDDRAWN_ART =
  '/src/assets/images/hero_handdrawn_instruments_1796603765113.jpg';

export function HeroSheetMusicBanner({heroWhatsApp}: {heroWhatsApp: string}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#183048] text-white">
      {/* Arte desenhada à mão em tamanho amplo, fluindo do topo até o catálogo no desktop e tablet */}
      {!imgFailed && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute inset-0"
        >
          <div className="relative mx-auto h-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="absolute -inset-y-2 right-0 w-[64%] md:w-[60%] lg:w-[56%] [mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.48)_16%,black_30%,black_94%,transparent_100%)]">
              <img
                src={HERO_HANDDRAWN_ART}
                alt=""
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-[97%_center]"
              />
              {/* Dissolve artístico suave nas bordas superior e inferior sobre o catálogo */}
              <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#183048]/75 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#183048] via-[#183048]/72 to-transparent" />
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 sm:py-11 lg:px-8 lg:py-14">
        <div className="max-w-lg sm:max-w-[380px] md:max-w-[440px] lg:max-w-[520px]">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-7 bg-[#E7BF75]" />
            <p className="text-xs font-semibold tracking-wide text-slate-200 sm:text-sm">
              {SCHOOL_INFO.name} · Itapevi e Online
            </p>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.05rem,3.6vw,3.3rem)] font-semibold leading-[1.07] tracking-tight text-white text-balance">
            Aprenda música tocando{' '}
            <em className="font-normal italic text-[#E7BF75]">as músicas que você ama.</em>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-200 sm:mt-5 sm:text-base lg:max-w-lg lg:text-[17px]">
            Aulas individuais e práticas com mais de 15 anos de experiência no ensino musical.
            Técnica, teoria aplicada e o seu repertório desde o primeiro mês.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-3.5">
            <a
              href="#instrumentos"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0A192F] shadow-sm transition-colors hover:bg-slate-100 whitespace-nowrap sm:min-h-[46px] sm:px-6 sm:py-3"
            >
              <span>Conheça os 10 cursos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={heroWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/30 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/12 whitespace-nowrap sm:min-h-[46px] sm:px-5 sm:py-3"
            >
              <MessageCircle className="h-4 w-4 text-[#E7BF75]" aria-hidden="true" />
              <span>Fale com o professor</span>
            </a>
          </div>
        </div>

        {/* Arte ampla integrada no celular descendo até o catálogo */}
        {!imgFailed && (
          <div aria-hidden="true" className="pointer-events-none select-none relative mt-2 -mb-3 sm:hidden">
            <div className="relative mx-auto aspect-[9/10] w-full max-w-[360px] overflow-hidden [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_74%,transparent_100%)]">
              <img
                src={HERO_HANDDRAWN_ART}
                alt=""
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-[98%_center]"
              />
            </div>
          </div>
        )}

        {/* Índice editorial limpo dos 10 cursos */}
        <div className="mt-6 border-t border-white/15 pt-5 sm:mt-10 lg:mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="text-xs font-semibold tracking-wide text-slate-200 sm:text-sm">
              Todos os 10 instrumentos ensinados na escola
            </h2>
            <Link
              to="/instrumentos"
              className="text-xs font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              Ver catálogo completo
            </Link>
          </div>

          <nav aria-label="Acesso rápido aos instrumentos" className="mt-3">
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-5">
              {INSTRUMENTS.map((item, index) => (
                <Link
                  key={item.slug}
                  to={item.path}
                  className="group flex min-h-[40px] items-center justify-between gap-2 border-b border-white/12 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-[#E7BF75] hover:text-white sm:text-sm"
                >
                  <span className="flex min-w-0 items-baseline gap-2">
                    <span className="text-[11px] font-medium text-slate-300 tabular-nums transition-colors group-hover:text-[#E7BF75]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate">{item.name}</span>
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#E7BF75]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
