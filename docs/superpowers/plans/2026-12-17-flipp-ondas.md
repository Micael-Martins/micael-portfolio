# Flipp waves Implementation Plan

> **For agentic workers:** Executar os passos abaixo com o fluxo de cases mobile do projeto.

**Goal:** Reproduzir as ondas das imagens da App Store no fundo e apresentar biblioteca e leitura em dois momentos alternados.

**Architecture:** Alterar somente o componente e CSS do Flipp. Usar curvas SVG ou CSS decorativas, sem interferir no scroll container e no motion compartilhado.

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
