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
