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
    contribution: ['Desenvolvi o app na Apple Developer Academy da UCB, com orientação de Julio Santos. As sessões funcionam offline e terminam com uma resposta sonora e visual.', 'I developed the app at Apple Developer Academy UCB with guidance from Julio Santos. Reading sessions work offline and end with sound and animation.'],
  },
  {
    id: 'yadda', name: 'YADDA', year: 2026, groups: ['iPadOS'], tech: 'iPadOS · CAA', techEn: 'iPadOS · AAC',
    url: 'https://apps.apple.com/br/app/yadda-caa-inteligente/id6828025204', color: '#ffa47a', symbol: MessagesSquare,
    icon: 'iphone/yadda/icone.png', screens: gallery('yadda', 8), wide: true,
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
  {date:'2026',title:['Projetos em equipe','Team projects'],description:['Trabalhei em equipe no desenvolvimento de interfaces e na lógica de apps.','I worked with teammates on interfaces and application logic across multiple apps.'],projectIds:['yadda','choice','gamestack','amparo','taskflow']},
  {date:'02.2025–2026',title:['Apple Developer Academy · UCB','Apple Developer Academy · UCB'],description:['Formação prática em criação de produtos, desenvolvimento Apple e trabalho em equipe. Em 2025, publiquei o Flipp! para iPhone.','Practical training in product creation, Apple development and teamwork. In 2025, I released Flipp! for iPhone.'],projectIds:['flipp']},
  {date:'03.2025–03.2026',title:['Embaixador · Apple Developer Academy','Ambassador · Apple Developer Academy'],description:['Representei a turma, facilitei a comunicação entre participantes e facilitadores e organizei iniciativas como o Tech Day.','I represented the cohort, helped communication between participants and facilitators and organized initiatives such as Tech Day.'],projectIds:[]},
  {date:'2024',title:['Primeiros passos no iOS','First steps in iOS'],description:['Comecei a estudar desenvolvimento iOS em meados de 2024.','I began studying iOS development in mid-2024.'],projectIds:[]},
  {date:'05–06.2023',title:['Desenvolvedor trainee · Advancyn','Trainee developer · Advancyn'],description:['Criação e customização de sites com WordPress, colaboração em equipe e prototipagem de interfaces no Figma.','Website creation and customization with WordPress, team collaboration and interface prototyping in Figma.'],projectIds:[]},
  {date:'01.2023',title:['Engenharia de Software · UCB','Software Engineering · UCB'],description:['Iniciei a graduação na Universidade Católica de Brasília. Hoje sou formado em Engenharia de Software.','I began my degree at Universidade Católica de Brasília. I am now a Software Engineering graduate.'],projectIds:[]},
] satisfies Array<{date:string; title:Copy; description:Copy; projectIds:ProjectId[]}>;


// Projects share the launch sequence while keeping their own case identity.
export const phoneApps = [
  projectById('moody'),
  { ...projectById('flipp'), icon: 'iphone/flipp.webp' },
  projectById('yadda'),
  { id: 'orbeat', name: 'Orbeat', color: '#a0efd9', icon: 'iphone/orbeat.webp', symbol: Music2 },
  projectById('choice'), projectById('amparo'), projectById('gamestack'), projectById('taskflow'),
];
