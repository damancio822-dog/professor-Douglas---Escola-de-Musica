import {MapPin, MessageCircle, Navigation, Phone} from 'lucide-react';
import {
  SCHOOL_INFO,
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import {SchoolMap} from './SchoolMap';

export function LocationSection({
  quotaExceeded,
  headingLevel = 'h2',
}: {
  quotaExceeded: boolean;
  headingLevel?: 'h1' | 'h2';
}) {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Douglas! Gostaria de confirmar o endereço e saber mais sobre as aulas presenciais em Itapevi.'
  );
  const directionsUrl = buildGoogleMapsDirectionsUrl();
  const HeadingTag = headingLevel;

  return (
    <section id="localizacao" className="border-t border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Informações de endereço e contato */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#475569]">
              Localização e atendimento
            </p>
            <HeadingTag className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0A192F] text-balance sm:text-4xl">
              Aulas presenciais em Itapevi e atendimento direto.
            </HeadingTag>

            <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              <div className="py-4">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#475569]">
                  <MapPin className="h-4 w-4 text-[#0A192F]" aria-hidden="true" />
                  <span>Endereço da escola</span>
                </dt>
                <dd className="mt-1.5 text-base leading-relaxed text-[#1E293B]">
                  {SCHOOL_INFO.address.street}, {SCHOOL_INFO.address.number} —{' '}
                  {SCHOOL_INFO.address.neighborhood}
                  <br />
                  {SCHOOL_INFO.address.city} - {SCHOOL_INFO.address.state},{' '}
                  {SCHOOL_INFO.address.country}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-semibold tracking-wide text-[#475569]">
                  Ponto de referência
                </dt>
                <dd className="mt-1.5 text-base text-[#1E293B]">
                  {SCHOOL_INFO.address.reference}.
                </dd>
              </div>

              <div className="py-4">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#475569]">
                  <Phone className="h-4 w-4 text-[#0A192F]" aria-hidden="true" />
                  <span>WhatsApp e telefone</span>
                </dt>
                <dd className="mt-1.5 text-base font-medium text-[#0A192F] tabular-nums">
                  {SCHOOL_INFO.contact.phoneDisplay}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-semibold tracking-wide text-[#475569]">
                  Atendimento
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Aulas presenciais no endereço acima em Itapevi e região, além de aulas
                  online para alunos de outras cidades.
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A192F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#112647]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Como chegar</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0A192F] transition-colors hover:bg-[#F7F8FA]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Falar pelo WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Mapa Google Maps */}
          <div className="lg:col-span-7">
            <SchoolMap quotaExceeded={quotaExceeded} />
            <p className="mt-3 text-xs text-[#64748B]">
              {SCHOOL_INFO.address.fullFormatted} · Referência: {SCHOOL_INFO.address.reference}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
