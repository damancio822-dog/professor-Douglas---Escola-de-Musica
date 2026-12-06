export interface MethodologyPillar {
  index: string;
  title: string;
  description: string;
}

export const METHODOLOGY_INTRO = {
  title: 'Você aprende música praticando música.',
  paragraphs: [
    'Nas aulas do Professor Douglas, o aprendizado começa diretamente no instrumento. Desde a primeira aula, o aluno tem contato com a prática musical e começa a desenvolver suas habilidades utilizando músicas de seu próprio gosto.',
    'A metodologia une prática e teoria, permitindo que cada conceito aprendido seja aplicado diretamente na execução musical.',
    'O objetivo é desenvolver não apenas a capacidade de tocar músicas, mas também a compreensão musical, a criatividade, a independência e a confiança do aluno.',
  ],
};

export const METHODOLOGY_PILLARS: MethodologyPillar[] = [
  {
    index: '01',
    title: 'Coordenação motora',
    description:
      'Exercícios para desenvolver independência, precisão, agilidade e domínio dos movimentos necessários para tocar.',
  },
  {
    index: '02',
    title: 'Acordes e escalas',
    description:
      'Aprendizado dos fundamentos musicais necessários para compreender, acompanhar e executar diferentes músicas.',
  },
  {
    index: '03',
    title: 'Ritmos e acompanhamento',
    description:
      'Desenvolvimento da percepção rítmica, levadas, acompanhamento e domínio dos diferentes ritmos musicais.',
  },
  {
    index: '04',
    title: 'Teoria musical aplicada',
    description:
      'Aprender conceitos musicais e utilizá-los diretamente na prática do instrumento.',
  },
  {
    index: '05',
    title: 'Repertório personalizado',
    description:
      'As músicas trabalhadas são escolhidas considerando o gosto musical, o nível e os objetivos de cada aluno.',
  },
  {
    index: '06',
    title: 'Prática em conjunto',
    description:
      'Desenvolvimento da capacidade de acompanhar outras pessoas, manter o ritmo e tocar junto.',
  },
  {
    index: '07',
    title: 'Improvisação',
    description:
      'Desenvolvimento da criatividade, expressão musical e capacidade de criar novas ideias utilizando o conhecimento adquirido.',
  },
];

export const SCHOOL_DIFFERENTIALS: Array<{index: string; title: string; detail: string}> = [
  {
    index: '01',
    title: 'Mais de 15 anos de experiência no ensino musical',
    detail:
      'Trajetória dedicada a formar alunos iniciantes e intermediários com clareza didática e acompanhamento próximo.',
  },
  {
    index: '02',
    title: 'Aprendizado prático desde a primeira aula',
    detail:
      'O contato com o instrumento acontece desde o início, sem longas etapas teóricas desconectadas da música.',
  },
  {
    index: '03',
    title: 'Repertório personalizado',
    detail:
      'As músicas trabalhadas respeitam seu estilo preferido, mantendo a motivação viva em cada conquista.',
  },
  {
    index: '04',
    title: 'Teoria aplicada diretamente ao instrumento',
    detail:
      'Cada conceito harmônico ou rítmico é experimentado na hora de tocar, facilitando a compreensão real.',
  },
  {
    index: '05',
    title: 'Planos com possibilidade de até três aulas por semana',
    detail:
      'Flexibilidade de frequência semanal para adaptar os estudos à sua rotina e ao ritmo de evolução desejado.',
  },
  {
    index: '06',
    title: 'Atendimento presencial e online',
    detail:
      'Aulas presenciais em Itapevi e atendimento online estruturado para alunos de outras cidades.',
  },
];

export const TEACHER_BIO = {
  title: 'Prazer, sou Douglas.',
  paragraphs: [
    'Sou professor de música há mais de 15 anos e acredito que o aprendizado musical deve ser uma experiência prática, estimulante e personalizada.',
    'Ao longo da minha trajetória, desenvolvi uma metodologia que valoriza o desenvolvimento individual e o prazer de aprender.',
    'Meu objetivo é ajudar cada aluno a desenvolver suas habilidades musicais respeitando seu ritmo, seus interesses e seus objetivos.',
    'Nas aulas, trabalhamos os fundamentos musicais e aplicamos cada aprendizado diretamente na prática, utilizando músicas que fazem parte do gosto musical do aluno.',
    'Acredito que aprender música é muito mais do que estudar notas: é desenvolver expressão, criatividade, confiança e prazer em tocar.',
  ],
};
