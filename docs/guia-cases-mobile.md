# Guia para criar os próximos cases mobile

**Estado:** padrão de apresentação aprovado por Micael nos cases Orbeat e Flipp. Este guia prepara a execução com GPT-6.1 em raciocínio médio. **Não transforma decisões específicas desses dois apps em regras de identidade para os demais.**

## O resultado que Micael aprovou

Uma página que abre a partir do ícone do app na vitrine do iPhone, ocupa a janela inteira e apresenta o projeto com impacto, leitura clara e mídia real. Orbeat e Flipp compartilham a estrutura de navegação e a escala visual, mas cada um tem cores, atmosfera, conteúdo e tratamento de mídia próprios.

Arquivos de referência: `src/app/previa/orbeat-case.tsx`, `src/app/previa/orbeat-case.css`, `src/app/previa/flipp-case.tsx`, `src/app/previa/flipp-case.css`, `src/app/previa/phone-cases.ts` e `src/app/previa/phone-launch.tsx`. Abra a versão renderizada de ambos. O código explica medidas e comportamento; a captura revela composição, ritmo e problemas de aparência.

## Antes de desenhar

1. Leia `docs/memoria-do-projeto.md`, `docs/requirements.md`, `AGENTS.md` e a direção visual original em `instrucoesProjeto/`. Preserve as decisões atuais e identifique hipóteses e pendências. A aprovação de Orbeat e Flipp cobre o padrão dos cases, não o restante do site.
2. Inspecione todos os materiais do novo app. Liste imagens, ícone, vídeo e áudio com tamanho, dimensões, duração e formato. Faça uma folha de contato dos quadros do vídeo para ver o fluxo inteiro. Abra ao menos uma imagem de cada tipo.
3. Consulte o repositório do aplicativo no GitHub, quando disponível. Leia o README, modelos, telas principais, commits e histórico de versões. Escreva uma tabela de fatos com três colunas: afirmação, fonte e grau de certeza. Confirme com Micael qualquer autoria, resultado ou papel que o código e os materiais não estabeleçam.
4. Identifique uma frase central para o projeto, o papel real de Micael, três a cinco contribuições demonstráveis, o fluxo de uso mais revelador e a identidade visual do app. Inclua pesquisa, organização e solução de problemas somente quando houver evidência concreta. Flipp declara autoria integral porque Micael a confirmou. Orbeat apresenta contribuições específicas de equipe.
5. Compare o novo material com os dois cases no navegador. Anote diferenças concretas de largura do título, equilíbrio entre texto e mídia, cor, peso visual, espaçamento e movimento. Use essas diferenças para escolher o tratamento do novo app.

## Estrutura e composição

- Mantenha a abertura pelo ícone e a expansão gerenciada por `phone-launch.tsx`. Registre o case em `phone-cases.ts`. Preserve fechamento, histórico do navegador, foco e retorno à vitrine.
- Use uma barra superior legível com **Projetos** à esquerda e uma ação útil à direita quando existir, como App Store. No mobile, respeite a área segura.
- A primeira tela usa um título grande e característico, uma descrição curta do produto e do papel de Micael, e a demonstração principal. No desktop, o padrão é texto à esquerda e mídia à direita. No celular, empilhe texto e mídia sem reduzir a legibilidade da tela do app.
- A hero deve respirar. Como referência de escala, os cases usam conteúdo até `min(84%, 1380px)`, título até cerca de `12.55vw` e descrição de `18–29px`. Esses valores são pontos de partida, não uma receita fixa.
- Após a hero, explique o que o app faz e depois o trabalho de Micael. Use imagens reais para mostrar funções que o vídeo não comunica bem. Evite repetir o mesmo texto em título, legenda e parágrafo.
- Preserve a hierarquia tipográfica, o alinhamento e as divisórias discretas entre contribuições. Adapte quantidade e ordem das seções à história do app. Não acrescente uma seção só para preencher o modelo.
- Extraia cores do ícone e das telas. Defina fundo, texto, tom secundário, destaque, divisórias e foco com contraste legível. Flipp usa creme, marrom e dourado; Orbeat usa preto, branco e cinzas. O próximo app deve ter linguagem própria dentro dessa família de cases.
- Use decoração apenas quando ela apoiar o produto. Os anéis do Orbeat ecoam a jogabilidade. As ondas do Flipp retomam as peças reais da App Store, em creme, amarelo/dourado e contornos marrons finos (composição e cores aprovadas). Não copie nenhum deles automaticamente.

## Mídia e movimento

- O vídeo deve mostrar um fluxo com começo, ação e desfecho. Preserve detalhes importantes em escala mobile. Escolha a sequência após assistir à gravação e à folha de contato, não apenas pela duração.
- Remova da exibição trechos com Central de Controle, notificações, esperas, toque acidental e informação de sistema que distraia. Corte ou recorte o vídeo mantendo as telas essenciais. No Flipp, a gravação passou a mostrar biblioteca, escolha e ajustes do livro, leitura e conclusão.
- Gere uma versão web compatível, com resolução adequada, H.264, `yuv420p`, `faststart` e sem áudio quando o som não for parte do case. Gere um poster do trecho mais representativo. Confirme início, meio e último quadro do arquivo final.
- Ofereça reprodução e pausa por botão acessível. Use barra de progresso quando o visitante se beneficiar de avançar no fluxo. Autoplay deve ser silencioso, inline e respeitar `prefers-reduced-motion`. Não deixe o vídeo iniciar com tela pouco informativa.
- Após a abertura, apresentar as tecnologias do app, como referência selecionada em Orbeat e aplicada também em Moody e Flipp.
- Usar revelações progressivas dos títulos, textos e imagens durante a rolagem dentro do case, respeitando movimento reduzido e mantendo o conteúdo acessível. `case-motion.ts` e `case-motion.css` compartilham esse comportamento em Moody, Flipp e Orbeat. Texturas e superfícies líquidas devem seguir a paleta do app, com intensidade discreta.
- Entradas devem ser breves e discretas. Teste a página com movimento normal e reduzido. O movimento reforça a continuidade da vitrine ao case e a leitura das seções.

## Como trabalhar com GPT-6.1 médio

Divida a execução em ciclos pequenos para manter o contexto claro:

1. **Inventário e evidências.** Leia apenas os arquivos necessários, crie a folha de contato e registre o que foi comprovado. Apresente um resumo curto com proposta de identidade e fluxo.
2. **Primeira dobra.** Implemente a hero e a mídia principal. Abra no navegador em desktop e celular. Capture ambas. Compare lado a lado com Orbeat ou Flipp e corrija escala, alinhamento, respiro, paleta e legibilidade antes de avançar.
3. **Narrativa.** Escreva o conteúdo a partir da tabela de fatos. Monte as seções restantes, revise o português e o inglês e confira que cada imagem apoia a afirmação ao lado.
4. **Interações.** Confira abertura pelo ícone, fechar, voltar do navegador, links, vídeo, rolagem, teclado, toque e movimento reduzido.
5. **Entrega.** Rode o build estático do projeto e os testes exigidos. Confira que os arquivos de mídia entram no export. Faça uma última captura em tamanho desktop e mobile e compare com a primeira prévia. Sinalize ao agente GitHub os arquivos e verificações para commit e push na feature.

Use `rg` para localizar código e assets, `ffmpeg` e `ffprobe` para examinar e preparar vídeos, `view_image` para inspecionar quadros e capturas, GitHub para conferir fatos, e Playwright ou o navegador para verificar a página de verdade. Não conclua qualidade visual a partir de build e testes. Se uma ferramenta falhar, use a alternativa disponível e registre o limite da verificação.

## Checklist de aceite do case

- [ ] O conteúdo representa o app real e separa fatos confirmados de hipóteses.
- [ ] O papel de Micael está claro, específico e sustentado por código, histórico ou confirmação dele.
- [ ] A composição conversa com Orbeat e Flipp e respeita as cores e a personalidade do novo app.
- [ ] A primeira tela está equilibrada em desktop e celular, sem cortes, sobreposição ou rolagem horizontal.
- [ ] Vídeo, poster e imagens foram inspecionados visualmente. O vídeo mostra um fluxo compreensível e encerra em um quadro adequado.
- [ ] Português e inglês, links, controles, retorno à vitrine e movimento reduzido funcionam.
- [ ] O build exporta a mídia, as verificações pertinentes passam e Micael pode abrir uma prévia pequena para avaliar antes de expandir o projeto.

**Regra final:** use este guia para repetir a qualidade do método. A composição final e os textos de cada case dependem do próprio aplicativo e do feedback de Micael.


## Estrutura harmonizada dos três cases

Orbeat, Flipp e Moody apresentam abertura com texto e mídia, faixa de tecnologias com uma única divisória superior, introdução em duas colunas e contribuições em linhas com título/descrição. No celular, as colunas se empilham. O Orbeat preserva preto, branco, órbitas, gameplay e trilha sonora; a estrutura compartilhada não exige repetir a decoração dos outros apps. As revelações utilizam `useCaseReveal`, com alternativa de movimento reduzido. Não repetir linhas imediatamente abaixo da faixa e acima da primeira seção. O Flipp retoma as ondas das peças da App Store em regiões presas ao conteúdo: abertura creme, ideia/biblioteca dourado suave, leitura em creme quente/pêssego claro e contribuições creme. Ondas largas com contorno marrom fino separam as cores e atravessam a tela com a rolagem; o fundo não fica fixo. Biblioteca e sessão de leitura aparecem em dois momentos alternados, com imagens inteiras. A composição, as cores e as transições por rolagem foram aprovadas por Micael. A nova ondulação do topo de cada região aguarda aceite visual: os caminhos SVG mudam de forma em ciclos completos de 14–16 segundos, deslocando cristas e vales com fases diferentes. Contorno e preenchimento pertencem ao mesmo caminho, com base fixa além do canvas e versão estática para movimento reduzido. A luz quente difusa se desloca lentamente na abertura e nas regiões. As cores estruturais permanecem com transparência reduzida; os créditos encerram o Moody sem links de histórico.


## Revisão dos créditos e Orbeat — 19/12/2026

Implementação em prévia, aguardando avaliação visual. Flipp permanece preservado. Orbeat mantém a composição preta e branca, com luz difusa atrás do gameplay, órbitas lentas (estáticas com movimento reduzido) e créditos no encerramento. Moody passa a destacar os nomes antes da instituição; YADDA promove os participantes ao título e retira a linha institucional do rodapé, preservando seus estilos.

| Afirmação | Fonte | Certeza |
| --- | --- | --- |
| Orbeat tem autoria compartilhada entre Fabrício Tosta, Lucas Vasconcelos, Manoel Pedro, Micael Martins e Paulo Henrique. | [Descrição do repositório Rhythm-Challenge](https://github.com/Micael-Martins/Rhythm-Challenge), consultada em 19/12/2026. | Confirmada pela declaração de autoria no repositório. |
| Participantes de YADDA e Moody. | Dados existentes em `src/app/previa/catalog.ts`, preservados nesta revisão. | Conteúdo previamente registrado; sem inferir funções individuais. |

Comparação com a imagem enviada: preservar alinhamento à esquerda, divisória fina e respiro no encerramento do Orbeat; promover os nomes à hierarquia principal, mantendo instituição e ano em texto secundário. A referência orienta os créditos, sem copiar seu fundo para YADDA. A aprovação desta revisão ainda está pendente.

Ajuste solicitado em 19/12/2026: nomes no rodapé do Orbeat usam a mesma escala de tamanho do Moody (`clamp(23px, 2.5vw, 38px)`).

O controle global de som deve permanecer acessível no cabeçalho de todos os cases e nas páginas do acervo, com a mesma aparência e estado da home por `SoundToggle`. O mute abrange efeitos, vídeos, música Low Wave e todas as falas do YADDA; interrompe a fala em andamento e impede novas falas enquanto silenciado. Ao reativar, preserva a preferência de mute própria de cada vídeo. O play/pause de Low Wave permanece uma ação própria, subordinada ao mute global.


### Padrão global de indicação sonora

O botão `SoundToggle` emite seis partículas breves nas ações com áudio somente enquanto o site estiver mudo, para indicar que aquela ação possui som disponível. Efeitos da home e todas as falas do YADDA passam por `signalSoundActivity()` no momento da ação. Novas interações com áudio personalizado devem usar essa mesma função, sem implementar partículas locais. Elementos `<audio>` são reconhecidos automaticamente; vídeos que possuem áudio devem declarar `data-sound-content`. Mídias em reprodução sinalizam ao iniciar e a cada 3 segundos (incluindo a trilha do Orbeat), cessando ao pausar, terminar ou sair do case. Vídeos silenciosos de demonstração não devem receber esse atributo. Apenas o botão da página/modal ativo reage. Com movimento reduzido, as partículas são substituídas por um contorno breve e estático. Ao ligar o som, as partículas e a indicação da abertura desaparecem imediatamente; ações sonoras e mídia em reprodução não geram partículas enquanto o som estiver ligado. A indicação é visual e não altera o mute global, nem inicia áudio.

Na home, as partículas usam laranja escuro (`#c24416`), pontos de 3px sem borda branca e raio de 24–46px para destacar a indicação sobre a navegação clara. Os cases mantêm a cor herdada e o raio de 14–36px.
