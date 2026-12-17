# Prévia da navegação de projetos pelo iPhone

O primeiro marco de `feature/projetos-iphone` é a avaliação de uma sequência completa do Flipp! em `/previa?iphone=1#projetos`. O giro, o enquadramento, a home e a passagem do ícone para a janela aguardam aprovação visual de Micael. A expansão para os demais aplicativos e a integração completa com a abertura seguem depois desse retorno.

## Comparação anterior à implementação

Na prévia inspecionada em 15 de dezembro, o título Projetos e o link Ver acervo dividem uma linha. No desktop, o cartão amarelo do Flipp! ocupa quase toda a largura; no mobile, título e cartão também ocupam blocos sucessivos. O acesso parte de um botão ou pilha de capturas e chega a uma galeria. Falta um objeto em que se possa reconhecer, durante o percurso, tanto a origem do movimento quanto o destino do toque.

O aspecto selecionado de [ContainerScroll](../instrucoesProjeto/inspirações/container-scroll-animation.md) é a relação direta entre rolagem e enquadramento. Do [estudo YADDA](../instrucoesProjeto/inspirações/yadda-site-estudo.md) interessa acompanhar o mesmo aparelho enquanto muda de ângulo. Para esta prévia, o plano mais recente escolhe uma volta no eixo vertical: descer mostra primeiro o perfil e as costas, depois a frente; subir refaz o percurso inverso. O recuo ao fechar o Flipp! deve levar o olhar até seu ícone na grade.

## Materiais da prévia

A inspeção da geometria original em três ângulos mostrou o ressalto traseiro com três câmeras, as bordas do aparelho e a superfície OLED. A área do OLED mede aproximadamente 66,81 × 144,91 mm no modelo.

| Recurso fornecido | Cópia para o navegador | Tamanho |
| --- | --- | ---: |
| iPhone 17 Pro.glb | `device.glb` | 2.598.844 bytes |
| ios-26-stock-wallpaper--22883.png | `wallpaper.webp` | 99.964 bytes |
| Flipp/FlippIcon.png | `flipp.webp` | 2.710 bytes |
| Orbeat/testeOrbeat.png | `orbeat.webp` | 2.248 bytes |

Os quatro derivados ficam em `public/previa/iphone/`. O original do iPhone tem 25.657.660 bytes. Redimensionamos as sete texturas embutidas para até 512 px no lado maior e as recodificamos em JPEG. Os 76 acessores de geometria são idênticos byte a byte, incluindo os índices dos 51.235 triângulos. O tamanho do arquivo com texturas fica abaixo da meta inicial de 5 MB, antes da compressão HTTP.

O pacote do GLB informa o exportador Blender e não inclui autoria ou arquivo de licença. Micael informou ter conferido a página do desenvolvedor e que ela não exige créditos. O wallpaper vem do arquivo de [iOS 26 fornecido por Micael](https://4kwallpapers.com/images/wallpapers/ios-26-stock-wallpaper--22883.png). O ícone claro do Orbeat é uma escolha provisória entre as duas artes entregues. Os originais permanecem nos diretórios de materiais de Micael.

## Verificação deste marco

A build de produção e a validação de tipos passaram. Os 12 testes existentes passaram. Os quatro testes de navegador passaram em Chromium e WebKit: navegação por teclado, foco e histórico no mobile, abertura por hash com mudança de orientação, alternativa 2D sob falha simulada de download e abertura/retorno animados no desktop. Na viewport mobile simulada, o teste verificou ausência de requisição do GLB e do renderizador 3D. O enquadramento frontal foi revisado após corrigir um deslocamento da superfície HTML em relação à carcaça. A conferência física em iPhone e as medições de fluidez e rede limitada continuam pendentes.

Para repetir, rode a build e inicie o servidor de produção. Com os navegadores de teste instalados (`npx playwright install chromium webkit`), execute `node --test tests/browser/iphone.mjs` e repita com `BROWSER=webkit`. A variável `PREVIEW_ORIGIN` permite usar uma porta diferente de 3000.

## Revisão visual de 16 de dezembro

Antes das alterações, em Chromium a 1440 × 900, a vista frontal ocupava cerca de 62% da altura. A captura anterior à redução em 1280 × 720 mostrava cerca de 75%. O aparelho ficou distante da sombra. O giro mantém a continuidade do estudo YADDA, mas a área de desenho menor que a seção limita o espaço para a inclinação de ContainerScroll. Ao abrir o Flipp!, o amarelo esconde a Dynamic Island ainda dentro da moldura. Na passagem de 393 para 1440 px de largura, a escala da alternativa 2D difere da cena e as duas homes podem coexistir durante a troca.

Micael quer o iPhone grande, inteiro durante o giro, com o ritmo atual. Para o fundo branco, sem referência externa escolhida, a hipótese desta prévia é estender as curvas do wallpaper para trás do aparelho em camadas claras que se movem com a rolagem. Enquadramento, fundo e abertura continuam em avaliação. Os itens permanecem em AjustesFuturos.md.

### Resultado para avaliação

Prévia feita com GPT-6.3 Astra. A sessão não informa o nível de raciocínio para registro. A área de desenho agora ocupa a seção. Em 1280 × 720, o iPhone de frente ocupa cerca de 78% da altura. A entrada parte um pouco à esquerda e preserva a relação anterior entre rolagem e rotação. Duas camadas de curvas acompanham o giro e se movem lentamente em repouso. Com movimento reduzido, o fundo fica estático e o aparelho aparece de frente.

A mesma home serve ao 3D e à alternativa em HTML. A expansão usa o plano da tela até sair da moldura, quando a Dynamic Island perde opacidade. Nas capturas do WebKit, a perspectiva aplicada ao HTML divergiu do WebGL. Nesse navegador, uma câmera ortográfica mantém o alinhamento com menos perspectiva durante o giro. No Chromium, a câmera mantém a perspectiva.

Build, lint, 12 testes do projeto e quatro cenários de navegador em cada motor passaram. Foram comparadas capturas da home e do Flipp! de frente e inclinados. A revisão incluiu a troca entre desktop e 393 × 852 simulados. O preenchimento das áreas seguras no Safari do iPhone ainda precisa ser visto em aparelho real. A sequência mobile de ligar a tela e a integração de outros apps continuam para depois.

## Experimento de tinta

Micael gostou das ondas de `f5e358a` e do tamanho, da correção da sobreposição, da curvatura e da Dynamic Island. A prévia original permanece em `/previa?iphone=1#projetos`.

Na comparação visual, o fundo original tem várias linhas finas, frias e translúcidas que oscilam juntas. Na primeira tela do site, o cursor deixa um traço laranja opaco atrás do retrato. Ele varia de espessura com a velocidade, tem pontas redondas e convive com uma órbita fina. A abertura também usa uma silhueta líquida. A alternativa em `/previa?iphone=1&fundo=tinta#projetos` experimenta esse gesto atrás do iPhone. A escolha entre os fundos continua aberta.

### Desenho durante o giro

Na gravação de `2285614`, o laço, a curva direita e as gotas já aparecem juntos na entrada. A ponta arredondada termina antes da margem direita. Micael quer acompanhar a formação desse mesmo desenho conforme desce pela seção. A ponta deve entrar pela esquerda, voltar sobre o traço ao formar o laço, passar atrás do aparelho e alcançar a borda direita quando o giro termina. Ao subir, o percurso se desfaz na ordem inversa. A prévia usa o mesmo link da tinta e mantém o desenho completo para movimento reduzido.
