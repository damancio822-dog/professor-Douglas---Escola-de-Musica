import {ArrowRight, MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../config/siteConfig';
import {METHODOLOGY_INTRO, METHODOLOGY_PILLARS} from '../data/methodology';
import {Link} from '../lib/router';

export function MethodologyPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Douglas! Conheci a metodologia no site e gostaria de agendar ou saber mais sobre as aulas.'
  );

  return (
    <div>
      <section className="border-b border-slate-200 bg-white pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#475569]">Metodologia de ensino</p>
              <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.12] tracking-tight text-[#0A192F] text-balance">
                {METHODOLOGY_INTRO.title}
              </h1>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[#475569] sm:text-lg lg:col-span-7">
              {METHODOLOGY_INTRO.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
              <div className="pt-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A192F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#112647]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Tirar dúvidas sobre a metodologia</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Os 7 pilares */}
      <section className="border-b border-slate-200 bg-[#F7F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#475569]">Estrutura das aulas</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance sm:text-4xl">
              Teoria e prática caminham juntas em sete pilares.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {METHODOLOGY_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-7"
              >
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#64748B] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#0A192F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}

            {/* Card de síntese teoria + prática */}
            <article className="flex flex-col justify-between rounded-lg border border-[#0A192F] bg-[#0A192F] p-7 text-white md:col-span-2 lg:col-span-2">
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-300">
                  Síntese do método
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-white">
                  Aprender música sem tornar o processo distante ou cansativo.
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                  Cada conceito técnico e teórico ganha sentido imediato porque nasce da necessidade
                  real de tocar a música escolhida pelo aluno. Assim, você desenvolve ouvido,
                  leitura, ritmo e confiança ao mesmo tempo.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/instrumentos"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#0A192F] transition-colors hover:bg-slate-100"
                >
                  <span>Escolher um instrumento</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
