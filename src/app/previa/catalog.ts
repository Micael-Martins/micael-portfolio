import { BookOpen, Gamepad2, HandHeart, ListChecks, Music2, MessagesSquare, Shapes, type LucideIcon } from 'lucide-react';

export type Copy = [string, string];
export type Project = {
  id: string;
  name: string;
  year: number;
  groups: ReadonlyArray<'iOS' | 'iPadOS' | 'macOS' | 'React Native'>;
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
    id: 'moody', name: 'Moody', year: 2026, groups: ['macOS'], tech: 'macOS · SwiftUI · SwiftData',
    url: github('Ph-Alves/Challenge15'), color: '#1c1c1e', symbol: ListChecks,
    icon: 'moody/icon.webp', screens: ['moody/pt-1.webp','moody/pt-3.webp','moody/pt-4.webp'], wide: true,
    summary: ['Ambientes personalizados para cada momento no Mac, com modos de uso, atalhos e acompanhamento do tempo.', 'Personalized environments for every moment on the Mac, with usage modes, shortcuts and time tracking.'],
    contribution: ['Fui o principal desenvolvedor de front-end e desenvolvi a feature de cálculo de tempo, do modelo de dados aos gráficos diários e semanais.', 'I was the main front-end developer and built the time calculation feature, from the data model to daily and weekly charts.'],
    team: 'Débora Cristina, Júlia Clovandi, Paulo Henrique, Paulo Marinho',
  },
  {
    id: 'flipp', name: 'Flipp!', year: 2025, groups: ['iOS'], tech: 'iPhone · iOS',
    url: 'https://apps.apple.com/br/app/flipp/id6746952518', color: '#ffdc84', symbol: BookOpen,
    icon: 'flipp0.jpg', screens: gallery('flipp', 5),
    summary: ['Um app para criar o hábito de ler. Organize livros em coleções e escolha entre ler livremente ou marcar o tempo da sessão.', 'A reading habit app. Group your books into collections and choose between a timed session and reading at your own pace.'],
    contribution: ['Criei, desenhei e desenvolvi o Flipp!, da interface em SwiftUI à persistência com SwiftData e publicação na App Store. Após o lançamento, ampliei a personalização dos livros e refinei a experiência de leitura.', 'I created, designed and developed Flipp!, from the SwiftUI interface and SwiftData persistence to its App Store release. After launch, I expanded book customization and refined the reading experience.'],
  },
  {
    id: 'yadda', name: 'YADDA', year: 2026, groups: ['iPadOS'], tech: 'iPadOS · CAA', techEn: 'iPadOS · AAC',
    url: 'https://apps.apple.com/br/app/yadda-caa-inteligente/id6828025204', color: '#ffa47a', symbol: MessagesSquare,
    icon: 'iphone/yadda/icone.png', screens: gallery('yadda', 8), wide: true,
    summary: ['Uma prancha de comunicação para iPad. Com poucos toques em cartões, a pessoa forma uma frase e pode ouvi-la em voz alta.', 'A communication board for iPad. Tap a few tiles to build a complete sentence and hear it spoken aloud.'],
    contribution: ['Fui um dos principais responsáveis pelo front-end do YADDA, incluindo a interface do Modo Escuta. Também trabalhei no desempenho da prancha e da inteligência local: nos meus testes, o tempo de resposta caiu de cerca de 15–16 segundos para uma média de 1,5 segundo.', 'I was one of the main contributors to YADDA’s front end, including the Listening Mode interface. I also worked on board performance and on-device intelligence: in my tests, response time dropped from roughly 15–16 seconds to an average of 1.5 seconds.'],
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
    contribution: ['Implementei o registro de horas, a persistência das preferências e parte da integração com a API RAWG. No fluxo de horas, escrevi testes automatizados com Node.js para conversão em minutos, rejeição de entradas inválidas e soma das sessões ao total registrado.', 'I implemented time tracking, saved preferences and part of the RAWG API integration. For time logging, I wrote automated Node.js tests for conversion to minutes, rejection of invalid inputs and adding sessions to the recorded total.'],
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
    "date": "2027",
    "title": [
      "Graduação em Engenharia de Software",
      "Software Engineering degree"
    ],
    "description": [
      "Concluí minha graduação em Engenharia de Software pela Universidade Católica de Brasília, consolidando uma base que conecta decisões técnicas, qualidade de software e cuidado com a experiência de uso. Essa formação fortaleceu minha maneira de pensar e desenvolver aplicativos.",
      "I completed my Software Engineering degree at Universidade Católica de Brasília, building a foundation that connects technical decisions, software quality and care for the user experience. This education strengthened the way I think about and develop apps."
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
      "Embaixador",
      "Ambassador"
    ],
    "description": [
      "Fui eleito embaixador da turma na Apple Developer Academy, representando os participantes e facilitando a comunicação com os facilitadores. Nessa posição, convidei colegas a participar do Tech Day, iniciativa independente que idealizei para apresentar áreas e carreiras em tecnologia a estudantes. Juntos, alcançamos mais de 600 alunos de cinco escolas particulares.",
      "I was elected cohort ambassador at Apple Developer Academy, representing participants and facilitating communication with the facilitators. In this role, I invited colleagues to join Tech Day, an independent initiative I created to introduce students to technology fields and careers. Together, we reached over 600 students at five private schools."
    ],
    "projectIds": []
  },
  {
    "date": "2023",
    "title": [
      "Freelancer · Front-end",
      "Freelancer · Front-end"
    ],
    "description": [
      "No primeiro ano da faculdade, levei o que aprendia em front-end para meus primeiros sites como freelancer. Foi meu primeiro contato com o mercado e com a possibilidade de usar tecnologia para ajudar pessoas a apresentar suas marcas, seus produtos e dar forma às suas ideias.",
      "In my first year at university, I applied what I was learning in front-end development to my first freelance websites. It was my first experience of the market and of using technology to help people present their brands and products and bring their ideas to life."
    ],
    "projectIds": []
  }
] satisfies Array<{date:string; title:Copy; description:Copy; projectIds:ProjectId[]}>;


// Projects share the launch sequence while keeping their own case identity.
export const phoneApps = [
  projectById('moody'),
  { ...projectById('flipp'), icon: 'iphone/flipp.webp' },
  projectById('yadda'),
  { id: 'orbeat', name: 'Orbeat', color: '#a0efd9', icon: 'iphone/orbeat.webp', symbol: Music2 },
  projectById('choice'), projectById('amparo'), projectById('gamestack'), projectById('taskflow'),
];
