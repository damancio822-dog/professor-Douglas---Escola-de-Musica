import {ArrowRight, BookOpen, MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../config/siteConfig';
import {Link} from '../lib/router';

const FUTURE_MATERIALS_CATEGORIES = [
  {
    title: 'Jogos musicais',
    description:
      'Atividades educativas pensadas para fortalecer percepção rítmica, leitura e reconhecimento auditivo de maneira leve.',
  },
  {
    title: 'Apostilas didáticas',
    description:
      'Roteiros organizados por instrumento para acompanhar o desenvolvimento progressivo da técnica e da harmonia.',
  },
  {
    title: 'Partituras e cifras organizadas',
    description:
      'Arranjos claros preparados para prática individual e em conjunto, respeitando diferentes níveis.',
  },
  {
    title: 'Exercícios musicais',
    description:
      'Séries de coordenação motora, escalas, levadas e leitura rítmica para estudo diário fora da aula.',
  },
  {
    title: 'Materiais em PDF',
    description:
      'Cadernos digitais práticos para impressão ou acompanhamento em tablet e computador.',
  },
  {
    title: 'Conteúdos para estudantes e professores',
    description:
      'Guias e recursos de apoio voltados tanto a quem está estudando música quanto a quem ensina.',
  },
];

export function MaterialsPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Douglas! Vi a página de Materiais Musicais no site e gostaria de saber mais sobre as aulas e materiais.'
  );

  return (
    <div>
      <section className="border-b border-slate-200 bg-white pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#475569]">
              <BookOpen className="h-4 w-4 text-[#0A192F]" aria-hidden="true" />
              <span>Em preparação · Futura biblioteca da escola</span>
            </div>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.12] tracking-tight text-[#0A192F] text-balance">
              Materiais Musicais
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              Esta área está estruturada para receber futuramente o acervo digital de materiais
              educativos desenvolvidos pelo Professor Douglas para apoiar estudantes e professores
              de música.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FUTURE_MATERIALS_CATEGORIES.map((category, index) => (
              <div
                key={category.title}
                className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-7"
              >
                <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                  0{index + 1}
                </span>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#0A192F]">
                  {category.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {category.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-8">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A192F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#112647]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Falar com o professor no WhatsApp</span>
            </a>
            <Link
              to="/instrumentos"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#0A192F] transition-colors hover:bg-[#F7F8FA]"
            >
              <span>Ver cursos de instrumentos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
