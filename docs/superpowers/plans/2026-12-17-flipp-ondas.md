# Flipp waves Implementation Plan

> **For agentic workers:** Executar os passos abaixo com o fluxo de cases mobile do projeto.

**Goal:** Reproduzir as ondas das imagens da App Store no fundo e apresentar biblioteca e leitura em dois momentos alternados.

**Architecture:** Alterar somente o componente e CSS do Flipp. Usar curvas SVG ou CSS decorativas, sem interferir no scroll container e no motion compartilhado.

**Revisão solicitada após a prévia:** substituir o fundo fixo por áreas de cor ligadas às seções, separadas por ondas que percorrem a janela na rolagem. Manter a composição alternada. Verificar desktop/mobile, transições nos dois sentidos, ausência de bordas retas e contraste; reaproveitar as verificações de vídeo/navegação e casos com movimento reduzido. Atualizar guia e entregar revisão ao agente GitHub após validação.

**Finalização autorizada após aprovação das regiões:** ondulação suave das curvas e gradientes em movimento, mantendo cores, estrutura e navegação. Animar transform/opacity, com alternativa estática em `prefers-reduced-motion`. Verificar fases do ciclo no desktop/mobile, continuidade das bordas, mudança da preferência em runtime e testes de regressão. Registrar aprovação da composição no guia; entregar motion como pendente de avaliação visual.

**Correção de motion após feedback:** a variação por escala ficou imperceptível. Substituir por deformação vetorial real das curvas superiores de cada seção, com cristas e vales se deslocando lentamente. Comparar desenho em fases distintas e observar movimento real por alguns segundos; verificar todas as três ondas, desktop/mobile, continuidade da base e preferência de movimento reduzido em runtime.

**Tech Stack:** React, TypeScript, CSS, Next.js existentes.

**Spec:** [Design](../specs/2026-12-17-flipp-ondas-design.md).

## Global Constraints

Preservar idiomas, fatos, vídeo, navegação, tecnologias e contribuições. Não adicionar dependências. Não incluir alterações preexistentes no commit.

## Review Focus

Verificar texto sobre curvas, legibilidade das imagens no celular, ausência de overflow, revelação e movimento reduzido, vídeo e fechamento.

## Execução

- [x] Alterar `src/app/previa/flipp-case.tsx` e `flipp-case.css`: ondas decorativas e duas linhas de apresentação, biblioteca antes de leitura, com textos PT/EN.
- [x] Capturar desktop 1440px e celular 393px; comparar com as capturas anteriores e as peças flipp1/flipp2, corrigindo cortes, contraste e espaçamentos.
- [x] Executar lint, testes existentes e build estático; conferir regressões dos cases com `tests/browser/case-polish.test.mjs`.
- [x] Atualizar a decisão antiga sem curvas em `docs/guia-cases-mobile.md`, sinalizando que o novo visual aguarda avaliação.
- [x] Entregar caminhos e verificações ao agente GitHub para commit e push normal da branch acordada.

## Verificação em 17/12/2026

Lint e build estático aprovados; mídia Flipp confirmada no export. Testes de navegador dos três cases: 6/6 aprovados. Conferência adicional do Flipp em 1440, 393, 320 e 852px: sem overflow, fechamento funcional e vídeo pausado com movimento reduzido; inglês e reprodução/pausa aprovados, sem erros JavaScript. Ondas estáticas; revelações existentes preservadas.

Testes gerais: 11/12 aprovados. Falha preexistente em `tests/experience.test.mjs` (home procura `<Intro` em `src/app/page.tsx`). Ambos os arquivos permanecem idênticos ao HEAD base, que já não contém `<Intro`. Esse ajuste fora do escopo não foi feito. A nova composição continua pendente da avaliação visual de Micael.

### Revisão após feedback — regiões durante a rolagem

Fundo fixo substituído por regiões creme, dourado e creme quente ligadas às seções, com três transições SVG em ondas. Conferência em 1440px e 393px confirmou que cada onda se desloca com o conteúdo e retorna ao subir, e permanece visível com transparência reduzida. Capturas de todas as transições inspecionadas nos dois tamanhos. Conferência de navegação/vídeo em 1440/393/320/852px e inglês aprovada. Lint, build estático e 6/6 testes de navegador aprovados novamente. Teste de decoração ajustado para validar todos os elementos ocultos, agora que há várias ondas. A falha geral da home acima permanece fora deste escopo.

### Finalização — motion do background

Composição e cores aprovadas por Micael; acrescentadas ondulação lenta dos SVGs e luz radial quente em movimento na abertura e nas regiões. Transformação do SVG completo com origem na base mantém contorno/preenchimento juntos e preserva as curvas no celular. Movimento usa transform/opacity, sem dependências nem JavaScript por frame. Movimento reduzido remove animações; transparência reduzida remove somente a luz decorativa.

Validação final: lint, build estático e testes de navegador 6/6 aprovados. Conferência em 1440/393/320/852px e cinco fases de cada ciclo, sem overflow; animações mudam com o tempo e param ao alternar movimento reduzido em runtime. Capturas desktop/mobile de início, meio e fim do ciclo inspecionadas para conferir curvas contínuas e texto legível. O novo motion aguarda avaliação visual de Micael.

### Correção — ondulação real do contorno

Micael não percebeu a animação por escala e pediu movimento ondular bem lento no topo de cada seção. A escala foi removida e substituída por morph nativo SVG dos caminhos em ciclos completos de 14, 16 e 15 segundos, com fases diferentes. Um único caminho reúne preenchimento e contorno, e a base permanece fixa fora do canvas. O listener existente de movimento reduzido monta/remove as animações nativas, sem JavaScript por frame.

Lint, build estático, diff check e testes de navegador 6/6 aprovados. Conferência em 1440/393/320/852px confirmou movimento natural, mudança real da geometria das três ondas em oito instantes do ciclo, ausência de overflow e alternância de movimento reduzido em runtime. Capturas de cada transição no desktop/mobile foram inspecionadas; cristas e vales mudam de posição sem cortar a curva. A percepção final continua sujeita ao aceite de Micael.
