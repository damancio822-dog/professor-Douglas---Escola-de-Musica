import {useState} from 'react';
import {ArrowRight, MapPin, MessageCircle} from 'lucide-react';
import {SCHOOL_INFO, buildWhatsAppUrl} from '../config/siteConfig';
import {INSTRUMENTS, InstrumentCategory} from '../data/instruments';
import {
  METHODOLOGY_INTRO,
  METHODOLOGY_PILLARS,
  SCHOOL_DIFFERENTIALS,
  TEACHER_BIO,
} from '../data/methodology';
import {Link} from '../lib/router';
import {HeroSheetMusicBanner} from '../components/HeroSheetMusicBanner';
import {InstrumentVisual} from '../components/InstrumentVisual';
import {LessonVideosCarousel} from '../components/LessonVideosCarousel';
import {LocationSection} from '../components/LocationSection';
import {MensalFlowPartnerSection} from '../components/MensalFlowPartnerSection';
import {TeacherPortraitSlot} from '../components/TeacherPortraitSlot';

const CATEGORIES: Array<'Todos' | InstrumentCategory> = [
  'Todos',
  'Cordas dedilhadas',
  'Teclas',
  'Percussão e sopro',
  'Cordas friccionadas e graves',
];

export function HomePage({quotaExceeded}: {quotaExceeded: boolean}) {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | InstrumentCategory>('Todos');

  const visibleInstruments =
    selectedCategory === 'Todos'
      ? INSTRUMENTS
      : INSTRUMENTS.filter((item) => item.category === selectedCategory);

  const heroWhatsApp = buildWhatsAppUrl(
    'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de música.'
  );
  const inPersonWhatsApp = buildWhatsAppUrl(
    'Olá, Douglas! Gostaria de consultar a disponibilidade para aulas presenciais em Itapevi.'
  );
  const onlineWhatsApp = buildWhatsAppUrl(
    'Olá, Douglas! Gostaria de consultar como funcionam as aulas de música online.'
  );
  const plansWhatsApp = buildWhatsAppUrl(
    'Olá, Douglas! Gostaria de consultar os planos disponíveis (frequência semanal de aulas).'
  );
  const teacherWhatsApp = buildWhatsAppUrl(
    'Olá, Douglas! Li sua apresentação no site e gostaria de conversar sobre começar minhas aulas.'
  );
  const finalWhatsApp = buildWhatsAppUrl(
    'Olá, Douglas! Quero dar o próximo passo na música e saber como começar minhas aulas.'
  );

  return (
    <div>
      {/* 1. HERO CINÉTICO COM PARTITURAS VOANDO */}
      <HeroSheetMusicBanner heroWhatsApp={heroWhatsApp} />

      {/* Faixa institucional de fatos reais (4 colunas abaixo do banner) */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            <div className="py-5 sm:px-5 first:sm:pl-0">
              <p className="text-sm font-semibold text-[#0A192F] tabular-nums">
                +15 anos de experiência
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Dedicação contínua ao ensino musical individualizado.
              </p>
            </div>
            <div className="py-5 sm:px-5">
              <p className="text-sm font-semibold text-[#0A192F] tabular-nums">
                10 instrumentos
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Cordas, teclas, percussão e sopro com prática real.
              </p>
            </div>
            <div className="py-5 sm:px-5">
              <p className="text-sm font-semibold text-[#0A192F]">
                Presencial em Itapevi e Online
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Atendimento no Jardim São Luís e para outras cidades.
              </p>
            </div>
            <div className="py-5 sm:px-5 last:lg:pr-0">
              <p className="text-sm font-semibold text-[#0A192F] tabular-nums">
                Até 3 aulas por semana
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Planos com flexibilidade de frequência semanal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DIFERENCIAIS */}
      <section className="border-t border-slate-200 bg-[#F7F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#475569]">Por que estudar conosco</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance sm:text-4xl">
              Ensino estruturado, direto no instrumento e no seu ritmo.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {SCHOOL_DIFFERENTIALS.map((item) => (
              <div
                key={item.index}
                className="border-t border-slate-300/80 pt-5"
              >
                <span className="text-xs font-semibold tracking-wider text-[#64748B] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INSTRUMENTOS (TODOS OS 10 COM DESTAQUE ADEQUADO) */}
      <section id="instrumentos" className="border-t border-slate-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#475569]">Cursos disponíveis</p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance sm:text-4xl">
                Escolha o instrumento que você deseja tocar.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Cada curso possui página dedicada com os conteúdos trabalhados, aplicação prática da
                teoria e desenvolvimento técnico específico.
              </p>
            </div>

            <Link
              to="/instrumentos"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0A192F] underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-[#0A192F] whitespace-nowrap shrink-0"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Filtro interativo por família de instrumento */}
          <div
            role="tablist"
            aria-label="Filtrar instrumentos por categoria"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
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

          {/* Grid dos 10 instrumentos */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleInstruments.map((instrument) => (
              <Link
                key={instrument.slug}
                to={instrument.path}
                className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-[#0A192F]/40"
              >
                <InstrumentVisual instrument={instrument} className="aspect-[4/3] w-full" />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">{instrument.category}</p>
                    <h3 className="mt-1.5 font-display text-2xl font-medium text-[#0A192F]">
                      {instrument.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {instrument.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-[#0A192F]">
                    <span>Conhecer curso de {instrument.name}</span>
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

      {/* 4. METODOLOGIA */}
      <section className="bg-[#0A192F] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-slate-300">Metodologia de ensino</p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-white text-balance sm:text-4xl">
                {METHODOLOGY_INTRO.title}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
                {METHODOLOGY_INTRO.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/metodologia"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#0A192F] transition-colors hover:bg-slate-100"
                >
                  <span>Explorar metodologia completa</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 divide-y divide-white/15 border-y border-white/15">
                {METHODOLOGY_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-4 sm:flex sm:items-baseline sm:gap-6">
                    <span className="text-xs font-semibold tracking-wider text-slate-400 tabular-nums">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MODALIDADES DE ENSINO */}
      <section className="border-t border-slate-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#475569]">Modalidades de ensino</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance sm:text-4xl">
              Escolha como aprender.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Aulas Presenciais — Modalidade principal em destaque */}
            <div className="flex flex-col justify-between rounded-lg border border-[#0A192F] bg-[#0A192F] p-8 text-white lg:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-300">
                  Modalidade principal · Itapevi, SP
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-white sm:text-3xl">
                  Aulas Presenciais
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
                  Aprenda música em um ambiente dedicado ao ensino musical, com acompanhamento
                  individualizado e orientação direta do professor.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                    <span>Localizadas em Itapevi, São Paulo.</span>
                  </li>
                  <li>Atendimento presencial individualizado.</li>
                  <li>
                    Endereço: {SCHOOL_INFO.address.street}, {SCHOOL_INFO.address.number},{' '}
                    {SCHOOL_INFO.address.neighborhood} (referência: placa azul de Aulas de Música).
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href={inPersonWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#0A192F] transition-colors hover:bg-slate-100"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar aulas presenciais</span>
                </a>
              </div>
            </div>

            {/* Aulas Online */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F7F8FA] p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#64748B]">
                  Para alunos de outras cidades
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#0A192F] sm:text-3xl">
                  Aulas Online
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#475569]">
                  Aprenda seu instrumento de onde estiver, com orientação do professor e uma
                  metodologia que combina prática musical e fundamentos teóricos.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-[#475569]">
                  <li>Atendimento online.</li>
                  <li>Possibilidade de estudar de outras cidades.</li>
                  <li>Aprendizado personalizado.</li>
                  <li>Aplicação prática dos conteúdos.</li>
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href={onlineWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#0A192F] bg-white px-5 py-2.5 text-sm font-medium text-[#0A192F] transition-colors hover:bg-[#0A192F] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar aulas online</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PLANOS E FREQUÊNCIA */}
      <section className="border-t border-slate-200 bg-[#F7F8FA] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#475569]">Planos e frequência</p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance sm:text-4xl">
                Encontre a frequência ideal para sua evolução.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
                A escola oferece planos flexíveis com possibilidade de até três aulas por semana,
                permitindo ajustar o acompanhamento presencial ou online de acordo com sua rotina,
                disponibilidade de prática e ritmo de aprendizado.
              </p>
              <div className="mt-7">
                <a
                  href={plansWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A192F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#112647]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar planos disponíveis</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-lg border border-slate-200 bg-white lg:col-span-5">
              {[
                {num: '1×', label: 'por semana'},
                {num: '2×', label: 'por semana'},
                {num: '3×', label: 'por semana'},
              ].map((freq) => (
                <div key={freq.num} className="p-6 text-center">
                  <p className="font-display text-3xl font-semibold text-[#0A192F] tabular-nums">
                    {freq.num}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#475569]">{freq.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. SOBRE O PROFESSOR */}
      <section className="border-t border-slate-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <TeacherPortraitSlot />
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#475569]">Sobre o professor</p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance sm:text-4xl">
                {TEACHER_BIO.title}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#475569]">
                {TEACHER_BIO.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={teacherWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A192F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#112647]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Conversar com o Professor Douglas</span>
                </a>
                <Link
                  to="/sobre"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0A192F] transition-colors hover:bg-[#F7F8FA]"
                >
                  <span>Saiba mais</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. VÍDEOS DAS AULAS EM CARROSSEL E HASHTAGS DA REGIÃO */}
      <LessonVideosCarousel />

      {/* 9. LOCALIZAÇÃO E CONTATO */}
      <LocationSection quotaExceeded={quotaExceeded} />

      {/* 10. CHAMADA FINAL */}
      <section className="border-t border-slate-200 bg-[#F7F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#475569]">
            {SCHOOL_INFO.name}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0A192F] text-balance sm:text-5xl">
            Seu próximo passo na música começa aqui.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#475569]">
            Envie uma mensagem pelo WhatsApp, conte qual instrumento você deseja aprender e tire
            suas dúvidas sobre as aulas presenciais em Itapevi ou online.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href={finalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[#0A192F] px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#112647]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Falar no WhatsApp ({SCHOOL_INFO.contact.phoneDisplay})</span>
            </a>
          </div>
        </div>
      </section>

      {/* 11. ESPAÇO DO ANUNCIANTE / PARCEIRO */}
      <MensalFlowPartnerSection />
    </div>
  );
}
