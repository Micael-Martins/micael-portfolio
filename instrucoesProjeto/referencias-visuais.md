# Referências visuais

Registro de referências para exploração futura. O interesse em um componente não aprova sua reprodução integral nem altera automaticamente a direção criativa inicial.

As referências escolhidas por Micael para abertura, rolagem e navegação estão na [pasta de inspirações](inspirações/README.md).

As escolhas atuais e a avaliação da primeira implementação estão consolidadas em [melhorias do protótipo](melhorias-do-prototipo.md).

## MotionSites — Jack, 3D Creator

- **Material preservado:** [prompt completo fornecido pelo usuário](inspirações/jack-3d-creator-prompt.md).
- **Preferências confirmadas:** animação do Sobre mim, especialmente a revelação de texto com a rolagem; composição e animações da seção de serviços; hero ocupando a primeira tela inteira.
- **Aplicação:** estudar escala tipográfica, respiro, divisórias, hierarquia e entradas graduais da seção de serviços como repertório para o portfólio. A inclusão de serviços como conteúdo permanece em aberto.
- **Ainda em estudo:** paleta, fontes, imagens decorativas, magnetismo e cards de projetos do exemplo. O usuário trouxe o prompt para comunicar gosto e melhorar a interpretação visual.

## YADDA — movimento contínuo do aparelho

- **Repositório:** https://github.com/manoeltelesps/yadda-site.
- **Investigação preservada:** [histórico, rastros e engenharia reversa](inspirações/yadda-site-estudo.md), consultados em 5 de dezembro de 2026.
- **Interesse confirmado:** animações e dinâmica do iPad que lembram a intenção de movimento para o iPhone do portfólio.
- **Aprendizado:** modelo único em Three.js, percurso por âncoras HTML, giro e troca de conteúdo, amortecimento, entradas com Motion e renderização sob demanda.
- **Aplicação a avaliar:** continuidade espacial do aparelho e adaptação de qualidade. Giro de 360°, materiais e navbar em cápsula continuam como características observadas da referência.

## 21st.dev — Random Letter Swap Nav

- **Registrado em:** 5 de dezembro de 2026.
- **Origem:** prompt e trecho TSX fornecidos pelo usuário nesta conversa, componente `m-random-letter-swap-1` de `cnippet-dev` no 21st.dev.
- **Interesse confirmado:** o usuário quer este componente como referência para a navegação do portfólio. Estamos reunindo referências de estilização antes de uma nova rodada de implementação.
- **Composição fornecida:** navegação horizontal com espaçamento `gap-8`, texto pequeno de peso médio e mudança da cor discreta para a cor principal no hover. Os rótulos de exemplo são Home, Work, About, Blog e Contact. Rótulos e destinos deverão corresponder às seções do portfólio.
- **Efeito indicado pelo nome e pela API:** troca aleatória de letras. A aparência e o gatilho exatos dependem da implementação do componente base, ainda ausente do trecho fornecido.
- **Parâmetros a preservar no estudo:** `staggerDuration={0.025}` e `transition={{ duration: 0.6, type: "spring" }}`.
- **Código disponível:** wrapper `RandomLetterSwapNav` e demonstração. O wrapper importa `RandomLetterSwap` de `@/components/ui/random-letter-swap`, mas o código desse componente base não foi incluído. Obter esse arquivo antes de implementar o efeito para preservar o comportamento escolhido.
- **Material preservado:** [prompt e wrapper recebidos](inspirações/random-letter-swap-nav.md).
- **Integração futura:** o alias atual do projeto permite usar `src/components/ui`. Adaptar os tokens `text-muted-foreground` e `text-foreground` ao design system. Garantir links semânticos com destinos reais, foco por teclado e alternativa de movimento reduzido. O espaçamento e a altura do contêiner da demonstração precisam se adequar à navegação do site.
- **Estado:** referência registrada; integração pendente da próxima etapa de implementação e do código base.

## Animação de dispositivo — vitrine e abertura de projetos

- **Registrado em:** 5 de dezembro de 2026.
- **Escolha confirmada:** o usuário selecionou uma animação cuja demonstração usa um iPad como referência para o celular do portfólio. A adaptação deverá usar um iPhone, preservando o movimento escolhido.
- **Sequência desejada:** o dispositivo se posiciona no centro da tela; nesse momento, os projetos aparecem dentro dele como aplicativos. Ao selecionar um projeto, acontece uma animação de abertura de app dentro do iPhone. Em seguida, essa apresentação se expande até ocupar a janela inteira do site e exibe o projeto.
- **Continuidade:** a abertura deve ser percebida como uma sequência entre ícone, app no aparelho e apresentação em tela inteira. Essa decisão substitui o fade simples anteriormente usado na passagem da vitrine para o projeto.
- **Material preservado:** [prompt e código de ContainerScroll](inspirações/container-scroll-animation.md), incluindo a demonstração HeroScrollDemo, recebidos em 5 de dezembro de 2026. O componente usa perspectiva, rotateX e escala ligados à rolagem.
- **Pendências:** estudar a troca de proporções e moldura de iPad para iPhone e desenvolver a abertura do app seguida de expansão. Duração, curva, retorno à vitrine e adaptação dessa expansão no mobile serão discutidos posteriormente.
- **Estado:** intenção registrada para futura implementação.

## Microkit — Social Highlight Cards


- **Link:** https://microkit.co/components/social-highlight-cards
- **Registrado em:** 4 de dezembro de 2026.
- **Interesse confirmado:** forma de apresentar os links de LinkedIn e GitHub.
- **Possível aplicação:** apresentação dos perfis profissionais no portfólio; localização e composição ainda em aberto.
- **Direção de adaptação:** explorar a apresentação dos links respeitando a identidade profissional, refinada e contemporânea do projeto. O interesse nessa referência não implica adotar neon, luzes ou uma estética luminosa como premissa do site.
- **A investigar:** quais características visuais e de interação preservar, comportamento ao toque, responsividade, acessibilidade, disponibilidade do código e condições de reutilização.
- **Estado:** referência selecionada pelo usuário; componente ainda não inspecionado tecnicamente, instalado ou incorporado ao projeto.

A preferência foi registrada a partir do comentário do usuário. A aparência e o comportamento do componente deverão ser inspecionados antes de propor sua adaptação.

## Expanding Hero Reveal — revelação da abertura

- **Nome informado pelo usuário:** Expanding Hero Reveal.
- **Origem:** referência encontrada durante a pesquisa de portfólios; link ainda não informado.
- **Interesse confirmado:** um ícone aparece inicialmente e, após uma animação de expansão, revela a página e sua abertura.
- **Possível aplicação:** explorar a assinatura MI como elemento inicial de revelação da hero, preservando a continuidade com o I que depois se transforma no dispositivo de apresentação dos aplicativos.
- **Hipótese discutida:** um gesto curto e fluido de abertura, com acesso rápido ao conteúdo. Duração, desenho e mecanismo ainda não definidos.
- **A investigar:** referência original, comportamento no celular, alternativa com movimento reduzido e distinção entre revelação visual e carregamento real. Não foi decidido criar um preloader, impor uma espera artificial ou bloquear o conteúdo até o fim da animação.
- **Estado:** hipótese criativa registrada a pedido do usuário, a partir de sua descrição; sem inspeção da referência, protótipo ou implementação.
