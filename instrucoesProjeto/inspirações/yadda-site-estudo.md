# Estudo do YADDA

Investigado em 5 de dezembro de 2026 pelo histórico e código público. Snapshot consultado `00ff770ee2847f50d31e6262344b164f46c69604`, branch `main`. A pesquisa desta rodada examinou os nove commits alcançáveis dessa branch, seus arquivos alterados, a árvore atual, README e fontes principais. A análise de movimento é estática, baseada no código.

## Histórico verificável

O histórico público tem nove commits, do primeiro commit raiz de 10 de novembro ao último de 1º de dezembro de 2026. O primeiro possui zero pais e o restante forma uma cadeia linear. Horários abaixo em America/Sao_Paulo.

| Data e horário | Commit | Conteúdo verificável |
| --- | --- | --- |
| 10/11, 15h58 | `6ea57fc` | Base em HTML/CSS, início, privacidade e suporte. Sete arquivos, 352 linhas adicionadas. |
| 10/11, 17h59 | `e28a891` | Introdução de Motion, Lenis, modelo iPad, Three.js e sua fonte de 176 linhas. Inclui imagens, refinamento do CSS e animações da página. |
| 14/11, 15h37 | `256c49d` | Grande revisão com navbar de vidro, temas, mosaico, bento e rodapé. |
| 14/11, 15h53 | `436b51b` | Ajustes de frase, pictogramas e comportamento sem mouse. |
| 14/11, 16h47 | `6ba5e0a` | Revisão do conteúdo do card de cores. |
| 14/11, 17h10 | `097e9ef` | Renderização sob demanda, otimizações mobile e pausa de loops fora da tela. |
| 16/11, 21h43 | `0089c4c` | Atualização de e-mail e Instagram. |
| 01/12, 08h49 | `9c10f68` | Português/inglês, telas atualizadas, App Store e vídeo do Modo Escuta. |
| 01/12, 08h55 | `00ff770` | Correções de textos sobre voz e privacidade. |

A diferença entre os dois primeiros horários é de 2h01. Isso mostra a concentração de uma parte importante da implementação em um commit. O tempo efetivo de trabalho, protótipos anteriores, quantidade de prompts e sessões permanecem desconhecidos. A aparência atual acumulou revisões posteriores. As milhares de linhas no segundo commit incluem um bundle de Three.js e bibliotecas distribuídas, portanto não medem apenas código autoral.

Fontes do histórico e mudanças

- [Nove commits da main](https://github.com/manoeltelesps/yadda-site/commits/main/).
- [Base inicial](https://github.com/manoeltelesps/yadda-site/commit/6ea57fcd857079d6d3e6c8e1ba0590e4641da236).
- [Introdução do iPad 3D](https://github.com/manoeltelesps/yadda-site/commit/e28a891dc4a8c384d4b01ea2505169f8e53c113c).
- [Revisão visual](https://github.com/manoeltelesps/yadda-site/commit/256c49d6ac402a04f3329215e39fa5057152b468).
- [Otimização](https://github.com/manoeltelesps/yadda-site/commit/097e9ef5cf48c518c5ae1058d4a4e9810d94147d).

## Rastros de construção e limites da conclusão

Quatro mensagens de commits de 14 de novembro declaram `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Essa é uma indicação explícita de assistência de IA declarada no Git. O texto do trailer, sozinho, não verifica o modelo realmente executado, a ferramenta de chat/CLI ou o conteúdo dos prompts.

Na árvore e nos nomes de arquivos alterados ao longo dos nove commits não foram encontrados AGENTS.md, CLAUDE.md, SKILL.md, pastas de skills, prompts, conversas ou instruções de agente versionadas. A consulta de branches retornou apenas main. Instruções privadas ou arquivos locais ignorados permanecem fora do alcance deste estudo.

Há um rastro concreto de reaproveitamento de direção visual. O comentário de abertura de `js/navbar.js` diz que segue o padrão do portfólio do Marcos. Isso aponta uma referência anterior para a navbar. O arquivo não identifica URL, prompt ou skill dessa origem. [Fonte da navbar](https://github.com/manoeltelesps/yadda-site/blob/00ff770ee2847f50d31e6262344b164f46c69604/js/navbar.js).

O README descreve páginas estáticas HTML/CSS/JavaScript publicadas no GitHub Pages. Para o dispositivo há uma etapa específica de empacotamento com esbuild, que transforma `src/ipad3d.js` em `js/ipad3d.js`, incluindo Three.js. Motion e Lenis são servidos como arquivos locais. O site usa bibliotecas diretamente sem a estrutura React/Next.js escolhida para o portfólio. [README consultado](https://github.com/manoeltelesps/yadda-site/blob/00ff770ee2847f50d31e6262344b164f46c69604/README.md).

## Engenharia reversa da cena do iPad

1. Duas figuras HTML definem posição e largura do aparelho na abertura e na seção Modo Escuta. Elas também servem de apresentação de reserva.
2. Um canvas fixo e transparente cobre a viewport. Um único modelo GLB representa o iPad durante todo o percurso.
3. A cada atualização, os retângulos das figuras são lidos. Posição e largura do modelo são interpoladas entre eles e convertidas de pixels para coordenadas da cena Three.js.
4. O progresso recebe amortecimento exponencial com delta de tempo. Isso permite acompanhamento gradual da rolagem em diferentes taxas de atualização.
5. O giro passa de zero a uma volta completa. Entre 40% e 60% do progresso, duas texturas da tela se misturam enquanto a face fica voltada para trás. Posteriormente, vídeo pode substituir a imagem quando houver um quadro pronto.
6. O ponteiro acrescenta pequena inclinação quando há mouse. A entrada combina fade do canvas e acomodação do aparelho.
7. O renderizador para quando o movimento assenta, desperta em rolagem/resize/ponteiro/vídeo e evita desenhar fora da tela. Em modo leve limita densidade de pixels, resolução de texturas e antialiasing. A altura `100lvh` estabiliza o canvas durante mudanças na barra do Safari.
8. Movimento reduzido, ausência de WebGL ou falha de carga mantêm as figuras HTML como apresentação de reserva.

Fontes da cena e layout

- [Fonte legível do iPad](https://github.com/manoeltelesps/yadda-site/blob/00ff770ee2847f50d31e6262344b164f46c69604/src/ipad3d.js).
- [Âncoras e conteúdo HTML](https://github.com/manoeltelesps/yadda-site/blob/00ff770ee2847f50d31e6262344b164f46c69604/index.html).
- [Canvas e estilos](https://github.com/manoeltelesps/yadda-site/blob/00ff770ee2847f50d31e6262344b164f46c69604/estilo.css).

## Outras decisões de movimento

Motion organiza entradas com atraso por elemento, revelações ao entrar na viewport e respostas de mola em hover/press. A navbar larga passa a cápsula ao descer e possui painel mobile. Lenis suaviza a rolagem de mouse/trackpad. Os loops decorativos são pausados com observação de visibilidade. Os estilos centralizam cores, espaçamentos, tipografia, raios e durações em variáveis CSS.

- [Animações gerais](https://github.com/manoeltelesps/yadda-site/blob/00ff770ee2847f50d31e6262344b164f46c69604/js/animacoes.js).
- [Pausa fora da tela](https://github.com/manoeltelesps/yadda-site/blob/00ff770ee2847f50d31e6262344b164f46c69604/js/pausa.js).

## Aplicações propostas para o portfólio

Estas são conclusões técnicas do estudo para avaliar em prévias futuras.

- Definir o percurso por âncoras do layout responsivo para preservar a sensação de um único iPhone que atravessa a página.
- Comparar a perspectiva em CSS/Motion do ContainerScroll com um modelo GLB em Three.js conforme os ângulos e a profundidade realmente desejados. O YADDA demonstra uma opção 3D viável.
- Ao assentar o iPhone de frente, alinhar uma superfície HTML interativa à tela para os ícones. O canvas do YADDA tem `pointer-events: none` e exibe texturas/vídeo. A seleção de apps e a expansão para o case ainda precisam de implementação própria.
- Fazer a abertura do app nascer do ícone selecionado e coordenar o preenchimento da tela do aparelho com a expansão para a viewport. Garantir destino por URL e retorno à vitrine, com foco e rolagem coerentes.
- Integrar o ciclo da cena ao React com limpeza de observers, listeners, texturas, materiais e renderer ao desmontar ou trocar de rota.
- Usar movimento com parâmetros comuns, renderização sob demanda, carga progressiva e uma alternativa acessível em HTML. Medir novamente no telefone real.

## Recursos e reutilização

O README atribui o modelo iPad a DatSketch/Sketchfab sob CC BY-NC 4.0. Escolher um modelo iPhone com permissão adequada ao uso do portfólio. Na consulta do repositório não havia licença geral para o código autoral. As licenças de Motion, Lenis e Three.js estão presentes para essas bibliotecas. O estudo permite extrair a arquitetura e criar uma implementação própria; eventual reaproveitamento direto do código autoral requer verificar permissão. [Créditos no README](https://github.com/manoeltelesps/yadda-site/blob/00ff770ee2847f50d31e6262344b164f46c69604/README.md).
