# Safe area mobile — 14/12/2026

Correção funcional em `fix/SafeArea`, baseada em `origin/develop` `9f32c3935394214bf2384efcd3c0a6f7cffbdcdc`. Preserva composição, materiais, áudio e motion da versão atual. Não executa a rodada de redesign planejada em `plano-motion-proxima-rodada.md`.

## Comparação com a base

A develop já declara `viewport-fit=cover`, fundo do documento e insets em parte de `/previa`. A referência desta correção é a própria composição atual. No teste antes da intervenção, em 844 × 390, a hero mede pelo menos 535 px: profissão e botão de projetos terminam em y=498, fora da primeira tela. As laterais desses controles ficam em x=34,6 e x=809,4, invadindo a faixa segura simulada de 59 px de cada lado. O título também atravessa essa faixa. Os links de seção usam margem de rolagem zero sob a navegação fixa. A home e as páginas de case antigas não aplicam os insets.

## Alterações

- Insets compartilhados em `:root`, herdados pela home, cases e prévia, com fallback zero.
- Respiro lateral adicional entre recortes e controles da prévia, incluindo título, cards e galeria. O fundo continua até a borda.
- Cabeçalho e conteúdo final da home/cases protegidos no topo e no fundo.
- Hero sem mínimo de 535 px em telas baixas com toque. Mantém `svh` para estabilidade durante a expansão/retração das barras do navegador; a galeria mantém `dvh` para acompanhar a janela disponível.
- Destinos das seções deixam espaço para a barra fixa e o inset superior.
- Aparência Liquid Glass existente preservada. O aspecto da barra nativa pertence ao Safari; não foram introduzidas alturas fixas para a barra de endereço nem detecção de modelo de iPhone.

A abordagem segue os [insets de ambiente do CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Environment_variables/Using). Há [particularidades do viewport no Safari do iOS 26](https://bugs.webkit.org/show_bug.cgi?id=301108), portanto a simulação abaixo não comprova o comportamento das barras nativas.

## Verificação técnica

Build de produção, lint e 12 testes existentes passaram. Conferência adicional no Chromium headless, build de produção, movimento reduzido, com variáveis CSS sobrescritas para simular insets (não é emulação do Liquid Glass):

| Janela | Topo / fundo / esquerda / direita | Resultado |
| --- | --- | --- |
| 390 × 844, toque | 59 / 34 / 0 / 0 px | Controles e título seguros; menu e âncora funcionais |
| 320 × 568, toque | 20 / 20 / 0 / 0 px | Mesmo resultado, sem overflow horizontal |
| 844 × 390, toque | 0 / 21 / 59 / 59 px | Hero e controles cabem na primeira tela, título entre os recortes |
| 1440 × 900, mouse | 0 / 0 / 0 / 0 px | Composição e navegação preservadas |

Nos quatro tamanhos também foram conferidos fechamento da galeria, link final do rodapé e navegação da home dentro dos limites simulados. Antes/depois em paisagem conferidos por captura. A falha inicial do build ocorreu por concorrência entre `next dev` e `next build` no mesmo `.next`; a execução sequencial passou.

## Aceite pendente no iPhone físico

Abrir `/previa?intro=1` no Safari: conferir som e pular abertura; abrir/fechar menu; navegar para Sobre e Contato; abrir/fechar um projeto; rolar até o fim. Repetir em retrato/paisagem com barras expandidas e recolhidas. Conferir também `/` e um case em `/projetos/atlas`. Validar que os controles permanecem acessíveis junto ao recorte e indicador de início e que o fundo não cria faixas inesperadas durante rolagem/rotação. O ambiente disponível não oferece iPhone físico; o aceite visual e o comportamento real do Liquid Glass continuam pendentes.

## Revisão após print do Safari no iOS 27

Micael confirmou iOS 27 e Safari, e mostrou uma faixa clara persistente na área da barra de status ao rolar até Sobre mim. A entrega anterior validou espaçamentos; não comprovou a continuidade visual sob as barras nativas. O fundo da barra inferior também foi reportado como inadequado. O print é evidência de falha da versão publicada, não aceite.

### Investigação e candidata

- `viewport-fit=cover` e o fundo escuro de `html`/`body` já estavam presentes; apenas repeti-los não explica nem corrige a retenção de uma cor clara.
- O primeiro diagnóstico de “auxiliar ausente” estava errado: `previa/page.tsx` já o renderizava. Ele não era filho direto do `body`; ficava dentro dos wrappers de transição. O teste de DOM falhou especificamente na condição de isolamento, não na existência de qualquer auxiliar.
- O cabeçalho transparente ocupava toda a largura desde y=0. A hipótese investigada é a retenção da cor inicial durante a amostragem dos elementos fixos/sticky junto à borda. O [WebKit descreve essa extensão de cor](https://bugs.webkit.org/show_bug.cgi?id=301756); o [estudo do algoritmo](https://github.com/andesco/safari-color-tinting/blob/main/webkit.md) detalha a amostragem e retenção. Esses registros explicam o mecanismo, mas não confirmam a causa completa no iPhone do usuário.
- O wrapper do cabeçalho começa em y=8 px, além do ponto de amostragem documentado. O padding superior diminui na mesma medida: marca, Menu, som, idioma e cápsula permanecem nas coordenadas anteriores, inclusive com insets.
- O auxiliar inferior foi movido para um único filho direto do `body`, depois da transição. Suas regras ficam restritas a páginas com `.ios` e ao suporte de CSS do WebKit móvel. Ele permanece transparente, sem eventos de ponteiro e fora do fluxo visual; não é uma barra pintada para simular o Safari. A receita é um [contorno documentado por Matt Fantinel](https://fantinel.dev/blog/safari-floating-url-bar-background), não uma API garantida.
- Não foi adicionada uma cor fixa clara/escura sobre as bordas nem alterada a composição ou o motion da página. Não há merge ou deploy autorizado para esta revisão.

### Evidência e limite de validação

- Teste de reprodução em navegador: falhava na ausência de um auxiliar diretamente no body; após a mudança, passa com um único auxiliar isolado, borda inferior em y=altura da viewport+2 px nas posições de rolagem 0/500/1500/5000, e wrapper do cabeçalho abaixo de y=4 px. As regras de suporte do Safari foram ativadas explicitamente no Chromium apenas para conferir geometria. Isso **não testa o algoritmo nativo de tint/transparência**.
- Build Next e `build:pages` passaram; lint e 12 testes existentes passaram. A conferência de áreas seguras nos quatro tamanhos da primeira rodada continuou passando na candidata antes da remoção da cópia redundante do auxiliar; a exportação final verifica que existe só uma cópia.
- Safari 27.0.1 do macOS foi aberto para comparar a página, mas não reproduz as barras do iPhone. O simulador iOS está indisponível porque a instalação do Xcode exige aceite da licença; nenhum aceite foi realizado.
- Prévia local do artefato exato do Pages servida em porta 3292, caminho `/micael-portfolio/`. Pedido a Micael para verificar na mesma rede Wi-Fi, no Safari do iOS 27, rolando por Sobre mim e Contato.

**Estado:** candidata técnica na `fix/SafeArea`. Continuidade/transparência real do topo e fundo no Safari do iOS 27 permanece pendente da conferência no aparelho. Não tratar os testes acima como correção visual confirmada. Se a faixa persistir, investigar os candidatos sticky da hero/cards e a retenção da cor após a abertura antes de adicionar novos contornos.

### Resultado nativo da primeira candidata e segunda hipótese

O segundo print enviado por Micael, da prévia na rede local, reprova `49ee3d1`: topo sólido escuro sobre os cards claros e faixa inferior escura. Mover o auxiliar e afastar o cabeçalho não restabeleceu a continuidade. O commit fica no histórico; não foi integrado nem publicado no Pages.

A investigação seguinte mediu abertura, hero e os dois cards em 852px para uma viewport de 852px. Esse formato coincide com o [relato de bloqueio de overdraw no iOS 27](https://www.skillsdirectory.com/skills/radiantnode-ios-safari-gotchas). É uma hipótese específica para esta página, ainda dependente do aparelho.

Segunda candidata, restrita às regras CSS do WebKit móvel:

- Retira o auxiliar inferior ineficaz.
- Ajusta a geometria das camadas da abertura, hero, cards e galeria para evitar o tamanho exato da viewport. Canvas e botão de pular mantêm a área disponível como referência.
- Os wrappers transparentes sticky ficam ocultos para a amostragem, com conteúdo visível e links/botões habilitados para toque. Não troca as cores nativas por cores calculadas em JavaScript.

Exportação `build:pages`, lint e 12 testes passaram. Na simulação das regras Safari em Chromium, 393×852 e 844×390 passaram na medição de geometria, pular abertura, toque em ícone da hero e card, abertura/fechamento da galeria e ausência de overflow horizontal. A flutuação dos ícones foi pausada apenas no teste para permitir a espera de estabilidade do clique automatizado; permanece ativa no site. Isso não valida as barras nativas.

Prévia da segunda candidata: porta 3292, `/micael-portfolio/?candidate=2&intro=1`. Solicitado teste em nova aba para separar o documento da candidata anterior. **Estado atual: aguardando resultado no Safari do iPhone, sem autorização para promover a develop/main.**

### Aceite no aparelho

Micael testou a segunda candidata no Safari do iOS 27 pela prévia local e respondeu: “Agora tá certinho em quase toda a página. Acho que está de bom tamanho”. Esse é o aceite visual desta rodada. Não significa confirmação de comportamento perfeito em todos os trechos, orientações, layouts de barra ou estados da galeria. Manter a versão aceita e não ampliar a correção. A revisão técnica observou limites a conferir futuramente em seleção de texto nos wrappers e na transição da galeria; não houve reprovação do usuário nesses estados. A integração em `feature/projetosApp` foi solicitada depois desse aceite. A publicação ainda depende de pedido específico.

## Integração em `feature/projetosApp`

Os insets básicos já estavam presentes nesta branch. O tratamento aprovado das bordas foi aplicado à composição atual, removendo o auxiliar ineficaz de `presentation.tsx`. A vitrine do celular permanece a versão padrão. O aceite anterior no Safari vale para a candidata testada em `fix/SafeArea`; a página integrada ainda precisa de conferência no iPhone.
