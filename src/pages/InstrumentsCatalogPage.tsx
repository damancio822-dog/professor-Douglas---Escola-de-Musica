import {useState} from 'react';
import {ArrowRight, MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../config/siteConfig';
import {INSTRUMENTS, InstrumentCategory} from '../data/instruments';
import {Link} from '../lib/router';
import {InstrumentVisual} from '../components/InstrumentVisual';

const CATEGORIES: Array<'Todos' | InstrumentCategory> = [
  'Todos',
  'Cordas dedilhadas',
  'Teclas',
  'Percussão e sopro',
  'Cordas friccionadas e graves',
];

export function InstrumentsCatalogPage() {
  const [filter, setFilter] = useState<'Todos' | InstrumentCategory>('Todos');

  const items =
    filter === 'Todos'
      ? INSTRUMENTS
      : INSTRUMENTS.filter((item) => item.category === filter);

  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Douglas! Vi a lista de instrumentos no site e gostaria de ajuda para escolher por onde começar.'
  );

  return (
    <div>
      <section className="border-b border-slate-200 bg-white pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#475569]">
              Aulas presenciais em Itapevi e online
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.12] tracking-tight text-[#0A192F] text-balance">
              Dez instrumentos ensinados com prática desde a primeira aula.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              Selecione um instrumento abaixo para conhecer os conteúdos musicais trabalhados, o
              desenvolvimento técnico e as opções de aula presencial ou online.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar instrumentos"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0A192F] text-white'
                      : 'border border-slate-200 bg-[#F7F8FA] text-[#475569] hover:border-slate-300 hover:text-[#0A192F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((instrument) => (
              <Link
                key={instrument.slug}
                to={instrument.path}
                className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-[#0A192F]/40"
              >
                <InstrumentVisual instrument={instrument} className="aspect-[4/3] w-full" />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">{instrument.category}</p>
                    <h2 className="mt-1.5 font-display text-2xl font-medium text-[#0A192F]">
                      {instrument.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {instrument.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-[#0A192F]">
                    <span>Ver detalhes do curso</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#0A192F]">
              Ainda está em dúvida sobre qual instrumento escolher?
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              Converse diretamente com o Professor Douglas e receba orientação de acordo com seus
              objetivos musicais.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A192F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#112647] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Falar com o professor</span>
          </a>
        </div>
      </section>
    </div>
  );
}
