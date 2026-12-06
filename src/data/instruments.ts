export type InstrumentCategory =
  | 'Cordas dedilhadas'
  | 'Teclas'
  | 'Percussão e sopro'
  | 'Cordas friccionadas e graves';

export type InstrumentVisualKey =
  | 'cavaquinho'
  | 'ukulele'
  | 'viola-caipira'
  | 'gaita-diatonica'
  | 'contrabaixo';

export interface InstrumentData {
  slug: string;
  path: string;
  name: string;
  category: InstrumentCategory;
  shortDescription: string;
  imageUrl?: string;
  imageAlt: string;
  visualKey?: InstrumentVisualKey;
  pageTitle: string;
  localKeyword: string;
  onlineKeyword: string;
  introduction: string[];
  whatYouWillLearn: string[];
  musicalTopics: {title: string; detail: string}[];
  appliedTheory: string;
  motorCoordination: string;
  repertoireExamples: string;
  whatsappMessage: string;
}

export const INSTRUMENTS: InstrumentData[] = [
  {
    slug: 'violao',
    path: '/aula-de-violao-itapevi',
    name: 'Violão',
    category: 'Cordas dedilhadas',
    shortDescription:
      'Batidas, dedilhados, formação de acordes e acompanhamento para tocar suas músicas preferidas desde os primeiros encontros.',
    imageUrl: '/src/assets/images/inst_violao_1795988509104.jpg',
    imageAlt:
      'Violão acústico com cordas de nylon apoiado em suporte de madeira no estúdio da escola Professor Douglas em Itapevi',
    pageTitle: 'Aula de Violão em Itapevi e Online',
    localKeyword: 'Aula de violão em Itapevi',
    onlineKeyword: 'Aula de violão online',
    introduction: [
      'O violão é um dos instrumentos mais versáteis e acolhedores para quem deseja começar a fazer música ou aprofundar o próprio domínio harmônico. Em poucas semanas de prática bem orientada, já é possível acompanhar canções completas com segurança rítmica e sonoridade limpa.',
      'Nas aulas do Professor Douglas, você não passa meses apenas decorando nomes de cordas sem tocar música de verdade. Desde o primeiro encontro, trabalhamos a postura natural das mãos, os primeiros acordes e a coordenação de batidas diretamente em canções escolhidas por você.',
    ],
    whatYouWillLearn: [
      'Posicionamento confortável do instrumento para evitar tensão no punho e nos ombros.',
      'Troca fluida entre acordes maiores, menores e com sétima sem interromper o pulso da música.',
      'Levadas de mão direita com palheta e dedos para diferentes estilos musicais.',
      'Dedilhados arpejados para conduções suaves e introdução ao violão fingerstyle.',
      'Superação progressiva da pestana com exercícios graduais de força e alavanca.',
      'Leitura prática de cifras e tablaturas para aprender novas músicas com autonomia.',
    ],
    musicalTopics: [
      {
        title: 'Mecânica das mãos e sonoridade',
        detail: 'Precisão da mão esquerda próxima aos trastes para eliminar trastejamentos e ataque equilibrado na boca do violão.',
      },
      {
        title: 'Padrões rítmicos e dinâmica',
        detail: 'Construção de batidas em compassos binários, ternários e quaternários, além do controle de acentuação e abafamento.',
      },
      {
        title: 'Campo harmônico e transposição',
        detail: 'Compreensão de como os acordes se relacionam dentro de uma tonalidade para adaptar músicas ao seu alcance vocal ou uso do capotraste.',
      },
      {
        title: 'Escalas e frases melódicas',
        detail: 'Condução de baixos de passagem, pequenos arranjos entre acordes e solos melódicos no braço do instrumento.',
      },
    ],
    appliedTheory:
      'Em vez de estudar intervalos e formação de tríades apenas no caderno, cada conceito teórico aparece na hora em que você monta um acorde no braço do violão. Quando você entende por que uma sequência soa familiar em diversas músicas, fica muito mais simples tirar canções de ouvido e memorizar progressões.',
    motorCoordination:
      'A coordenação no violão exige que cada mão cumpra um papel distinto: a mão direita sustenta o tempo constante enquanto a mão esquerda antecipa a mudança de desenhos no braço. Trabalhamos essa sincronia de forma progressiva, começando em andamentos confortáveis até que o movimento se torne automático.',
    repertoireExamples:
      'O repertório é moldado pelo seu gosto musical: MPB, Bossa Nova, Pop, Rock acústico, Sertanejo, Samba, Folk ou louvor. Cada música escolhida serve como laboratório vivo para consolidar novos acordes, batidas e dedilhados.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Violão.',
  },
  {
    slug: 'teclado',
    path: '/aula-de-teclado-itapevi',
    name: 'Teclado',
    category: 'Teclas',
    shortDescription:
      'Independência das mãos, inversões de acordes, leitura e arranjo para acompanhar ou solar com segurança.',
    imageUrl: '/src/assets/images/inst_teclado_1795988509035.jpg',
    imageAlt:
      'Teclado musical preto sobre mesa de madeira em estúdio iluminado naturalmente para aulas de música',
    pageTitle: 'Aula de Teclado em Itapevi e Online',
    localKeyword: 'Aula de teclado em Itapevi',
    onlineKeyword: 'Aula de teclado online',
    introduction: [
      'O teclado oferece uma visualização extremamente clara da música: notas graves à esquerda, agudas à direita, intervalos visíveis e uma riqueza enorme de possibilidades harmônicas e melódicas.',
      'Nas aulas do Professor Douglas, você aprende tanto a tocar melodias com a mão direita acompanhadas pela mão esquerda quanto a executar o acompanhamento completo de canções usando cifras e condução de vozes.',
    ],
    whatYouWillLearn: [
      'Postura de mãos e dedos curvados para ganhar agilidade sem fadiga.',
      'Independência progressiva entre mão esquerda (baixos e bases) e mão direita (melodia ou acordes).',
      'Formação de acordes maiores, menores, diminutos e com extensões diretamente nas teclas.',
      'Inversões de acordes para fazer encadeamentos suaves sem saltos bruscos pelo teclado.',
      'Leitura prática de cifras e introdução à leitura rítmica e melódica na pauta.',
      'Condução rítmica e uso consciente de timbres (piano, piano elétrico, pads e órgãos).',
    ],
    musicalTopics: [
      {
        title: 'Digitação e escalas práticas',
        detail: 'Passagem de polegar e organização dos dedos nas escalas mais usadas para soltar os movimentos e reconhecer tonalidades.',
      },
      {
        title: 'Voicings e encadeamento harmônico',
        detail: 'Como distribuir as notas de um acorde entre as duas mãos para alcançar uma sonoridade cheia, limpa e equilibrada.',
      },
      {
        title: 'Acompanhamento rítmico no piano e teclado',
        detail: 'Padrões de mão esquerda e direita para baladas, pop, soul, jazz, música brasileira e acompanhamento congregacional.',
      },
      {
        title: 'Improvisação sobre progressões',
        detail: 'Uso de escalas e arpejos sobre acordes para criar introduções, passagens e solos melódicos.',
      },
    ],
    appliedTheory:
      'No teclado, a teoria musical se torna visual. Ao aprender formação de acordes, escalas e funções harmônicas diretamente nas teclas brancas e pretas, o aluno passa a entender a estrutura das músicas que ouve e ganha liberdade para criar seus próprios arranjos.',
    motorCoordination:
      'Tocar teclado envolve coordenar dois ritmos e funções diferentes ao mesmo tempo. Utilizamos estudos graduais de coordenação bilateral que isolam primeiro cada mão e depois integram os movimentos no pulso real das músicas do aluno.',
    repertoireExamples:
      'Trabalhamos desde canções pop e trilhas instrumentais conhecidas até MPB, rock clássico, jazz e repertório gospel, equilibrando peças solo e acompanhamento de voz ou banda.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Teclado.',
  },
  {
    slug: 'bateria',
    path: '/aula-de-bateria-itapevi',
    name: 'Bateria',
    category: 'Percussão e sopro',
    shortDescription:
      'Coordenação dos quatro membros, controle de tempo, grooves e viradas musicais tocando junto com música de verdade.',
    imageUrl: '/src/assets/images/inst_bateria_1795988509719.jpg',
    imageAlt:
      'Bateria acústica de madeira clara com pratos de bronze montada em sala de aula organizada',
    pageTitle: 'Aula de Bateria em Itapevi e Online',
    localKeyword: 'Aula de bateria em Itapevi',
    onlineKeyword: 'Aula de bateria online',
    introduction: [
      'A bateria é o coração rítmico da música moderna. Muito além de força, tocar bateria bem exige controle, equilíbrio entre peças, escuta atenta e firmeza no andamento.',
      'Desde as primeiras aulas, você já senta no instrumento para executar grooves reais e acompanhar faixas musicais, construindo coordenação motora e musicalidade passo a passo.',
    ],
    whatYouWillLearn: [
      'Pegada correta de baquetas (matched grip) aproveitando o rebote natural das peles.',
      'Postura de banco e posicionamento de pedais de bumbo e chimbal para tocar com conforto.',
      'Coordenação independente entre mão direita, mão esquerda, pé direito e pé esquerdo.',
      'Grooves fundamentais de Rock, Pop, Funk, Blues, Baião, Samba e Reggae.',
      'Construção de viradas musicais que conectam partes da música sem perder o tempo.',
      'Leitura rítmica prática para compreender partituras de bateria e subdivisões.',
    ],
    musicalTopics: [
      {
        title: 'Técnica de mãos e rudimentos',
        detail: 'Toques simples, duplos, paradiddles e acentuações aplicados diretamente entre caixa, chimbal e condução.',
      },
      {
        title: 'Subdivisão e percepção de pulso',
        detail: 'Domínio de semínimas, colcheias, semicolcheias e tercinas com auxílio consciente do metrônomo.',
      },
      {
        title: 'Dinâmica e equilíbrio do kit',
        detail: 'Controle de volume entre chimbal, caixa e bumbo para que a bateria soe coesa e musical em qualquer ambiente.',
      },
      {
        title: 'Estrutura de música e prática com playbacks',
        detail: 'Como identificar verso, refrão, ponte e convenções para acompanhar bandas e gravações.',
      },
    ],
    appliedTheory:
      'A teoria na bateria é rítmica e estrutural: fórmulas de compasso, figuras de duração, pausas, síncopes e forma musical. Cada figura rítmica aprendida é imediatamente testada no kit e reconhecida dentro das músicas que o aluno deseja tocar.',
    motorCoordination:
      'Poucos instrumentos desenvolvem tanto a coordenação motora global quanto a bateria. Os exercícios trabalham a independência progressiva dos quatro membros, destravando combinações entre bumbo, caixa e pratos sem tensão muscular.',
    repertoireExamples:
      'Você escolhe as músicas que mais gosta no Rock nacional e internacional, Pop, Funk Groove, MPB, Samba-rock ou Worship, usando faixas de acompanhamento para desenvolver tempo sólido e expressão.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Bateria.',
  },
  {
    slug: 'guitarra',
    path: '/aula-de-guitarra-itapevi',
    name: 'Guitarra',
    category: 'Cordas dedilhadas',
    shortDescription:
      'Riffs, bases, técnica de palhetada, escalas e improvisação com foco em timbre e expressão.',
    imageUrl: '/src/assets/images/inst_guitarra_1795988509837.jpg',
    imageAlt:
      'Guitarra elétrica sunburst apoiada ao lado de amplificador em estúdio de ensino musical',
    pageTitle: 'Aula de Guitarra em Itapevi e Online',
    localKeyword: 'Aula de guitarra em Itapevi',
    onlineKeyword: 'Aula de guitarra online',
    introduction: [
      'A guitarra elétrica reúne energia rítmica, riqueza harmônica e imensa capacidade expressiva nos solos. Seja para tocar bases marcantes com banda ou construir frases próprias em improvisos, o caminho fica muito mais claro com orientação prática.',
      'As aulas combinam técnica limpa, domínio do braço do instrumento e estudo de timbres diretamente em riffs, bases e solos escolhidos de acordo com a sua referência musical.',
    ],
    whatYouWillLearn: [
      'Palhetada alternada e controle de ruídos com abafamento de cordas (palm mute e muting).',
      'Execução expressiva de bends afinados, vibrato, slide, hammer-on e pull-off.',
      'Power chords, tríades, tétrades e acordes de acompanhamento em diferentes regiões do braço.',
      'Escalas pentatônica, maior, menor e aplicação prática em solos e improvisação.',
      'Entendimento de captadores, controles da guitarra e regulagem básica de amplificador.',
      'Leitura de tablaturas, cifras e construção de frases rítmicas.',
    ],
    musicalTopics: [
      {
        title: 'Mapeamento do braço (CAGED e tríades)',
        detail: 'Enxergar acordes, arpejos e escalas conectados ao longo de todo o braço sem ficar preso a apenas um desenho.',
      },
      {
        title: 'Linguagem de guitarra rítmica',
        detail: 'Construção de riffs, levadas de rock, funk com acordes abafados, arpejos limpos e condução em banda.',
      },
      {
        title: 'Fraseado e improvisação',
        detail: 'Como transformar escalas em melodias com começo, meio e fim, respeitando as notas-alvo dos acordes.',
      },
      {
        title: 'Timbre e dinâmica',
        detail: 'Exploração de ataque de palheta, controle de volume no instrumento e escolha entre som limpo, crunch e drive.',
      },
    ],
    appliedTheory:
      'Na guitarra, intervalos, campo harmônico e escalas servem para dar liberdade criativa. Em vez de decorar padrões mecânicos sem contexto, você aprende como relacionar a escala ao acorde que está soando no momento.',
    motorCoordination:
      'A precisão na guitarra nasce da sincronia milimétrica entre o movimento da palheta e a digitação da mão esquerda, somada ao controle de abafamento das cordas vizinhas para que cada nota soe definida.',
    repertoireExamples:
      'Do Rock clássico e moderno ao Blues, Pop, Funk, Indie, Metal melódico e música brasileira, trabalhamos riffs, bases e solos das músicas que inspiram você a pegar a guitarra todos os dias.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Guitarra.',
  },
  {
    slug: 'cavaquinho',
    path: '/aula-de-cavaquinho-itapevi',
    name: 'Cavaquinho',
    category: 'Cordas dedilhadas',
    shortDescription:
      'Palhetada brasileira, swing, inversões de acordes e cadências para tocar samba, pagode e choro.',
    imageUrl: '/src/assets/images/inst_cavaquinho_1795993555142.jpg',
    visualKey: 'cavaquinho',
    imageAlt:
      'Cavaquinho acústico de quatro cordas apoiado em suporte de madeira em estúdio iluminado naturalmente',
    pageTitle: 'Aula de Cavaquinho em Itapevi e Online',
    localKeyword: 'Aula de cavaquinho em Itapevi',
    onlineKeyword: 'Aula de cavaquinho online',
    introduction: [
      'Símbolo da música popular brasileira, o cavaquinho tem uma função única: unir percussão e harmonia em um instrumento compacto e vibrante. O segredo do seu som está no balanço da mão direita e nas conduções harmônicas precisas.',
      'Nas aulas do Professor Douglas, você aprende a construir a palhetada com naturalidade, sem rigidez no punho, aplicando acordes e cadências diretamente em clássicos do samba, do pagode e do choro.',
    ],
    whatYouWillLearn: [
      'Afinação tradicional (Ré-Sol-Si-Ré) e postura para deixar o punho solto na palhetada.',
      'Levadas tradicionais de samba de raiz, partido alto, pagode, samba-enredo e maxixe.',
      'Montagem e encadeamento de acordes com pestanas parciais e inversões no braço.',
      'Trocas rápidas em progressões típicas como II-V-I e baixos descendentes.',
      'Execução de introduções melódicas e pequenas frases de ligação.',
      'Acompanhamento seguro para tocar em rodas de samba e conjuntos.',
    ],
    musicalTopics: [
      {
        title: 'O swing da mão direita',
        detail: 'Controle de subdivisão em semicolcheias, toques abafados e acentuação que dão vida à batida do cavaquinho.',
      },
      {
        title: 'Dicionário prático de acordes e inversões',
        detail: 'Múltiplas formas de tocar o mesmo acorde pelo braço para criar conduções elegantes entre as vozes.',
      },
      {
        title: 'Cadências da música brasileira',
        detail: 'Reconhecimento auditivo e prático das sequências harmônicas mais comuns em sambas e choros.',
      },
      {
        title: 'Melodia e solo no cavaquinho',
        detail: 'Estudo de escalas e arpejos para executar temas instrumentais e introduções características.',
      },
    ],
    appliedTheory:
      'O samba e o choro utilizam progressões harmônicas ricas, com acordes diminutos, inversões e preparações dominantes. Ensinamos essa harmonia na prática, mostrando exatamente como cada acorde prepara o próximo dentro da música.',
    motorCoordination:
      'O cavaquinho pede uma mão direita leve e contínua aliada a trocas ágeis da mão esquerda em espaços menores entre os trastes. Treinamos o relaxamento do antebraço para garantir resistência e constância rítmica.',
    repertoireExamples:
      'Trabalhamos repertório escolhido pelo aluno entre sambas clássicos, pagode dos anos 90 e atuais, samba-enredo e temas de choro acessíveis ao seu momento técnico.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Cavaquinho.',
  },
  {
    slug: 'ukulele',
    path: '/aula-de-ukulele-itapevi',
    name: 'Ukulele',
    category: 'Cordas dedilhadas',
    shortDescription:
      'Instrumento leve e acessível para tocar acordes, batidas e arranjos em fingerstyle desde o primeiro dia.',
    imageUrl: '/src/assets/images/inst_ukulele_1795993556273.jpg',
    visualKey: 'ukulele',
    imageAlt:
      'Ukulele de mogno com quatro cordas apoiado em suporte de madeira no estúdio da escola',
    pageTitle: 'Aula de Ukulele em Itapevi e Online',
    localKeyword: 'Aula de ukulele em Itapevi',
    onlineKeyword: 'Aula de ukulele online',
    introduction: [
      'Leve, portátil e com cordas macias de nylon, o ukulele é uma porta de entrada encantadora para a música, tanto para crianças e iniciantes quanto para quem já toca outro instrumento e busca novas sonoridades.',
      'Nas aulas, exploramos desde os primeiros acordes abertos até batidas elaboradas, dedilhados e arranjos instrumentais completos em que melodia e harmonia acontecem juntas.',
    ],
    whatYouWillLearn: [
      'Compreensão da afinação reentrante (G-C-E-A) e como ela favorece sonoridades brilhantes.',
      'Postura correta sem depender de alça ou apoiando o instrumento com equilíbrio natural.',
      'Batidas com indicador e polegar, além de técnicas percussivas suaves (chunk).',
      'Acordes essenciais e uso de formas móveis ao longo do braço do ukulele.',
      'Dedilhados e introdução ao fingerstyle para tocar melodias solo.',
      'Leitura de cifras e tablaturas específicas para quatro cordas.',
    ],
    musicalTopics: [
      {
        title: 'Timbre e ataque das cordas de nylon',
        detail: 'Como extrair som doce, definido e com bom volume usando a polpa dos dedos ou ataque alternado.',
      },
      {
        title: 'Ritmos versáteis',
        detail: 'Aplicação de levadas Pop, Folk, Reggae, Bossa e MPB adaptadas à tessitura do ukulele.',
      },
      {
        title: 'Acordes móveis e transposição',
        detail: 'Como transportar músicas de violão para o ukulele mantendo tonalidades confortáveis para cantar.',
      },
      {
        title: 'Arranjo melódico (Chord Melody)',
        detail: 'Combinação da melodia principal nas cordas mais agudas com o suporte dos acordes.',
      },
    ],
    appliedTheory:
      'A partir de apenas quatro cordas, o aluno visualiza com facilidade tríades, inversões e campo harmônico, entendendo como montar acordes em qualquer região do braço sem depender apenas de diagramas prontos.',
    motorCoordination:
      'Desenvolvemos coordenação fina e leveza nos dedos da mão esquerda para evitar pressionar com excesso de força, além da fluidez de pulso da mão direita para manter o balanço rítmico contínuo.',
    repertoireExamples:
      'Pop nacional e internacional, Folk, MPB, trilhas sonoras, clássicos havaianos e músicas infantis ou acústicas selecionadas junto ao aluno.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Ukulele.',
  },
  {
    slug: 'viola-caipira',
    path: '/aula-de-viola-caipira-itapevi',
    name: 'Viola Caipira',
    category: 'Cordas dedilhadas',
    shortDescription:
      'Afinação Cebolão, ponteios em dueto, pagode de viola e ritmos tradicionais da música sertaneja de raiz.',
    imageUrl: '/src/assets/images/inst_viola_caipira_1795993555848.jpg',
    visualKey: 'viola-caipira',
    imageAlt:
      'Viola caipira brasileira de dez cordas em cinco pares apoiada em suporte de madeira no estúdio',
    pageTitle: 'Aula de Viola Caipira em Itapevi e Online',
    localKeyword: 'Aula de viola caipira em Itapevi',
    onlineKeyword: 'Aula de viola caipira online',
    introduction: [
      'A viola caipira carrega uma sonoridade inconfundível proporcionada pelos seus cinco pares de cordas. Seus ponteios em dueto e batidas tradicionais fazem parte da história musical brasileira e encantam gerações.',
      'Nas aulas do Professor Douglas, você aprende a dominar a viola de forma clara e organizada, desde a adaptação aos pares de cordas até os ponteios e ritmos típicos da música de raiz.',
    ],
    whatYouWillLearn: [
      'Afinações tradicionais, com foco principal na afinação Cebolão (em Mi ou Ré) e noções de Rio Abaixo.',
      'Técnica de mão direita para pinçar os pares de cordas de forma limpa com dedeira ou dedos.',
      'Escalas duetadas em terças e sextas ao longo do braço da viola.',
      'Ritmos tradicionais: cateretê, toada, guarânia, cururu, moda de viola e pagode de viola.',
      'Execução de ponteios introdutórios e arranjos instrumentais clássicos.',
      'Leitura de tablaturas específicas de viola caipira e cifras.',
    ],
    musicalTopics: [
      {
        title: 'Domínio dos cinco pares',
        detail: 'Precisão para pressionar as duas cordas de cada par simultaneamente sem desafinar ou abafar o par vizinho.',
      },
      {
        title: 'Escalas em dueto e harmonia aberta',
        detail: 'Uso inteligente das cordas soltas afinadas em acorde aberto para criar sonoridades ricas e ressonantes.',
      },
      {
        title: 'Batidas de viola de raiz',
        detail: 'Construção do famoso pagode de viola, recortado, rasqueado e conduções em compasso ternário e composto.',
      },
      {
        title: 'Repertório cantado e instrumental',
        detail: 'Preparação completa para acompanhar duplas, cantar tocando ou interpretar peças solo de viola.',
      },
    ],
    appliedTheory:
      'Como a viola caipira usa afinações abertas, entender intervalos de terça, sexta e a lógica do campo harmônico no braço transforma completamente a facilidade de criar novos ponteios e acompanhar qualquer tonalidade.',
    motorCoordination:
      'A viola exige sincronia refinada entre o polegar (muitas vezes com dedeira) e o indicador/médio nos pares agudos, além de agilidade rítmica para alternar ponteios e batidas no mesmo tema.',
    repertoireExamples:
      'Clássicos da música caipira e sertaneja de raiz, temas instrumentais tradicionais, guarânias e arranjos contemporâneos escolhidos de acordo com os interesses do aluno.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Viola Caipira.',
  },
  {
    slug: 'gaita-diatonica',
    path: '/aula-de-gaita-diatonica-itapevi',
    name: 'Gaita Diatônica',
    category: 'Percussão e sopro',
    shortDescription:
      'Embocadura de nota limpa, controle respiratório, bends e posições para tocar blues, rock, folk e MPB.',
    imageUrl: '/src/assets/images/inst_gaita_diatonica_1795993557176.jpg',
    visualKey: 'gaita-diatonica',
    imageAlt:
      'Gaita diatônica de dez furos cromada sobre mesa de madeira em estúdio iluminado pela janela',
    pageTitle: 'Aula de Gaita Diatônica em Itapevi e Online',
    localKeyword: 'Aula de gaita em Itapevi',
    onlineKeyword: 'Aula de gaita online',
    introduction: [
      'A gaita diatônica — conhecida também como gaita de blues — cabe no bolso, mas entrega uma expressividade vocal impressionante. Sua mecânica une respiração consciente, controle da cavidade oral e escuta musical.',
      'Com orientação direta, você supera rapidamente a dificuldade inicial de isolar cada furo e passa a tocar melodias limpas, efeitos expressivos e frases de improviso.',
    ],
    whatYouWillLearn: [
      'Respiração diafragmática relaxada para soprar e aspirar sem ficar sem fôlego.',
      'Embocadura de nota única (pucker/lip blocking e introdução ao tongue blocking).',
      'Localização segura das notas pelos 10 furos da gaita.',
      'Técnica de bend nos furos aspirados e soprados para alcançar notas expressivas e escala de blues.',
      'Efeitos característicos: vibrato de mão e garganta, trinado, slap e glissando.',
      'Entendimento das posições na gaita (1ª posição para Folk/MPB e 2ª posição / Cross Harp para Blues e Rock).',
    ],
    musicalTopics: [
      {
        title: 'Controle de ar e timbre encorpado',
        detail: 'Uso correto da ressonância da boca e postura das mãos para produzir um som cheio e afinado, sem soprar com força excessiva.',
      },
      {
        title: 'Domínio dos bends',
        detail: 'Ajuste gradual de língua e fluxo de ar para curvar a afinação com precisão musical.',
      },
      {
        title: 'Posições e escolha da tonalidade da gaita',
        detail: 'Como saber qual gaita usar de acordo com o tom da música que está tocando com banda ou acompanhamento.',
      },
      {
        title: 'Fraseado e improviso rítmico',
        detail: 'Construção de diálogos musicais usando pergunta e resposta sobre bases de blues, rock e música brasileira.',
      },
    ],
    appliedTheory:
      'A relação entre a tonalidade fabricada da gaita e o tom real da música (círculo de quintas aplicado às posições) é ensinada de maneira prática, permitindo que o aluno saiba exatamente onde estão a tônica e as notas principais de cada música.',
    motorCoordination:
      'Na gaita, a coordenação acontece de forma interna e sutil: posicionamento dos lábios, movimentação lateral do instrumento, controle do diafragma, formato da língua nos bends e articulação das mãos para moldar o som.',
    repertoireExamples:
      'Blues tradicional e moderno, Folk, Rock clássico, trilhas conhecidas e canções da MPB que valorizam solos e temas melódicos de gaita.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Gaita Diatônica.',
  },
  {
    slug: 'violino',
    path: '/aula-de-violino-itapevi',
    name: 'Violino',
    category: 'Cordas friccionadas e graves',
    shortDescription:
      'Postura equilibrada, domínio do arco, afinação auditiva precisa e leitura aplicada ao repertório.',
    imageUrl: '/src/assets/images/inst_violino_1795988510972.jpg',
    imageAlt:
      'Violino clássico de madeira envernizada e arco repousando ao lado de partitura aberta sobre mesa de madeira',
    pageTitle: 'Aula de Violino em Itapevi e Online',
    localKeyword: 'Aula de violino em Itapevi',
    onlineKeyword: 'Aula de violino online',
    introduction: [
      'O violino encanta pela proximidade com a voz humana e pela beleza do som contínuo produzido pelo arco. Embora tenha fama de ser difícil, quando construído sobre bases corretas de postura e escuta desde o início, o aprendizado flui com muito mais leveza.',
      'As aulas oferecem acompanhamento atento a cada detalhe de empunhadura, posicionamento de arco e afinação, unindo estudo técnico consistente a melodias gratificantes desde cedo.',
    ],
    whatYouWillLearn: [
      'Postura corporal equilibrada e apoio natural do violino com espaleira e queixeira.',
      'Segura empunhadura do arco para manter os dedos flexíveis e o som estável.',
      'Condução paralela do arco entre o cavalete e o espelho, controlando peso e velocidade.',
      'Mapeamento da primeira posição na mão esquerda e desenvolvimento da afinação auditiva.',
      'Golpes de arco fundamentais: detaché, legato e staccato.',
      'Leitura musical na clave de sol aplicada diretamente às peças estudadas.',
    ],
    musicalTopics: [
      {
        title: 'Produção de som e ponto de contato',
        detail: 'Como evitar som arranhado ou fraco equilibrando a velocidade da arcada e a pressão natural do braço direito.',
      },
      {
        title: 'Percepção e referência de afinação',
        detail: 'Treino do ouvido usando cordas soltas e intervalos justos para colocar os dedos na altura exata sem depender de marcas.',
      },
      {
        title: 'Mudança de cordas e ligaduras',
        detail: 'Movimento fluido do cotovelo direito para cruzar entre Sol, Ré, Lá e Mi sem quebras no fraseado.',
      },
      {
        title: 'Expressividade e introdução ao vibrato',
        detail: 'Desenvolvimento gradual de nuances de dinâmica e preparação técnica para o vibrato quando a afinação estiver firme.',
      },
    ],
    appliedTheory:
      'No violino, a leitura da partitura em clave de sol, as armaduras de clave (sustenidos e bemóis) e os intervalos tornam-se ferramentas diretas para prever exatamente a posição dos dedos e o padrão de fôrma da mão esquerda.',
    motorCoordination:
      'Cada braço realiza um movimento distinto no espaço: o braço direito desenha planos horizontais e angulações precisas com o arco, enquanto a mão esquerda articula os dedos verticalmente com independência sobre o espelho.',
    repertoireExamples:
      'Peças didáticas melódicas, temas clássicos selecionados, trilhas sonoras de cinema, música popular e repertório escolhido em conjunto com o aluno.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Violino.',
  },
  {
    slug: 'contrabaixo',
    path: '/aula-de-contrabaixo-itapevi',
    name: 'Contrabaixo',
    category: 'Cordas friccionadas e graves',
    shortDescription:
      'Groove, pulsação firme com a bateria, técnica de mão direita e esquerda e criação de linhas de baixo.',
    imageUrl: '/src/assets/images/inst_contrabaixo_1795993556259.jpg',
    visualKey: 'contrabaixo',
    imageAlt:
      'Contrabaixo elétrico de quatro cordas em acabamento sunburst ao lado de amplificador de estúdio',
    pageTitle: 'Aula de Contrabaixo em Itapevi e Online',
    localKeyword: 'Aula de contrabaixo em Itapevi',
    onlineKeyword: 'Aula de contrabaixo online',
    introduction: [
      'O contrabaixo é a ponte entre o ritmo e a harmonia: sustenta o peso da música junto à bateria enquanto define a base harmônica sobre a qual todos os outros instrumentos se apoiam.',
      'Nas aulas do Professor Douglas, você aprende muito mais do que repetir notas soltas. Trabalhamos sonoridade encorpada, precisão rítmica e entendimento harmônico para criar linhas de baixo musicais e consistentes.',
    ],
    whatYouWillLearn: [
      'Técnica de pizzicato alternado (indicador e médio) com regularidade de timbre e volume.',
      'Abafamento eficiente com ambas as mãos para eliminar sobras e notas indesejadas.',
      'Digitação ergonômica de mão esquerda em escala longa sem tensionar o polegar.',
      'Leitura do bumbo da bateria para construir grooves coesos e firmes.',
      'Uso de tônica, quinta, oitava, terças e notas de passagem para conduzir acordes.',
      'Noções práticas de leitura de cifras, rítmica e introdução ao slap.',
    ],
    musicalTopics: [
      {
        title: 'Pulsação, ghost notes e articulação',
        detail: 'Controle de duração das notas (curtas ou sustentadas) para mudar completamente o balanço de uma linha de baixo.',
      },
      {
        title: 'Construção de linhas e walking bass',
        detail: 'Como conectar um acorde ao outro usando arpejos, aproximações cromáticas e notas da escala.',
      },
      {
        title: 'Estilos aplicados ao contrabaixo',
        detail: 'Linguagem de Rock, Pop, Funk, Soul, Samba, Bossa Nova, Reggae e música congregacional.',
      },
      {
        title: 'Interação rítmica em conjunto',
        detail: 'Prática com bases de bateria e gravações reais para desenvolver segurança ao tocar com outros músicos.',
      },
    ],
    appliedTheory:
      'Para o baixista, conhecer tríades, tétrades, escalas e inversões de acordes é essencial: cada nota escolhida no grave altera a sensação harmônica de toda a banda. Aplicamos esses conceitos diretamente na construção de levadas.',
    motorCoordination:
      'O contrabaixo exige firmeza e relaxamento simultâneos: abertura confortável dos dedos da mão esquerda nas primeiras casas e alternância constante dos dedos da mão direita cruzando entre as quatro cordas.',
    repertoireExamples:
      'Linhas icônicas e modernas de Pop, Rock, Soul/Funk, MPB, Samba-rock, Reggae e Worship, selecionadas de acordo com o objetivo e o gosto do aluno.',
    whatsappMessage:
      'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de Contrabaixo.',
  },
];

export function getInstrumentByPath(pathname: string): InstrumentData | undefined {
  const clean = pathname.replace(/\/+$/, '');
  return INSTRUMENTS.find((item) => item.path === clean);
}
