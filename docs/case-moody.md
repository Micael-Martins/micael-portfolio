# Moody — evidências e prévia

Estado: implementação em `feat/Moody`, baseada em `feature/projetosApp`. Composição inicial elogiada por Micael; revisão de movimento e materialidade solicitada após sua avaliação.

## Fatos e autoria

Repositório consultado: [Ph-Alves/Challenge15](https://github.com/Ph-Alves/Challenge15), HEAD `1376f68`. O conector retornou 404; a consulta foi realizada por clone autenticado, sem alterar o repositório do aplicativo.

| Afirmação | Fonte | Certeza |
| --- | --- | --- |
| Micael foi o principal desenvolvedor de front-end e desenvolveu a feature de cálculo de tempo | Confirmação explícita de Micael nesta solicitação | Confirmada pelo autor |
| App nativo para macOS, com modos de uso, apps e atalhos | Projeto Xcode e Features/UseMode | Verificada no código |
| Modelo UsageTime persistido em SwiftData, com tempos por modo e total calculado | Model/Entities/UsageTime.swift; cabeçalho assinado por Micael | Verificada no código |
| ViewModel carrega modos, organiza a semana iniciada na segunda, soma os totais e formata horas/minutos | Features/UseTime/ViewModel/UsageTimeViewModel.swift; cabeçalho assinado por Micael | Verificada no código |
| Tela e componentes exibem semana, seleção de dia e detalhamento por modo | UsageTimeView.swift, VerticalTimeIndicator.swift, HorizontalTimeIndicator.swift e ModeIndicator.swift | Verificada no código e no histórico |
| Feature evoluiu de protótipo intermediário para acabamento em vidro e adaptação de tamanho | Commits #28 e #43, com coautoria de Micael | Verificada no histórico |
| Registro de intervalos que atravessam a meia-noite e integração ao modo ativo | Managers/UseTimeManager.swift e commitActiveMode no ViewModel | Comportamento verificado; manager tem cabeçalho de Paulo Henrique. Não atribuir autoria exclusiva de cada linha a Micael |
| Equipe: Débora Cristina, Júlia Clovandi, Micael Martins, Paulo Henrique e Paulo Marinho | README | Verificada |

Fontes rastreáveis: [feature de tempo #28](https://github.com/Ph-Alves/Challenge15/commit/888f4d0f7fc0e41ff6f09f5d43274139ff3ef81b), [acabamento da tela #43](https://github.com/Ph-Alves/Challenge15/commit/fe98ba688f29b70e1b94f624c5527965642f9a01). O histórico usa squash: autor do commit agregado não identifica sozinho o autor de cada alteração; as mensagens preservam coautoria e etapas. Não foram identificadas métricas de impacto nem evidência de testes automatizados completos da feature; a página não afirma esses resultados.

## Materiais

Seis imagens PNG de apresentação, três em cada idioma, todas 2880 × 1800. São peças de divulgação com mockups e textos, não capturas sem tratamento; há rótulos demonstrativos dentro das telas. Ícone PNG 1024 × 1024 em `moody.icon/Assets`. Não foi fornecido vídeo ou áudio. Derivados WebP: imagens a 1920 × 1200 e ícone a 256 × 256 em `public/previa/moody/`. Originais preservados fora do commit.

## Comparação visual antes de expandir

Renderizados Orbeat e Flipp em 1440 × 900. Ambos usam título grande à esquerda, mídia vertical à direita e controles superiores. Flipp tem fundo creme e halo quente; Orbeat usa preto com órbitas. Moody usa `#1c1c1e`, cinzas secundários e bordas iluminadas inspiradas nos materiais reais. A proporção de mídia é horizontal, com mais largura que o texto; não se adapta o app a um iPhone. No mobile 393 × 852, texto e imagem se empilham, mantendo o mockup inteiro.

Abertura e fechamento reutilizam o fluxo existente; a entrada própria é breve, com movimento desativado sob preferência reduzida. Sem vídeo fornecido, não se simula uma gravação. A transição herdada da vitrine mantém o ícone como ponto inicial, enquanto o conteúdo expandido ressalta a plataforma macOS.

Primeira dobra apresentada em prévia local, com pergunta sobre proporção de mídia. Capturas em `/private/tmp/moody.png` e `/private/tmp/moody-mobile.png`. Composição inicial avaliada positivamente; ajustes registrados abaixo.

## Verificação da entrega

- `npm run lint`: passou.
- `npm test`: 12 testes passaram. Validação de catálogo passou a aceitar subpastas de mídia com segmentos seguros.
- `node --test tests/browser/moody-case.test.mjs`: 3 testes passaram em Chromium. Abertura por teclado/ícone, Escape, restauração de foco, histórico, preferência normal/reduzida, inglês, imagens e redimensionamento.
- `npm run build:pages`: export estático concluído, incluindo os sete WebPs do Moody nos dois idiomas.
- Capturas finais em desktop 1440 × 900 e celular 393 × 852, sem rolagem horizontal. Corrigida cor de título herdada de estilos globais para manter contraste no fundo escuro.
- Limite: verificação em navegador de computador com viewport mobile, sem teste em aparelho físico. As artes fornecidas para inglês mantêm rótulos de interface em português; os textos de apresentação e da página têm inglês. Avaliação inicial posterior: Micael gostou da composição e solicitou os ajustes abaixo.


## Revisão após feedback de Micael

- Preservada a composição inicial. O bloco laranja dos créditos era um vazamento de `.ios footer`; os estilos do rodapé principal agora se restringem a `footer#contato`. Créditos do case permanecem compactos e sem fundo laranja.
- Moody e Flipp compartilham revelações graduais de títulos, textos, contribuições e imagens ao entrarem na área de rolagem do próprio case. A preferência reduzida mantém todo o conteúdo legível e interrompe o movimento ambiente, inclusive se alterada durante a visita.
- Tecnologias apresentadas imediatamente após a abertura em ambos os cases, conforme o aspecto selecionado em Orbeat. Removida a repetição da stack ao final.
- Fundo com curvas translúcidas, brilho contido e granulação estática no Moody. No Flipp, Micael rejeitou as curvas: permanece apenas a textura discreta sobre o creme. Camadas decorativas não capturam cliques. A alternativa de transparência reduzida desativa essas camadas.
- Wallpaper dentro do aparelho: imagem estática de iOS 26, introduzida em `722fe64`. Fundo animado externo: `phone-light.tsx`, commit `f5e358a`. Alternativa de tinta líquida: `phone-ink.tsx`, commits `2285614` e `81f5c43`, acessível com `?iphone=1&fundo=tinta`. Ambos já estavam em `feature/projetosApp` e `feat/Moody`; não foi encontrada uma versão animada distinta do wallpaper interno. Micael pode comparar a alternativa para confirmar se é a lembrada.
- Usuário solicitou unificação em `feature/projetosApp` ao finalizar Moody; integração limitada a essa branch, preservando develop e main.
- Verificação da revisão: 7 testes de navegador passaram (4 de polish e 3 de navegação); capturas desktop/mobile revistas e ausência do bloco laranja confirmada visualmente.

- Refinamento solicitado em seguida: uma única divisória acima das tecnologias; removidas as linhas abaixo da faixa e acima da primeira seção nos dois cases. Moody termina em “Construído em equipe”, com Apple Developer Academy e colaboradores. Links de histórico ficam somente nesta documentação, fora da página.
