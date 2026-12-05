# Esqueleto inicial do portfólio

**Status:** direção revisada após avaliação do protótipo, com composição visual em estudo.
**Registrado em:** 4 de dezembro de 2026.

**Revisado em:** 5 de dezembro de 2026. O protótipo recebeu avaliação aproximada de 2/10 e está distante da intenção visual do usuário. Consultar [melhorias do protótipo](melhorias-do-prototipo.md) para as correções e o [estudo do YADDA](inspirações/yadda-site-estudo.md) para possibilidades técnicas.

Este documento descreve a organização inicial da página de portfólio, seus conteúdos e os comportamentos discutidos. Deve servir de referência para a construção futura, junto à [direção criativa inicial](direcao-criativa-inicial.md) e às [referências visuais](referencias-visuais.md).

Não é um layout aprovado, uma especificação técnica fechada ou uma autorização para iniciar implementação. A proposta pode mudar bastante conforme os estudos e testes.

**Manutenção:** este documento deve ser atualizado sempre que o usuário alterar o esqueleto da página, a ordem das seções, seus conteúdos ou os fluxos de navegação. Decisões novas devem substituir as anteriores no trecho correspondente; dúvidas devem continuar identificadas como questões em aberto. Não tratar este esqueleto como imutável.

## 1. Fluxo geral

Para a v1, usar o [portfólio de Rishi Thakor](inspirações/README.md#referência-principal-para-a-v1) como referência principal de hierarquia entre apresentação profissional, projetos, trajetória e contato. A carta e as portas ficam fora da adaptação.

1. Abertura animada com a assinatura MI.
2. Revelação da hero com apresentação pessoal, ocupando a primeira tela inteira.
3. Sobre mim logo abaixo da hero, com a revelação de texto da referência Jack.
4. Tecnologias e transição do celular até a vitrine. A posição exata da faixa de tecnologias em relação ao Sobre mim precisa ser confirmada após a mudança da ordem.
5. Vitrine dos apps e abertura do projeto dentro do iPhone, seguida de expansão para a janela inteira.
6. Mapa da trajetória com linha vertical conectada e pontos por etapa, do mais recente ao mais antigo.
7. Chamada para ação e retorno aos projetos.
8. Rodapé com contatos e links complementares.

A exploração de um aplicativo nasce na vitrine e se expande para a janela inteira. O retorno e a adaptação desse percurso no mobile ainda serão definidos.

## 2. Abertura animada

### Ideia

O site começa com uma tela visualmente limpa, exibindo apenas uma animação suave da assinatura **MI**. A proposta é explorar uma transformação tipográfica entre a assinatura e o nome **Micael Martins**, seguida de uma condensação na marca e de uma expansão que revela a hero.

O usuário imaginou uma relação entre as letras do nome e da assinatura, incluindo o I e o M. O desenho e a sequência exata dessa transformação ainda não estão resolvidos; não presumir uma solução tipográfica final.

### Referências e questões abertas

- A referência de comportamento é o **Expanding Hero Reveal**, registrado em referências visuais.
- A animação deve ser suave e coerente com a identidade refinada e contemporânea.
- A decisão anterior é exibir a abertura na primeira visita da sessão, com acesso direto nas demais navegações e alternativa de movimento reduzido.
- Duração e refinamento da sequência ainda serão estudados. Coordenar a revelação com a disponibilidade do conteúdo, preservando acesso rápido.

## 3. Hero: apresentação pessoal

### Objetivo

Apresentar quem está por trás do portfólio e estabelecer a atuação em desenvolvimento mobile, com presença pessoal e qualidade visual.

### Conteúdo previsto

- Uma saudação, como **“Olá, eu me chamo Micael”**; texto provisório.
- Identificação como **desenvolvedor mobile**.
- Fotografia pessoal com produção e tratamento visual cuidadosos, ainda a fornecer/produzir.
- A marca pode participar da abertura e da ligação com o dispositivo. A área de fotografia deverá conter apenas a foto, retirando a repetição do monograma presente no protótipo.

A hero deverá ocupar a primeira tela inteira. A composição e a quantidade de texto ainda serão estudadas. A seção Sobre mim ficará imediatamente abaixo da hero, conforme correção solicitada pelo usuário em 5 de dezembro de 2026.

### Sobre mim e tecnologias

Para o Sobre mim, estudar a revelação progressiva de opacidade por caractere durante a rolagem, escolhida a partir do prompt Jack. Para tecnologias, preservar a intenção de ícones monocromáticos e informações sobre experiência, capacidade e projetos. O usuário rejeitou a forma atual da faixa e relatou que apenas parte dos itens respondia. Redesenhar a interação para todos os itens visíveis, incluindo toque e teclado. A posição final das tecnologias deverá considerar a nova prioridade do Sobre mim logo após a hero.

## 4. Transição da apresentação para os projetos

O elemento de celular surge da apresentação e mantém a ligação com a assinatura MI, em que o I pode sugerir um dispositivo visto de lado. A intenção é que esse elemento acompanhe a progressão da página e se transforme no dispositivo usado para explorar os projetos.

Ao ficar centralizado na tela, o iPhone revela os projetos como ícones de aplicativos. Em 5 de dezembro de 2026, o usuário escolheu como referência uma animação demonstrada com um iPad, a ser adaptada para iPhone. O [código e o prompt de ContainerScroll](inspirações/container-scroll-animation.md) estão preservados para essa adaptação.

**Em aberto para testes:** o percurso, os momentos de expansão, a relação com a rolagem e se o dispositivo fica preso visualmente em algum trecho ou permanece apenas na seção de projetos. Não assumir uma implementação fixa, sticky ou outra técnica antes de avaliar o comportamento.

O [YADDA](inspirações/yadda-site-estudo.md) acrescenta uma referência de aparelho único em 3D atravessando seções. Seu giro completo e seus materiais são possibilidades de estudo. O usuário ainda precisa escolher como esses aspectos se aplicam ao iPhone.

## 5. Vitrine dos aplicativos

### Objetivo

Permitir que o visitante conheça os projetos mobile por meio de uma apresentação que dialogue com a experiência de usar um celular.

### Comportamento imaginado

- A tela do dispositivo apresenta os projetos como ícones de aplicativos.
- Ao selecionar um ícone, uma animação de abertura de app acontece dentro do iPhone. Em seguida, a apresentação se expande para ocupar a janela inteira do site e exibir o projeto. Preservar a continuidade visual dessa sequência.
- A experiência oferece uma representação do aplicativo, com interações ou telas a definir.

A profundidade funcional das demonstrações ainda não foi escolhida. Não presumir execução dos apps nativos, reprodução completa das funcionalidades ou uma simulação específica.

A vitrine mobile da primeira implementação foi rejeitada. Retomar em prévia específica a ideia de uma home de aplicativos integrada ao website e sua relação com o iPhone e a expansão do projeto.

## 6. Conteúdo de cada projeto

Ao explorar cada aplicativo, o visitante deve encontrar uma apresentação pessoal e contextualizada do trabalho:

- Como o aplicativo funciona.
- O que ele representa.
- A história por trás de sua criação.

A apresentação do projeto ocupa a janela inteira depois da abertura de app dentro do iPhone e da expansão. Essa decisão, confirmada em 5 de dezembro de 2026, substitui o fade simples da primeira implementação. Deve ser possível retomar a exploração dos demais projetos; o controle e o comportamento de retorno ainda precisam ser definidos.

## 7. Linha do tempo da trajetória

Após a apresentação dos projetos, incluir um mapa conectado da trajetória, com linha vertical e pontos representando cada etapa. Ordenar do mais recente no topo ao mais antigo embaixo. Usar datas e marcos provisórios enquanto os dados reais não forem fornecidos.

Na conversa, essa seção foi chamada inicialmente de “roadmap”. Como o conteúdo descrito é retrospectivo, este documento usa **linha do tempo da trajetória**. O título visível e os acontecimentos que serão apresentados continuam em aberto.

## 8. Chamada para ação

### Conteúdo previsto

- Um convite como **“Vamos construir um projeto juntos”**; texto provisório.
- Uma ação para contato por e-mail.
- Uma ação **“Veja meu trabalho”**; rótulo provisório.

### Destino definido

**“Veja meu trabalho” retorna à seção do celular com os projetos, na mesma página.** Não criar uma página geral separada como destino desse botão sem uma nova decisão do usuário.

O endereço de e-mail, o texto final e o comportamento de navegação de retorno ainda deverão ser especificados.

## 9. Rodapé e perfis profissionais

O rodapé ocupa a parte final da página e apresenta informações de contato e links complementares.

O usuário considerou aceitável a composição de contato da primeira implementação. Ela serve de base para futuras revisões.

Os links de **LinkedIn e GitHub** devem receber atenção na composição. O usuário selecionou como referência o **Social Highlight Cards do Microkit**, pela forma de apresentar esses perfis. O interesse no componente não significa adotar neon ou luzes como linguagem do site.

A localização dos cartões ainda não foi escolhida. Podem ser avaliados em conjunto com contato, chamada para ação ou rodapé, sem fixar antecipadamente uma dessas opções.

## 10. Critérios transversais

- Preservar a direção de marca profissional, jovem, precisa e refinada já discutida.
- Tratar o dispositivo como ligação entre identidade e apresentação do trabalho.
- Planejar uma experiência responsiva e confortável ao toque; a composição do dispositivo em telas pequenas ainda requer estudo.
- Explorar animações fluidas com a base Next.js, React, TypeScript, Tailwind, GSAP e Motion já escolhida. Considerar Lenis e Three.js conforme a necessidade demonstrada pelas prévias.
- Considerar leitura, navegação, desempenho e alternativa com movimento reduzido nos futuros testes.
- Não definir cores, fontes, materiais finais ou componentes apenas a partir deste esqueleto; esses itens dependem do trabalho de UI e da direção criativa.

## 11. Pendências para futuras revisões

- Desenho da assinatura MI e sequência tipográfica da abertura.
- Relação entre animação inicial e carregamento, incluindo visitas seguintes.
- Composição da hero, fotografia e textos finais.
- Percurso e comportamento do celular durante a rolagem.
- Formato de interação e conteúdo de cada aplicativo.
- Forma de voltar à seleção de aplicativos.
- Marcos e datas da linha do tempo.
- Posicionamento dos cartões de LinkedIn e GitHub.
- Composição e comportamento específicos para celular.
- Redesenho da faixa de tecnologias e confirmação de sua posição em relação ao Sobre mim.
- Forma da tab bar e obtenção do código base de RandomLetterSwap para o efeito escolhido.

Nenhuma dessas pendências impede que o esqueleto seja usado como referência inicial; elas devem permanecer explícitas até serem resolvidas ou substituídas por novas decisões.
