export type RegionFilterKey =
  | 'todas'
  | 'itapevi'
  | 'jandira'
  | 'cotia'
  | 'barueri'
  | 'online';

export interface RegionFilterOption {
  key: RegionFilterKey;
  label: string;
}

export interface LessonVideoItem {
  id: string;
  instrumentName: string;
  instrumentPath: string;
  title: string;
  summary: string;
  modalityLabel: string;
  posterUrl: string;
  posterAlt: string;
  videoUrl?: string;
  regions: RegionFilterKey[];
  hashtags: string[];
}

export const REGION_FILTERS: RegionFilterOption[] = [
  {key: 'todas', label: '#TodasAsRegiões'},
  {key: 'itapevi', label: '#Itapevi'},
  {key: 'jandira', label: '#Jandira'},
  {key: 'cotia', label: '#Cotia'},
  {key: 'barueri', label: '#Barueri'},
  {key: 'online', label: '#AulasOnline'},
];

export const REGIONAL_HASHTAG_DIRECTORY: Array<{
  tag: string;
  cityLabel: string;
}> = [
  {tag: '#AulasDeMusicaItapevi', cityLabel: 'Itapevi'},
  {tag: '#AulasDeMusicaJandira', cityLabel: 'Jandira'},
  {tag: '#AulasDeMusicaCotia', cityLabel: 'Cotia'},
  {tag: '#AulasDeMusicaBarueri', cityLabel: 'Barueri'},
  {tag: '#AulasDeMusicaSantanaDeParnaiba', cityLabel: 'Santana de Parnaíba'},
  {tag: '#AulasDeMusicaVargemGrandePaulista', cityLabel: 'Vargem Grande Paulista'},
  {tag: '#AulasDeMusicaOnline', cityLabel: 'Online'},
  {tag: '#ViolaoItapevi', cityLabel: 'Itapevi e região'},
  {tag: '#TecladoItapevi', cityLabel: 'Itapevi e região'},
  {tag: '#BateriaItapevi', cityLabel: 'Itapevi e região'},
  {tag: '#GuitarraItapevi', cityLabel: 'Itapevi e região'},
  {tag: '#EscolaDeMusicaItapevi', cityLabel: 'Itapevi'},
];

export const LESSON_VIDEOS: LessonVideoItem[] = [
  {
    id: 'aulas-diversos-alunos-escola',
    instrumentName: 'Música',
    instrumentPath: '/instrumentos',
    title: 'Nossos alunos na prática — teclado, violão, bateria e muito mais',
    summary:
      'Diversos alunos da escola em momentos reais de aula e apresentação no teclado, violão, cavaquinho, guitarra, bateria e contrabaixo.',
    modalityLabel: 'Presencial em Itapevi · Diversas idades',
    posterUrl: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_16.02.44_fab25924.jpeg',
    posterAlt: 'Diversos alunos da escola tocando teclado, violão, guitarra, bateria e contrabaixo',
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-12-06_at_16.46.46_0d0b6987.mp4',
    regions: ['itapevi', 'jandira', 'cotia', 'barueri', 'online'],
    hashtags: ['#AulasDeMusicaItapevi', '#EscolaDeMusicaItapevi', '#NossosAlunos', '#MusicaParaTodos'],
  },
  {
    id: 'aula-ailton-hugo-faz-chover',
    instrumentName: 'Violão e Bateria',
    instrumentPath: '/aula-de-violao-itapevi',
    title: 'Ailton (violão) e Hugo (bateria) — "Faz Chover"',
    summary:
      'Pai e filho de Jandira tocando juntos no estúdio durante a aula, unindo base de violão e bateria no louvor "Faz Chover".',
    modalityLabel: 'Alunos de Jandira · Presencial em Itapevi',
    posterUrl: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_16.02.44_fab25924.jpeg',
    posterAlt: 'Ailton no violão e Hugo na bateria tocando Faz Chover na aula',
    videoUrl: '/assets/aistudio/video_ailton_aula_489c63ea.mp4',
    regions: ['jandira', 'itapevi'],
    hashtags: ['#AulasDeMusicaJandira', '#AulasDeMusicaItapevi', '#ViolãoEBateria', '#Louvor'],
  },
  {
    id: 'aula-helena-nas-moradas-do-senhor',
    instrumentName: 'Teclado',
    instrumentPath: '/aula-de-teclado-itapevi',
    title: 'Helena no teclado — tempo de "Nas Moradas do Senhor"',
    summary:
      'Aluna de Cotia desenvolvendo firmeza rítmica, coordenação entre as mãos e acompanhamento no hino "Nas Moradas do Senhor".',
    modalityLabel: 'Aluna de Cotia · Aula de Teclado',
    posterUrl: '/src/assets/images/inst_teclado_1795988509035.jpg',
    posterAlt: 'Aluna Helena tocando o hino Nas Moradas do Senhor no teclado',
    videoUrl: '/assets/aistudio/video_helena_aluna_a99f0fae.mp4',
    regions: ['cotia', 'itapevi', 'online'],
    hashtags: ['#AulasDeMusicaCotia', '#TecladoCotia', '#AulasDeMusicaItapevi', '#HinosNoTeclado'],
  },
  {
    id: 'aula-gabi-cedo-ou-tarde',
    instrumentName: 'Violão',
    instrumentPath: '/aula-de-violao-itapevi',
    title: 'Gabi no violão — primeira música: "Cedo ou Tarde" (NX Zero)',
    summary:
      'Aluna executando sua primeira música completa no violão, unindo ritmo, troca de acordes e fluidez em "Cedo ou Tarde".',
    modalityLabel: 'Primeira música no violão · Presencial em Itapevi',
    posterUrl: '/src/assets/images/inst_violao_1795988509104.jpg',
    posterAlt: 'Aluna Gabi tocando Cedo ou Tarde do NX Zero no violão',
    videoUrl: '/assets/aistudio/aluna_viol_o_gabi_41b1ea76.mp4',
    regions: ['itapevi'],
    hashtags: ['#AulasDeMusicaItapevi', '#PrimeiraMusicaNoViolao', '#ViolãoItapevi', '#CedoOuTarde'],
  },
  {
    id: 'aula-kayan-composicao-autoral',
    instrumentName: 'Teclado',
    instrumentPath: '/aula-de-teclado-itapevi',
    title: 'Kayan no teclado — primeira música e composição autoral',
    summary:
      'Aluno tocando no teclado e cantando sua primeira música, uma composição autoral criada durante o aprendizado no estúdio.',
    modalityLabel: 'Composição autoral no teclado · Presencial em Itapevi',
    posterUrl: '/src/assets/images/inst_teclado_1795988509035.jpg',
    posterAlt: 'Aluno Kayan tocando sua primeira música autoral no teclado',
    videoUrl: '/assets/aistudio/kayan_autoral_9aee6336.mp4',
    regions: ['itapevi'],
    hashtags: ['#AulasDeMusicaItapevi', '#TecladoItapevi', '#MusicaAutoral', '#PrimeiraMusica'],
  },
  {
    id: 'aula-willian-primeira-aula-bateria',
    instrumentName: 'Bateria',
    instrumentPath: '/aula-de-bateria-itapevi',
    title: 'Willian na bateria — tocando junto com a música na 1ª aula',
    summary:
      'Aluno em sua primeira aula de bateria já acompanhando a música no tempo certo, unindo chimbal, caixa e bumbo na prática.',
    modalityLabel: 'Primeira aula de bateria · Presencial em Itapevi',
    posterUrl: '/src/assets/images/inst_bateria_1795988509719.jpg',
    posterAlt: 'Aluno Willian em sua primeira aula de bateria tocando junto com a música',
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-12-06_at_16.47.05_3c01c84d.mp4',
    regions: ['itapevi'],
    hashtags: ['#AulasDeMusicaItapevi', '#BateriaItapevi', '#PrimeiraAulaDeBateria', '#BateriaNaPratica'],
  },
  {
    id: 'aula-kaique-primeira-musica-cavaquinho',
    instrumentName: 'Cavaquinho',
    instrumentPath: '/aula-de-cavaquinho-itapevi',
    title: 'Kaique no cavaquinho — tocando sua primeira música',
    summary:
      'Aluno executando sua primeira música completa no cavaquinho durante a aula, unindo palhetada firme e troca de acordes no tempo.',
    modalityLabel: 'Primeira música no cavaquinho · Presencial em Itapevi',
    posterUrl: '/src/assets/images/inst_cavaquinho_1795993555142.jpg',
    posterAlt: 'Aluno Kaique tocando sua primeira música no cavaquinho',
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-12-06_at_16.46.58_ee82e95e.mp4',
    regions: ['itapevi'],
    hashtags: ['#AulasDeMusicaItapevi', '#CavaquinhoItapevi', '#PrimeiraMusica', '#PagodeESamba'],
  },
];
