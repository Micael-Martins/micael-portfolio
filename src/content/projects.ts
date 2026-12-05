export type Project = {
  slug: string;
  name: string;
  category: string;
  date: string;
  role: string;
  summary: string;
  story: string;
  visual: string;
  tint: string;
  status: 'placeholder';
};

export const projects: Project[] = [
  { slug: 'atlas', name: 'Atlas', category: 'Organização pessoal', date: 'Data a definir', role: 'Papel a definir', summary: 'Um espaço para acompanhar o que importa, do primeiro plano ao próximo passo.', story: 'Este texto é um exemplo da futura narrativa do projeto: o problema, as decisões de interface e o que foi aprendido.', visual: 'Prévia do aplicativo a inserir', tint: 'mint', status: 'placeholder' },
  { slug: 'lume', name: 'Lume', category: 'Bem-estar', date: 'Data a definir', role: 'Papel a definir', summary: 'Uma experiência mobile pensada para tornar pequenos hábitos mais fáceis de acompanhar.', story: 'Aqui entrarão a história de criação, as telas do produto e sua participação no desenvolvimento.', visual: 'Prévia do aplicativo a inserir', tint: 'peach', status: 'placeholder' },
  { slug: 'nexo', name: 'Nexo', category: 'Conexões', date: 'Data a definir', role: 'Papel a definir', summary: 'Um conceito de aplicativo para aproximar informações e pessoas com clareza.', story: 'Este case provisório reserva espaço para contexto, processo, colaboradores e resultados reais.', visual: 'Prévia do aplicativo a inserir', tint: 'blue', status: 'placeholder' },
];

export function getProject(slug: string) { return projects.find((project) => project.slug === slug); }
