import {ArrowLeft, ArrowRight, Check, MapPin, MessageCircle} from 'lucide-react';
import {SCHOOL_INFO, buildWhatsAppUrl} from '../config/siteConfig';
import {INSTRUMENTS, InstrumentData} from '../data/instruments';
import {Link} from '../lib/router';
import {InstrumentVisual} from '../components/InstrumentVisual';

export function InstrumentDetailPage({instrument}: {instrument: InstrumentData}) {
  const whatsappUrl = buildWhatsAppUrl(instrument.whatsappMessage);
  const relatedInstruments = INSTRUMENTS.filter((item) => item.slug !== instrument.slug).slice(
    0,
    3
  );

  return (
    <div>
      {/* Cabeçalho do curso */}
      <section className="border-b border-slate-200 bg-white pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Caminho de navegação" className="text-xs text-[#64748B]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-[#0A192F]">
                  Início
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/instrumentos" className="hover:text-[#0A192F]">
                  Instrumentos
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-[#0A192F]">{instrument.name}</li>
            </ol>
          </nav>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#475569]">
                {instrument.localKeyword} · {instrument.onlineKeyword}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.12] tracking-tight text-[#0A192F] text-balance">
                {instrument.pageTitle}
              </h1>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475569]">
                {instrument.introduction.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A192F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#112647]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar planos pelo WhatsApp</span>
                </a>
                <Link
                  to="/instrumentos"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#0A192F] transition-colors hover:bg-[#F7F8FA]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Todos os instrumentos</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <InstrumentVisual
                instrument={instrument}
                eager
                className="h-full min-h-[280px] w-full rounded-lg border border-slate-200 sm:min-h-[360px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* O que você vai aprender */}
      <section className="border-b border-slate-200 bg-[#F7F8FA] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#475569]">Objetivos práticos</p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance">
                O que você poderá aprender em {instrument.name}.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {instrument.whatYouWillLearn.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-5"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0A192F]"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-[#1E293B]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdos musicais trabalhados */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#475569]">Conteúdos do curso</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance">
              Conteúdos musicais trabalhados nas aulas.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {instrument.musicalTopics.map((topic, index) => (
              <div key={topic.title} className="border-t border-slate-200 pt-5">
                <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#0A192F]">{topic.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{topic.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teoria aplicada, Coordenação motora e Repertório */}
      <section className="border-b border-slate-200 bg-[#F7F8FA] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <article className="rounded-lg border border-slate-200 bg-white p-7">
              <h2 className="font-display text-2xl font-medium text-[#0A192F]">
                Aplicação prática da teoria musical
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                {instrument.appliedTheory}
              </p>
            </article>

            <article className="rounded-lg border border-slate-200 bg-white p-7">
              <h2 className="font-display text-2xl font-medium text-[#0A192F]">
                Desenvolvimento de coordenação motora
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                {instrument.motorCoordination}
              </p>
            </article>

            <article className="rounded-lg border border-slate-200 bg-white p-7">
              <h2 className="font-display text-2xl font-medium text-[#0A192F]">
                Músicas do seu repertório
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                {instrument.repertoireExamples}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Modalidades Presencial e Online + CTA Planos */}
      <section className="bg-[#0A192F] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-slate-300">
                Presencial em Itapevi e Online
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-white text-balance">
                Estude {instrument.name} presencialmente em Itapevi ou de onde estiver.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                As aulas presenciais acontecem na {SCHOOL_INFO.address.shortFormatted} (referência:{' '}
                {SCHOOL_INFO.address.reference}). Para alunos de outras cidades, oferecemos também
                aulas online individuais, com planos de até três aulas por semana.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm text-slate-300">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SCHOOL_INFO.address.fullFormatted}</span>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-medium text-[#0A192F] transition-colors hover:bg-slate-100"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consultar planos de {instrument.name}</span>
              </a>
              <Link
                to="/contato"
                className="text-sm text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white"
              >
                Ver mapa e localização em Itapevi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Outros instrumentos */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-medium text-[#0A192F]">
              Explore outros instrumentos
            </h2>
            <Link
              to="/instrumentos"
              className="text-sm font-medium text-[#0A192F] underline decoration-slate-300 underline-offset-4 hover:decoration-[#0A192F]"
            >
              Ver todos os 10
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {relatedInstruments.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.path}
                className="group flex flex-col justify-between rounded-lg border border-slate-200 p-6 transition-colors hover:border-[#0A192F]/40"
              >
                <div>
                  <p className="text-xs text-[#64748B]">{rel.category}</p>
                  <h3 className="mt-1 font-display text-xl font-medium text-[#0A192F]">
                    {rel.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {rel.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0A192F]">
                  <span>Ver curso</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
