import {ArrowUpRight} from 'lucide-react';

export interface PartnerScreenItem {
  id: string;
  imageUrl: string;
  imageAlt: string;
}

export interface PartnerAdConfig {
  name: string;
  domainLabel: string;
  url: string;
  kicker: string;
  headline: string;
  description: string;
  ctaLabel: string;
  screens: PartnerScreenItem[];
}

export const MENSALFLOW_PARTNER: PartnerAdConfig = {
  name: 'MensalFlow',
  domainLabel: 'mensalflow.com',
  url: 'https://mensalflow.com',
  kicker: 'Patrocinado · mensalflow.com',
  headline: 'MensalFlow — Controle inteligente de mensalidades',
  description:
    'Visualize o que já recebeu, o que está pendente e o que está em atraso com cobranças simplificadas para quem trabalha com clientes.',
  ctaLabel: 'Conhecer o MensalFlow',
  screens: [
    {
      id: 'marca',
      imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_17.22.23_b28b2b6e.jpeg',
      imageAlt: 'MensalFlow — Controle inteligente de mensalidades',
    },
    {
      id: 'painel',
      imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_17.22.15_3e1e2159.jpeg',
      imageAlt: 'Painel MensalFlow com receita recebida, total em aberto e em atraso',
    },
    {
      id: 'planos',
      imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_17.22.20_02b5dd93.jpeg',
      imageAlt: 'Planos do MensalFlow a partir do plano gratuito até 10 clientes',
    },
  ],
};

export function MensalFlowPartnerSection({
  partner = MENSALFLOW_PARTNER,
}: {
  partner?: PartnerAdConfig;
}) {
  return (
    <section
      aria-label={`Anúncio parceiro: ${partner.name}`}
      className="border-t border-slate-200 bg-white py-8 lg:py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-lg border border-slate-200/90 bg-[#F7F8FA] px-6 py-5 sm:px-8 sm:py-6 lg:flex-row lg:items-center lg:gap-10">
          {/* Texto compacto e discreto no padrão editorial do site */}
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium tracking-wide text-[#64748B]">
              {partner.kicker}
            </p>
            <h2 className="mt-1 font-display text-lg font-medium tracking-tight text-[#0A192F] sm:text-xl">
              {partner.headline}
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#475569] sm:text-sm">
              {partner.description}
            </p>
            <div className="mt-3.5">
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${partner.name} — Controle inteligente de cobranças (${partner.domainLabel})`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-[#0A192F] sm:text-sm"
              >
                <span>{partner.ctaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Tira compacta com os 3 criativos reais do anunciante */}
          <a
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visitar ${partner.name} em ${partner.domainLabel}`}
            className="group grid shrink-0 grid-cols-3 gap-2.5 self-start lg:self-center"
          >
            {partner.screens.map((screen) => (
              <div
                key={screen.id}
                className="aspect-[3/4] w-20 overflow-hidden rounded border border-slate-200 bg-[#0A192F] transition-transform duration-200 group-hover:-translate-y-0.5 sm:w-24"
              >
                <img
                  src={screen.imageUrl}
                  alt={screen.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ))}
          </a>
        </div>
      </div>
    </section>
  );
}
