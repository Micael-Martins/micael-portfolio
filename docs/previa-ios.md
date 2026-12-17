# Prévia iOS · 14 de dezembro de 2026

Estudo em /previa, sem integração à home e sem publicação. A instrução mais recente prioriza a página e os projetos iOS. A sessão de origem confirmou Astra 6.3 em esforço alto. A direção ainda depende de avaliação visual.

## Comparação antes da implementação

Inspeção no Safari, janela de aproximadamente 1324 × 772 pontos. No protótipo a palavra Martins quase toca a área vazia do retrato. O texto está muito apertado, a profissão fica longe do título e o menu sai de cena. No código, a MI é revelada por recorte horizontal, o Sobre vai de 72% a 100% de opacidade e a troca de rota apaga a página inteira.

- M01. O estudo local desenha o contorno do M com ponta móvel, desacelera na diagonal e solta o I depois de uma pausa. Manter o gesto no canto sem bloquear a página ou encadear letras da esquerda para a direita.
- M02. Em [Lando Norris](https://landonorris.com) os controles ocupam os cantos e o centro fica livre para a cena em camadas. Reservar o topo para navegação compacta, com foco e seleção visíveis. A interação interna do menu e a mola original de RandomLetterSwap não foram verificadas. Usar rolagem vertical de glifos em ordem aleatória apenas na interação.
- M03. O Jack fornecido usa contraste de 20% a 100% por caractere. Aumentar o intervalo e vincular a leitura aos dois sentidos da rolagem.
- M04. A [Arquiteteia](https://arquiteteia.com) ocupa a área inteira com fotografia em movimento, com o nome atravessando a largura e pequenos controles nos extremos. A [MANA](https://en.manayerbamate.com) isola a lata central entre ilustrações laterais e separa o controle de produto. No Lando o capacete e o retrato compartilham o mesmo eixo. Explorar uma única cena com retrato, nome e ícones reais em planos distintos. Transferir a perspectiva para as telas no percurso de projetos. A [tipografia cinética](https://lovable.dev/guides/website-design-trends-2026) será uma resposta à rolagem. São observações de composição e hipóteses de movimento, sem medição das curvas dos sites.
- M05. Substituir a faixa repetida por um conjunto único de controles com exemplos de uso e projeto associado. M06 fica fora do estudo de reprodução de componentes. Usar links diretos nos perfis.

## Teste visual de 14/12
Antes da alteração, em 635 × 854, o recorte de estúdio cobre parte da profissão e do acesso aos projetos. Para preservar a composição central em camadas observada em Lando, separar a legenda do retrato no celular. O seletor de Swift só substitui um parágrafo longo. Adaptar a seleção compacta de Sobra e AW Media com indicador móvel e expansão por toque. No mapa vertical, a linha de 2026 abre apenas YADDA e etapas sem apps voltam ao Sobre. Usar os ícones como destinos independentes, mantendo a hierarquia de Rishi.

## Integração da abertura do orbe · 14/12/2026

A prévia local em `6790` recebeu a abertura criada em `feeb`. Ambos partem de `540b67c`. Os arquivos de origem estavam fora do histórico de commits. A integração foi feita por cópia e adaptação na rota isolada, sem alterar a página principal, o worktree de origem ou o GitHub. Esta seção substitui a hipótese M01 para a prévia.

- [Página](../src/app/previa/page.tsx) e [controle da abertura](../src/app/previa/intro.tsx) usam a chave de sessão `previa-orbe-v1`, separada da home. A visita direta a uma seção interna pula a abertura. A rota aceita `#inicio` e o parâmetro `?intro=1` permite rever a animação. A preferência de movimento reduzido prevalece.
- [Animação](../src/app/previa/orb-animation.js) preserva a escrita do nome, a transformação em orbe e o M que se acomoda e sobe. Duração nominal de 7,33 s, com espera pelo carregamento e limite de segurança de 15 s. O [M do cabeçalho](../src/app/previa/header-mark.tsx) substitui a assinatura desenhada. O código anterior de assinatura segue guardado sem uso.
- A [prévia](../src/app/previa/portfolio.tsx) conserva o retrato com barba ampliado, as abas de tecnologias, os seis projetos e a trajetória. O [rastro líquido](../src/app/previa/color-trail.ts) espera a liberação da página e começa a se retrair após três segundos.
- Verificação no navegador de desktop em 1280 × 720. Conferidos nome, orbe, deslocamento do M, destino no cabeçalho, retorno na mesma sessão, botão de pular por clique e Enter. TypeScript, ESLint e o [teste automatizado](../tests/previa-orb.test.mjs) passaram. O teste usa um canvas simulado e verifica espera, conclusão e cancelamento. Em 390 × 844, conferidos o nome e o M final no cabeçalho. Os oito testes de npm test passaram. A conferência visual com movimento reduzido continua pendente.

Para revisar, abrir [a sequência completa](http://127.0.0.1:3287/previa?intro=1) ou [a prévia normal](http://127.0.0.1:3287/previa).

## Abertura adaptativa e navegação

A prévia agora mostra “Carregando” com três pontos, transforma o texto no orbe e leva o M ao cabeçalho. O nome completo aparece na apresentação. A duração mínima nominal é de 3,66 s. A fase do orbe aguarda a fonte Manrope e a decodificação do retrato e dos ícones. Após sete segundos, a sequência pode prosseguir mesmo com recursos pendentes. O limite geral continua em 15 s. A galeria não bloqueia a entrada. O navegador reutiliza os recursos segundo o cache HTTP e prepara as capturas por proximidade.

O cabeçalho calcula a posição das seções na montagem e nas mudanças de tamanho. O rastro usa uma grade menor e descarta os pontos ao sair da tela. A foto colorida mantém resolução independente da grade.

## Som da prévia

O áudio começa habilitado a cada carregamento. Se o navegador suspender o áudio, a primeira interação libera os efeitos. Silenciar vale até o próximo carregamento. Para ouvir a sequência, abra `/previa?intro=1` e interaja com a página se o navegador bloquear a reprodução automática. A abertura oferece somente “Pular abertura”. Silenciar fica disponível no cabeçalho após entrar no site. A entrada termina com três notas ascendentes. A última chega ao fechar o fundo cinza e pode soar por mais 0,7 s. Pular ou silenciar corta o áudio da abertura.

Nos três ícones do início, `public/previa/audio/tap.wav` combina recortes de hi75-soft, ps5-snappy e popper-empty de [Button Sounds](https://github.com/joshwcomeau/button-sounds), com licença MIT ao lado do arquivo. O clique dura cerca de 120 ms, tem intervalo mínimo de 160 ms e volume reduzido em movimentos rápidos. Se o arquivo ainda não estiver disponível, toca uma tecla sintetizada discreta. As cinco tecnologias mantêm a progressão musical.

As tecnologias usam o clique dos apps sobre notas progressivas, em qualquer ordem. Repetir um botão mantém o passo. No M, três cliques rápidos evocam o orbe e cinco tocam uma melodia curta. Uma pausa superior a 750 ms reinicia a contagem. “Pular abertura” e Escape encerram a animação sem desativar os sons de navegação.

Na Trajetória, os links de apps tocam um estalo de 90 ms ao passar o mouse ou receber foco pelo teclado. O arquivo `snap.wav` é uma segunda mixagem das três gravações de Button Sounds. O volume diminui ao percorrer vários links em sequência.

## Correção do retrato colorido

A camada de cor do rastro deve seguir `object-fit: contain` e `object-position: center bottom` da foto em preto e branco. A caixa HTML pode ser mais larga que o retrato. O cálculo está em `portrait-fit.js` e tem teste para caixas largas e altas. Desenhar a imagem diretamente em todo o retângulo HTML estica e desloca o retrato colorido.

## Áreas seguras no celular

O viewport usa `viewport-fit=cover`. Cabeçalho, controles da Hero, rodapé, fechamento e conteúdo da galeria e o botão de pular abertura consideram os quatro insets do dispositivo. O menu móvel tem altura máxima para continuar rolável em telas curtas ou em modo paisagem. Conferência física em iPhone com recorte permanece pendente.

## Fundo e barras do Safari no iPhone

O documento recebe fundo escuro já no HTML inicial para evitar o fundo claro durante a recarga. A barra e os botões móveis usam transparência, blur e bordas sutis. O conteúdo continua rolando por trás dos controles, com alvos de toque dentro das áreas seguras.

Um elemento transparente, sem interação e restrito a iOS tenta evitar que o Safari mantenha a barra inferior opaca após a abertura. É um contorno específico do navegador e requer validação física. A espessura e a aparência do Liquid Glass da barra de endereço continuam sob controle do Safari e das preferências do usuário.

Fontes consultadas
- https://bugs.webkit.org/show_bug.cgi?id=301756
- https://fantinel.dev/blog/safari-floating-url-bar-background

A conferência em iPhone com Safari permanece pendente.

## Entrada do dispositivo ao alcançar a tela · 17/12/2026

Prévia solicitada por Micael a partir de captura no Safari: o topo do aparelho já aparecia abaixo das tecnologias, ainda imóvel e opaco, antes do início do giro. A nova fase revela o conjunto do dispositivo, incluindo tela e sombra, com opacidade de 0 a 1 e aproximação vertical de 64 px a 0 conforme a seção passa de 95% para 30% da viewport. A rotação existente começa no fim dessa fase. Ao subir, a entrada reverte com o scroll.

Aplicação restrita ao desktop com movimento normal. No mobile e com movimento reduzido, a home permanece visível sem essa entrada. Trocar a preferência ou redimensionar remove os estilos da animação. As linhas laranjas e o percurso do giro permanecem existentes; esta prévia não restaura nem amplia o deslocamento vertical interno do modelo.

Teste de regressão reproduziu o estado anterior (opacidade 1 antes do giro) e passou após a alteração. Verificados progresso intermediário, sequência entrada/giro, reversão, movimento reduzido dinâmico e mobile; os testes dos três cases também passaram. Build estático e lint passaram. Capturas em Chromium mostram entrada parcial e aparelho totalmente revelado antes do giro. Avaliação visual final pendente de Micael.

No WebKit automático, a primeira verificação confirmou o fade, mas deixou pendente a cena 3D. O relato posterior de Micael mostrou que a versão estática continuava aparecendo nesse navegador. O rastreamento identificou uma remontagem dos efeitos que cancelava o callback de prontidão do primeiro frame, mantendo a flag de notificação como concluída. Assim, o conjunto não voltava a avisar o componente pai e a prévia permanecia na representação estática.

A limpeza do efeito agora reinicia essa flag junto ao cancelamento do frame. Um teste de regressão falhou antes e passou depois no WebKit, exigindo a ativação de `.phone-projected`, mudança efetiva da matriz de projeção, ocultação da tela quando o aparelho mostra as costas e retorno da frente ao fim do giro. A sequência completa foi capturada nesse motor. O fade e seu comportamento reversível foram preservados. Build, lint, testes do projeto e navegação dos cases passaram. O aceite visual no Safari real continua com Micael.
