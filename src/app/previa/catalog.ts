import { BookOpen, Gamepad2, HandHeart, ListChecks, MessagesSquare, Shapes, type LucideIcon } from 'lucide-react';

export type Copy = [string, string];
export type Project = {
  id: string;
  name: string;
  year: number;
  groups: ReadonlyArray<'iOS' | 'iPadOS' | 'React Native'>;
  tech: string;
  techEn?: string;
  url?: string;
  color: string;
  symbol: LucideIcon;
  icon?: string;
  screens?: string[];
  wide?: boolean;
  summary: Copy;
  contribution: Copy;
  team?: string;
};

const github = (path: string) => 'https://github.com/' + (path.includes('/') ? path : 'Micael-Martins/' + path);
const gallery = (prefix: string, count: number) => Array.from({length: count}, (_, i) => prefix + (i+1) + '.jpg');

function defineProjects<const Id extends string>(items: (Project & { id: Id })[]) {
  return items;
}

const entries = defineProjects([
  {
    id: 'flipp', name: 'Flipp!', year: 2025, groups: ['iOS'], tech: 'iPhone · iOS',
    url: 'https://apps.apple.com/br/app/flipp/id6746952518', color: '#ffdc84', symbol: BookOpen,
    icon: 'flipp0.jpg', screens: gallery('flipp', 5),
    summary: ['Um app para criar o hábito de ler. Organize livros em coleções e escolha entre ler livremente ou marcar o tempo da sessão.', 'A reading habit app. Group your books into collections and choose between a timed session and reading at your own pace.'],
    contribution: ['Desenvolvi o app na Apple Developer Academy da UCB, com orientação de Julio Santos. As sessões funcionam offline e terminam com uma resposta sonora e visual.', 'I developed the app at Apple Developer Academy UCB with guidance from Julio Santos. Reading sessions work offline and end with sound and animation.'],
  },
  {
    id: 'yadda', name: 'YADDA', year: 2026, groups: ['iPadOS'], tech: 'iPadOS · CAA', techEn: 'iPadOS · AAC',
    url: 'https://apps.apple.com/br/app/yadda-caa-inteligente/id6828025204', color: '#ffa47a', symbol: MessagesSquare,
    icon: 'yadda0.jpg', screens: gallery('yadda', 8), wide: true,
    summary: ['Uma prancha de comunicação para iPad. Com poucos toques em cartões, a pessoa forma uma frase e pode ouvi-la em voz alta.', 'A communication board for iPad. Tap a few tiles to build a complete sentence and hear it spoken aloud.'],
    contribution: ['Participei do desenvolvimento na Apple Developer Academy da UCB. No Modo Escuta, o app usa o contexto da conversa para sugerir palavras de resposta.', 'I helped develop YADDA at Apple Developer Academy UCB. In Listening Mode, the app uses the conversation to suggest words for a reply.'],
    team: 'Dara Cirielli, Linda Marie, Manoel Pedro, Marcos Albuquerque',
  },
  {
    id: 'choice', name: 'Choice Chamber', year: 2026, groups: ['iOS', 'iPadOS'], tech: 'SwiftUI · Swift Playgrounds',
    url: github('Choice-Chamber-SSC2026'), color: '#a8dcff', symbol: Shapes, icon: 'choice.png',
    summary: ['Uma narrativa interativa sobre o peso das decisões. Arrastar formas geométricas muda o rumo da experiência.', 'An interactive story about the weight of decisions. Dragging geometric shapes changes how the experience unfolds.'],
    contribution: ['Criei a narrativa para o Swift Student Challenge 2026. Separei a lógica de escolhas, o som e a navegação entre cenas.', 'I built this story for the 2026 Swift Student Challenge, separating the choice logic, sound and scene navigation.'],
  },
  {
    id: 'gamestack', name: 'Game Stack', year: 2026, groups: ['React Native'], tech: 'React Native · Expo',
    url: github('GameStack'), color: '#d5c3ff', symbol: Gamepad2, screens: [2,4,0,1,3].map(n => 'GameStack'+n+'.png'),
    summary: ['Uma biblioteca de jogos para organizar a fila, registrar horas e descobrir novos títulos.', 'A game library to manage your backlog, log playtime and discover new titles.'],
    contribution: ['Implementei o registro de horas, a persistência das preferências e parte da integração com a API RAWG.', 'I implemented time tracking, saved preferences and part of the RAWG API integration.'],
    team: 'Agatha Karenne, BrunnoCC, Débora Cristina',
  },
  {
    id: 'amparo', name: 'Amparo', year: 2026, groups: ['iOS'], tech: 'SwiftUI · MVVM',
    color: '#afe2d4', symbol: HandHeart,
    summary: ['Familiares e cuidadores acompanham a rotina de uma pessoa idosa, organizam tarefas e compartilham observações sobre os cuidados do dia.', 'Family members and caregivers coordinate daily care for an older adult, organize tasks and share notes.'],
    contribution: ['Implementei as telas, os componentes e a navegação em SwiftUI. Trabalhei nos estados de interação e nas animações e colaborei com o design das telas no Figma.', 'I built the screens, components and navigation in SwiftUI. I worked on interaction states and animations and helped design the screens in Figma.'],
  },
  {
    id: 'taskflow', name: 'TaskFlow', year: 2026, groups: ['React Native'], tech: 'React Native · TypeScript',
    url: github('MuriloRibeiro01/TaskFlow'), color: '#ffc9aa', symbol: ListChecks, screens: ['TaskFlow3.png','TaskFlow4.png','TaskFlow5.png'],
    summary: ['Tarefas organizadas por prioridade, com sessões de foco pelo método Pomodoro.', 'Tasks organized by priority, with focused Pomodoro sessions.'],
    contribution: ['Trabalhei nas telas de login, criação de tarefa e Pomodoro, além dos filtros e do progresso na tela inicial.', 'I worked on login, task creation, the Pomodoro timer, and home screen filters and progress.'],
    team: 'Ph-Alves, MuriloRibeiro01, PedroRodriguesTeixeira',
  },
]);

export type ProjectId = typeof entries[number]['id'];
export const projects: Project[] = entries;

export function projectById(id: ProjectId) {
  const project = entries.find(p => p.id === id);
  if (!project) throw new Error('Projeto ausente: ' + id);
  return project;
}

function withIcon(id: ProjectId) {
  const project = projectById(id);
  if (!project.icon) throw new Error('Destaque sem ícone: ' + id);
  return { ...project, icon: project.icon };
}

export const heroProjects = [withIcon('flipp'), withIcon('yadda'), withIcon('choice')];
export const featuredProjects = [withIcon('flipp'), withIcon('yadda')];

export const events = [
  {
    "date": "2026",
    "title": [
      "Formação em Engenharia de Software · UCB",
      "Software Engineering education · UCB"
    ],
    "description": [
      "Estou concluindo minha formação em Engenharia de Software pela Universidade Católica de Brasília. Essa base orienta meu trabalho na criação de aplicativos, conectando decisões técnicas, qualidade de software e cuidado com a experiência de uso.",
      "I am completing my Software Engineering degree at Universidade Católica de Brasília. This foundation guides my app development work, connecting technical decisions, software quality and care for the user experience."
    ],
    "projectIds": []
  },
  {
    "date": "2025–2026",
    "title": [
      "Apple Developer Academy · UCB",
      "Apple Developer Academy · UCB"
    ],
    "description": [
      "Na Academy, aprendi a aprender: buscar conhecimento, experimentar e continuar evoluindo diante de novos desafios. Desenvolvendo aplicativos em equipe, ampliei minha capacidade de colaborar, resolver problemas e lidar com momentos de pressão.",
      "At the Academy, I learned how to learn: seek knowledge, experiment and keep growing through new challenges. Building apps with a team strengthened my ability to collaborate, solve problems and handle pressure."
    ],
    "projectIds": [
      "flipp",
      "choice",
      "yadda",
      "gamestack",
      "amparo",
      "taskflow"
    ]
  },
  {
    "date": "2025",
    "title": [
      "Embaixador · Apple Developer Academy",
      "Ambassador · Apple Developer Academy"
    ],
    "description": [
      "Fui eleito embaixador da turma, representando os participantes e facilitando a comunicação com os facilitadores. Essa experiência abriu espaço para mobilizar colegas em torno de novas ideias e iniciativas.",
      "I was elected cohort ambassador, representing participants and facilitating communication with the facilitators. This experience gave me the opportunity to bring colleagues together around new ideas and initiatives."
    ],
    "projectIds": []
  },
  {
    "date": "—",
    "title": [
      "Tech Day · Idealizador",
      "Tech Day · Founder"
    ],
    "description": [
      "Criei o Tech Day para ajudar estudantes a conhecer possibilidades na tecnologia e enxergar caminhos para o próprio futuro. Como embaixador da Apple Developer Academy, convidei colegas a somar conhecimentos e experiências à iniciativa independente, que alcançou mais de 600 alunos de cinco escolas particulares.",
      "I created Tech Day to help students explore opportunities in technology and see possible paths for their future. As an Apple Developer Academy ambassador, I invited colleagues to contribute their knowledge and experience to this independent initiative, which reached over 600 students at five private schools."
    ],
    "projectIds": []
  },
  {
    "date": "2024",
    "title": [
      "Descoberta do desenvolvimento iOS",
      "Discovering iOS development"
    ],
    "description": [
      "A possibilidade de participar da Apple Developer Academy despertou minha curiosidade pelo desenvolvimento iOS. Comecei a estudar antes de entrar para conhecer a área e descobrir se aquele caminho fazia sentido para mim. Nesse contato, encontrei no mobile uma área que queria seguir.",
      "The possibility of joining Apple Developer Academy sparked my curiosity about iOS development. I began studying before joining to explore the field and find out whether it was right for me. Through that experience, I discovered that mobile development was a path I wanted to pursue."
    ],
    "projectIds": []
  },
  {
    "date": "2023",
    "title": [
      "Freelancer em desenvolvimento front-end",
      "Freelance front-end development"
    ],
    "description": [
      "No primeiro ano da faculdade, levei o que aprendia em front-end para meus primeiros sites como freelancer. Foi meu primeiro contato com o mercado e com a possibilidade de usar tecnologia para ajudar pessoas a apresentar suas marcas, seus produtos e dar forma às suas ideias.",
      "In my first year at university, I applied what I was learning in front-end development to my first freelance websites. It was my first experience of the market and of using technology to help people present their brands and products and bring their ideas to life."
    ],
    "projectIds": []
  }
] satisfies Array<{date:string; title:Copy; description:Copy; projectIds:ProjectId[]}>;

