import {MapPin, MessageCircle} from 'lucide-react';
import {SCHOOL_INFO, buildGoogleMapsDirectionsUrl, buildWhatsAppUrl} from '../config/siteConfig';

export function ModalitiesPage() {
  const inPersonWhatsApp = buildWhatsAppUrl(
    'Olá, Douglas! Gostaria de consultar vagas e planos para aulas presenciais em Itapevi.'
  );
  const onlineWhatsApp = buildWhatsAppUrl(
    'Olá, Douglas! Moro em outra cidade e gostaria de consultar informações sobre as aulas online.'
  );
  const plansWhatsApp = buildWhatsAppUrl(
    'Olá, Douglas! Gostaria de consultar os planos disponíveis (frequência semanal de até 3 aulas).'
  );

  return (
    <div>
      <section className="border-b border-slate-200 bg-white pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#475569]">Modalidades de ensino</p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.12] tracking-tight text-[#0A192F] text-balance">
              Escolha como aprender.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              As aulas presenciais em Itapevi são a modalidade principal da escola. Também
              oferecemos acompanhamento online estruturado para alunos de outras cidades.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Presenciais */}
            <div className="flex flex-col justify-between rounded-lg border border-[#0A192F] bg-[#0A192F] p-8 text-white lg:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-300">
                  Modalidade principal
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium text-white">
                  Aulas Presenciais
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-200">
                  Aprenda música em um ambiente dedicado ao ensino musical, com acompanhamento
                  individualizado e orientação direta do professor.
                </p>

                <dl className="mt-8 divide-y divide-white/15 border-y border-white/15 text-sm">
                  <div className="py-3.5 sm:flex sm:justify-between sm:gap-6">
                    <dt className="text-slate-300">Cidade</dt>
                    <dd className="mt-1 font-medium text-white sm:mt-0">
                      Itapevi, São Paulo
                    </dd>
                  </div>
                  <div className="py-3.5 sm:flex sm:justify-between sm:gap-6">
                    <dt className="text-slate-300">Formato</dt>
                    <dd className="mt-1 font-medium text-white sm:mt-0">
                      Atendimento presencial
                    </dd>
                  </div>
                  <div className="py-3.5 sm:flex sm:justify-between sm:gap-6">
                    <dt className="text-slate-300">Endereço</dt>
                    <dd className="mt-1 font-medium text-white sm:mt-0 sm:text-right">
                      {SCHOOL_INFO.address.street}, {SCHOOL_INFO.address.number},{' '}
                      {SCHOOL_INFO.address.neighborhood}
                    </dd>
                  </div>
                  <div className="py-3.5 sm:flex sm:justify-between sm:gap-6">
                    <dt className="text-slate-300">Referência</dt>
                    <dd className="mt-1 font-medium text-white sm:mt-0">
                      {SCHOOL_INFO.address.reference}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={inPersonWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#0A192F] transition-colors hover:bg-slate-100"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar aulas presenciais</span>
                </a>
                <a
                  href={buildGoogleMapsDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Como chegar</span>
                </a>
              </div>
            </div>

            {/* Online */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F7F8FA] p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#64748B]">
                  Para outras cidades
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium text-[#0A192F]">
                  Aulas Online
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#475569]">
                  Aprenda seu instrumento de onde estiver, com orientação do professor e uma
                  metodologia que combina prática musical e fundamentos teóricos.
                </p>

                <ul className="mt-8 space-y-3 border-t border-slate-200 pt-6 text-sm text-[#1E293B]">
                  <li>Atendimento online.</li>
                  <li>Possibilidade de estudar de outras cidades.</li>
                  <li>Aprendizado personalizado conforme seu nível e gosto musical.</li>
                  <li>Aplicação prática dos conteúdos diretamente no instrumento.</li>
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href={onlineWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A192F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#112647]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar aulas online</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Planos e frequência */}
      <section className="bg-[#F7F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#475569]">Planos e frequência</p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance sm:text-4xl">
                Encontre a frequência ideal para sua evolução.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Oferecemos planos com possibilidade de até três aulas por semana, permitindo que
                você escolha o ritmo de acompanhamento que melhor se adapta à sua rotina e aos
                seus objetivos musicais.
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5">
              {[
                {
                  freq: '1 aula / semana',
                  desc: 'Ritmo contínuo para consolidar repertório e prática semanal.',
                },
                {
                  freq: '2 aulas / semana',
                  desc: 'Acompanhamento mais próximo para acelerar coordenação e leitura.',
                },
                {
                  freq: '3 aulas / semana',
                  desc: 'Imersão maior para quem deseja evolução intensiva no instrumento.',
                },
              ].map((plan) => (
                <div
                  key={plan.freq}
                  className="rounded-lg border border-slate-200 bg-white p-5"
                >
                  <p className="font-display text-lg font-medium text-[#0A192F] tabular-nums">
                    {plan.freq}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">{plan.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
