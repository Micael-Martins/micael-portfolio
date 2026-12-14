# Ajustes de abertura e fluidez · 14/12/2026

## Comparação antes da intervenção

Na captura do Safari enviada por Micael, o retrato em cinza fica à esquerda de uma segunda face colorida. A orelha no rastro aparece à direita do ombro. Na prévia de `36bb51f` em 1280 × 720, passar o cursor pelo centro e rolar cerca de 18% da altura já separa as duas versões. A foto sofre escala, paralaxe e perspectiva. O canvas de cor usa outro plano e tenta recompor o enquadramento a partir de retângulos já projetados. A referência de continuidade aqui é a própria cena aprovada em repouso, com um único rosto entre as palavras, órbita, três ícones e rastro líquido.

A abertura cobre o controle de som. A palavra “Carregando” vira orbe após 780 ms mesmo com imagens pendentes. Só a transformação seguinte espera a fonte e as imagens. O M some de imediato quando a barra compacta, enquanto o espaçamento interno ainda anima. Preservar o desenho, a aceleração e o pouso da marca, a navegação e a composição da primeira tela.

## Comportamento da correção

- O texto e os pontos continuam até a fonte Manrope, a foto e os três ícones da primeira tela terminarem de carregar ou falharem. A animação reserva 780 ms aos pontos e cerca de 2,88 s ao restante da sequência. A espera pelos recursos tem limite de 7 s e a abertura tem saída de segurança em 15 s. As capturas da galeria e os sons de interação ficam fora da espera.
- O mesmo botão de áudio do cabeçalho permanece acessível junto a “Pular abertura”. Cinco partículas destacam o controle durante a abertura. Ativar o som mantém a fase atual. O ganho de saída passa de 0,22 para 0,36. Os efeitos da abertura são sintetizados. Se as amostras de clique ainda estiverem carregando, há um clique sintetizado de reserva.
- A revelação usa as dimensões nativas do PNG, com o mesmo ajuste, âncora e transformações da imagem em cinza. A máscara é calculada no plano local. A atualização dos pixels e a composição da foto ficam restritas à região do rastro. O orbe preserva a grade e os contornos, com menos alocações por quadro.
- A entrada e a saída do M duram 380 ms. A barra só oculta o link após a saída. O nome preserva a fonte e distribui 5% do espaço livre em cada lateral e 90% entre as palavras.

## Conferência

Na prévia local em 1280 × 720 e 390 × 844, o controle respondeu durante a abertura e permaneceu na posição do cabeçalho. Na janela maior, a cor acompanhou rosto e ombro após rolar cerca de 18% e 48% da altura. A aproximação dos nomes ficou discreta. Os testes cobrem o cálculo da máscara e a sequência em espera. A redução de trabalho por quadro ainda precisa de medição de FPS. Também faltam a conferência no Safari e em iPhone físico e a avaliação do volume por Micael.
