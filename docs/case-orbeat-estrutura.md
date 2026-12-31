# Orbeat — harmonização estrutural

Solicitação de Micael: aproximar a estrutura do Orbeat das versões revisadas de Moody e Flipp, preservando a identidade do jogo.

Na comparação inicial, a hero já compartilhava a escala dos demais cases. A diferença estava após a abertura: tecnologias em texto corrido e lista de contribuições concentrada na coluna direita, ao lado do título. As capturas renderizadas de Orbeat e Flipp foram consultadas antes da alteração.

A estrutura atual usa faixa de tecnologias com chips e apenas uma divisória superior, introdução em duas colunas e contribuições em linhas de título/descrição. Em celular, os conteúdos se empilham. O comportamento de revelação agora usa `useCaseReveal`, compartilhado pelos três cases e sensível à preferência por movimento reduzido, inclusive quando alterada durante a visita.

Preservados o fundo preto, as órbitas, o gameplay, a faixa Low Wave e os textos das cinco contribuições. O resumo da seção apenas reúne informações já presentes no case. Não foram adicionados integrantes ou resultados sem evidência.

Verificação: lint, 12 testes do projeto, 9 testes de navegador e export estático passaram. Em Chromium, vídeo, trilha e retorno foram exercitados em desktop 1440 × 900 e celular 393 × 852; sem rolagem horizontal. Capturas em `/private/tmp/orbeat-structure-*.png`. A avaliação visual final continua com Micael.
