export const SCHOOL_INFO = {
  name: 'Professor Douglas — Escola de Música',
  shortName: 'Professor Douglas',
  teacherName: 'Douglas',
  experienceYearsText: 'Mais de 15 anos de experiência no ensino musical',
  address: {
    street: 'Rua Ernesto Gonçalves',
    number: '97',
    neighborhood: 'Jardim São Luís',
    city: 'Itapevi',
    state: 'SP',
    stateFull: 'São Paulo',
    country: 'Brasil',
    countryCode: 'BR',
    fullFormatted: 'Rua Ernesto Gonçalves, 97, Jardim São Luís, Itapevi - SP, Brasil',
    shortFormatted: 'Rua Ernesto Gonçalves, 97 — Jardim São Luís, Itapevi/SP',
    reference: 'Placa azul de Aulas de Música no endereço',
  },
  contact: {
    phoneDisplay: '(11) 97763-5491',
    phoneE164: '+5511977635491',
    whatsappBaseUrl: 'https://wa.me/5511977635491',
  },
  plans: {
    maxWeeklyLessons: 3,
    summary: 'Planos com possibilidade de até três aulas por semana.',
  },
  modalities: {
    inPersonTitle: 'Aulas Presenciais em Itapevi',
    onlineTitle: 'Aulas Online',
  },
  images: {
    hero: '/src/assets/images/hero_music_school_1795988508049.jpg',
    violao: '/src/assets/images/inst_violao_1795988509104.jpg',
    teclado: '/src/assets/images/inst_teclado_1795988509035.jpg',
    bateria: '/src/assets/images/inst_bateria_1795988509719.jpg',
    guitarra: '/src/assets/images/inst_guitarra_1795988509837.jpg',
    violino: '/src/assets/images/inst_violino_1795988510972.jpg',
  },
  // Estrutura preparada para futuras integrações sem alterar a arquitetura do site
  integrations: {
    ga4MeasurementId:
      typeof import.meta !== 'undefined' && import.meta.env?.VITE_GA4_MEASUREMENT_ID
        ? String(import.meta.env.VITE_GA4_MEASUREMENT_ID)
        : '',
    searchConsoleVerification:
      typeof import.meta !== 'undefined' && import.meta.env?.VITE_GSC_VERIFICATION
        ? String(import.meta.env.VITE_GSC_VERIFICATION)
        : '',
  },
  // Espaço reservado para redes sociais caso sejam fornecidas posteriormente
  socialLinks: [] as Array<{label: string; href: string}>,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${SCHOOL_INFO.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsDirectionsUrl(): string {
  const destination = encodeURIComponent(
    `${SCHOOL_INFO.address.street}, ${SCHOOL_INFO.address.number}, ${SCHOOL_INFO.address.neighborhood}, ${SCHOOL_INFO.address.city}, ${SCHOOL_INFO.address.state}, ${SCHOOL_INFO.address.country}`
  );
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}
