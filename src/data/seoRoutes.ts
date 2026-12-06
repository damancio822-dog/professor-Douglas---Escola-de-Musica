export interface SeoRouteMeta {
  path: string;
  title: string;
  description: string;
  h1: string;
  noscriptSummary: string;
  courseName?: string;
  courseDescription?: string;
  priority: string;
  changefreq: 'weekly' | 'monthly';
}

export const SEO_ROUTES: SeoRouteMeta[] = [
  {
    path: '/',
    title: 'Professor Douglas — Escola de Música em Itapevi e Online',
    description:
      'Aprenda música tocando as músicas que você ama desde as primeiras aulas. Escola de música em Itapevi atendendo alunos de Jandira, Cotia e região, além de aulas online de 10 instrumentos.',
    h1: 'Aprenda música tocando as músicas que você ama.',
    noscriptSummary:
      'Professor Douglas — Escola de Música em Itapevi (Rua Ernesto Gonçalves, 97, Jardim São Luís), atendendo alunos de Itapevi, Jandira, Cotia, Barueri e aulas online. Mais de 15 anos de experiência ensinando violão, teclado, bateria, guitarra, cavaquinho, ukulele, viola caipira, gaita diatônica, violino e contrabaixo.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/instrumentos',
    title: 'Instrumentos Musicais — Aulas em Itapevi e Online | Prof. Douglas',
    description:
      'Conheça os 10 cursos de instrumentos musicais da Escola Professor Douglas: violão, teclado, bateria, guitarra, cavaquinho, ukulele, viola caipira, gaita, violino e contrabaixo.',
    h1: 'Dez instrumentos ensinados com prática desde a primeira aula.',
    noscriptSummary:
      'Cursos individuais presenciais em Itapevi e online de violão, teclado, bateria, guitarra, cavaquinho, ukulele, viola caipira, gaita diatônica, violino e contrabaixo.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/metodologia',
    title: 'Metodologia de Ensino Musical | Professor Douglas',
    description:
      'Você aprende música praticando música. Conheça os 7 pilares da metodologia do Professor Douglas que unem prática no instrumento, teoria aplicada e repertório pessoal.',
    h1: 'Você aprende música praticando música.',
    noscriptSummary:
      'Metodologia baseada em coordenação motora, acordes e escalas, ritmos e acompanhamento, teoria musical aplicada, repertório personalizado, prática em conjunto e improvisação.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/modalidades',
    title: 'Aulas Presenciais em Itapevi e Online | Professor Douglas',
    description:
      'Escolha como aprender: aulas presenciais em Itapevi no Jardim São Luís ou aulas particulares de música online. Planos com até três aulas por semana.',
    h1: 'Escolha como aprender.',
    noscriptSummary:
      'Aulas presenciais em Itapevi na Rua Ernesto Gonçalves, 97, Jardim São Luís (referência: placa azul de Aulas de Música) e aulas online para alunos de outras cidades. Planos com possibilidade de até três aulas por semana.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/sobre',
    title: 'Sobre o Professor Douglas — Mais de 15 Anos de Ensino Musical',
    description:
      'Conheça a trajetória do Professor Douglas, educador musical com mais de 15 anos de experiência em aulas personalizadas presenciais em Itapevi e online.',
    h1: 'Prazer, sou Douglas.',
    noscriptSummary:
      'Professor de música há mais de 15 anos em Itapevi, com metodologia prática, estimulante e personalizada para cada aluno.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/contato',
    title: 'Localização e Contato em Itapevi | Professor Douglas',
    description:
      'Endereço da escola de música em Itapevi: Rua Ernesto Gonçalves, 97, Jardim São Luís. Referência: placa azul de Aulas de Música. WhatsApp (11) 97763-5491.',
    h1: 'Onde estamos em Itapevi e como falar com o professor.',
    noscriptSummary:
      'Rua Ernesto Gonçalves, 97, Jardim São Luís, Itapevi - SP, Brasil. Referência: placa azul de Aulas de Música. WhatsApp: (11) 97763-5491.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/materiais-musicais',
    title: 'Materiais Musicais — Em Preparação | Professor Douglas',
    description:
      'Área destinada futuramente a apostilas, partituras, jogos musicais, exercícios e materiais em PDF preparados pelo Professor Douglas.',
    h1: 'Materiais Musicais.',
    noscriptSummary:
      'Espaço estruturado para reunir futuramente jogos musicais, apostilas, partituras, exercícios musicais e materiais educativos em PDF.',
    priority: '0.5',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-violao-itapevi',
    title: 'Aula de Violão em Itapevi e Online | Professor Douglas',
    description:
      'Aula de violão em Itapevi presencial e aula de violão online com o Professor Douglas. Aprenda acordes, levadas, dedilhados e músicas do seu gosto desde a primeira aula.',
    h1: 'Aula de Violão em Itapevi e Online',
    noscriptSummary:
      'Curso completo de violão presencial em Itapevi e online: acordes, ritmos, dedilhado, teoria aplicada e repertório escolhido pelo aluno.',
    courseName: 'Curso de Violão — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de violão com foco em levadas, dedilhados, formação de acordes, leitura de cifras e repertório personalizado.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-teclado-itapevi',
    title: 'Aula de Teclado em Itapevi e Online | Professor Douglas',
    description:
      'Aula de teclado em Itapevi presencial e aula de teclado online. Desenvolva independência das mãos, inversões de acordes, leitura e acompanhamento prático.',
    h1: 'Aula de Teclado em Itapevi e Online',
    noscriptSummary:
      'Curso de teclado presencial em Itapevi e online: coordenação entre mão esquerda e direita, escalas, acordes, harmonia aplicada e repertório.',
    courseName: 'Curso de Teclado — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de teclado focadas em independência das mãos, formação e inversão de acordes, leitura musical e acompanhamento.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-bateria-itapevi',
    title: 'Aula de Bateria em Itapevi e Online | Professor Douglas',
    description:
      'Aula de bateria em Itapevi presencial e aula de bateria online. Trabalhe coordenação motora, grooves, leitura rítmica, viradas e controle de tempo.',
    h1: 'Aula de Bateria em Itapevi e Online',
    noscriptSummary:
      'Curso de bateria presencial em Itapevi e online: independência de membros, técnica de baquetas, grooves variados, leitura rítmica e prática musical.',
    courseName: 'Curso de Bateria — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de bateria para desenvolver coordenação dos quatro membros, grooves, viradas musicais e precisão rítmica.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-guitarra-itapevi',
    title: 'Aula de Guitarra em Itapevi e Online | Professor Douglas',
    description:
      'Aula de guitarra em Itapevi presencial e aula de guitarra online. Domine palhetada, bends, escalas, timbres, improvisação e músicas do seu estilo favorito.',
    h1: 'Aula de Guitarra em Itapevi e Online',
    noscriptSummary:
      'Curso de guitarra presencial em Itapevi e online: técnica de palhetada, ligaduras, escalas, improvisação, timbragem e repertório.',
    courseName: 'Curso de Guitarra — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de guitarra com desenvolvimento técnico, criação de solos, harmonia aplicada, timbres e improvisação.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-cavaquinho-itapevi',
    title: 'Aula de Cavaquinho em Itapevi e Online | Professor Douglas',
    description:
      'Aula de cavaquinho em Itapevi presencial e online. Aprenda palhetada de samba e pagode, cadências harmônicas, inversões e condução de roda.',
    h1: 'Aula de Cavaquinho em Itapevi e Online',
    noscriptSummary:
      'Curso de cavaquinho presencial em Itapevi e online: ritmo de samba, pagode e choro, palhetada, acordes no braço e repertório brasileiro.',
    courseName: 'Curso de Cavaquinho — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de cavaquinho com foco na palhetada brasileira, swing, condução harmônica e repertório de samba, pagode e choro.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-ukulele-itapevi',
    title: 'Aula de Ukulele em Itapevi e Online | Professor Douglas',
    description:
      'Aula de ukulele em Itapevi presencial e online. Instrumento leve e acessível para tocar batidas, fingerstyle e suas músicas favoritas desde o início.',
    h1: 'Aula de Ukulele em Itapevi e Online',
    noscriptSummary:
      'Curso de ukulele presencial em Itapevi e online: afinação reentrante, batidas, dedilhados, acordes e repertório variado.',
    courseName: 'Curso de Ukulele — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de ukulele com foco em coordenação leve, levadas versáteis, fingerstyle melódico e repertório personalizado.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-viola-caipira-itapevi',
    title: 'Aula de Viola Caipira em Itapevi e Online | Professor Douglas',
    description:
      'Aula de viola caipira em Itapevi presencial e online. Aprenda afinação Cebolão, ponteios em dueto, pagode de viola, toadas e repertório sertanejo de raiz.',
    h1: 'Aula de Viola Caipira em Itapevi e Online',
    noscriptSummary:
      'Curso de viola caipira presencial em Itapevi e online: afinações tradicionais, ponteios, escalas em terças e sextas e ritmos caipiras.',
    courseName: 'Curso de Viola Caipira — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de viola caipira abordando afinações tradicionais, ponteios em dueto e ritmos da música de raiz.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-gaita-diatonica-itapevi',
    title: 'Aula de Gaita Diatônica em Itapevi e Online | Professor Douglas',
    description:
      'Aula de gaita em Itapevi presencial e online. Aprenda embocadura de nota limpa, respiração, bends e uso de posições para blues, rock, folk e MPB.',
    h1: 'Aula de Gaita Diatônica em Itapevi e Online',
    noscriptSummary:
      'Curso de gaita diatônica presencial em Itapevi e online: notas limpas, controle de fôlego, bends, posições e improvisação.',
    courseName: 'Curso de Gaita Diatônica — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de gaita diatônica com foco em embocadura, respiração diafragmática, bends e aplicação melódica e improvisada.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-violino-itapevi',
    title: 'Aula de Violino em Itapevi e Online | Professor Douglas',
    description:
      'Aula de violino em Itapevi presencial e aula de violino online. Desenvolva postura, controle do arco, afinação precisa e leitura musical aplicada.',
    h1: 'Aula de Violino em Itapevi e Online',
    noscriptSummary:
      'Curso de violino presencial em Itapevi e online: postura correta, técnica de arco, percepção de afinação, leitura e repertório.',
    courseName: 'Curso de Violino — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de violino trabalhando ergonomia, domínio do arco, afinação auditiva e leitura aplicada ao repertório.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/aula-de-contrabaixo-itapevi',
    title: 'Aula de Contrabaixo em Itapevi e Online | Professor Douglas',
    description:
      'Aula de contrabaixo em Itapevi presencial e online. Aprenda pizzicato, abafamento, construção de grooves, harmonia funcional e prática em conjunto.',
    h1: 'Aula de Contrabaixo em Itapevi e Online',
    noscriptSummary:
      'Curso de contrabaixo presencial em Itapevi e online: pulsação, grooves, leitura de cifras, escalas e criação de linhas de baixo.',
    courseName: 'Curso de Contrabaixo — Presencial em Itapevi e Online',
    courseDescription:
      'Aulas práticas de contrabaixo elétrico focadas em groove, precisão rítmica com bateria, condução harmônica e técnica de mão direita e esquerda.',
    priority: '0.9',
    changefreq: 'monthly',
  },
];

export function getSeoRoute(pathname: string): SeoRouteMeta {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return SEO_ROUTES.find((r) => r.path === clean) ?? SEO_ROUTES[0];
}

export function buildStructuredDataJsonLd(route: SeoRouteMeta, baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const canonicalUrl = `${cleanBase}${route.path === '/' ? '' : route.path}`;

  const schoolNode: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MusicSchool',
    '@id': `${cleanBase}/#musicschool`,
    name: 'Professor Douglas — Escola de Música',
    description:
      'Escola de música em Itapevi com mais de 15 anos de experiência no ensino musical. Aulas presenciais em Itapevi e aulas online de violão, teclado, bateria, guitarra, cavaquinho, ukulele, viola caipira, gaita diatônica, violino e contrabaixo.',
    url: cleanBase || '/',
    telephone: '+55-11-97763-5491',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rua Ernesto Gonçalves, 97',
      addressLocality: 'Itapevi',
      addressRegion: 'SP',
      addressCountry: 'BR',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Itapevi',
      },
      {
        '@type': 'Country',
        name: 'Brasil',
      },
    ],
    founder: {
      '@type': 'Person',
      name: 'Douglas',
      jobTitle: 'Professor de Música',
    },
  };

  if (!route.courseName) {
    return JSON.stringify(schoolNode);
  }

  const courseNode: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: route.courseName,
    description: route.courseDescription ?? route.description,
    url: canonicalUrl,
    provider: {
      '@type': 'MusicSchool',
      name: 'Professor Douglas — Escola de Música',
      sameAs: cleanBase || '/',
    },
    hasCourseInstance: [
      {
        '@type': 'CourseInstance',
        courseMode: 'onsite',
        location: {
          '@type': 'Place',
          name: 'Professor Douglas — Escola de Música',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Rua Ernesto Gonçalves, 97, Jardim São Luís',
            addressLocality: 'Itapevi',
            addressRegion: 'SP',
            addressCountry: 'BR',
          },
        },
      },
      {
        '@type': 'CourseInstance',
        courseMode: 'online',
      },
    ],
  };

  return JSON.stringify([schoolNode, courseNode]);
}
