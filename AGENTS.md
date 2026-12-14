# Contexto obrigatório do portfólio

Antes de qualquer trabalho no portfólio, leia `docs/memoria-do-projeto.md` e `docs/requirements.md`. Para propor ou alterar a experiência visual, leia também os documentos originais em `instrucoesProjeto/`. Trate escolhas aprovadas, hipóteses e pendências como estados diferentes. Uma referência indica o aspecto que Micael selecionou, não autorização para copiar todo o site ou componente.

A primeira versão recebeu avaliação aproximada de 2/10. Em 14/12/2026, Micael descreveu o site atual como muito legal; preservar a composição aprovada nas correções. Build, testes e rotas funcionando não significam aprovação visual. Para trabalho de interface, apresente prévias pequenas e verificáveis, compare composição e movimento com a referência específica e incorpore o feedback antes de expandir a solução.

O conteúdo pessoal e os cases reais ainda são provisórios por decisão de Micael. A prioridade atual é elevar a qualidade visual e o motion até o nível das referências escolhidas. Não trate `docs/professional-profile.md` vazio como bloqueio para prototipar e validar a experiência visual.

Antes da próxima implementação visual, usar GPT-6.3 Astra no Codex com raciocínio alto, se estiver disponível. Primeiro comparar visualmente o protótipo com as referências e registrar diferenças concretas de composição, movimento e interação. A avaliação histórica da primeira versão foi cerca de 2/10; não iniciar nova implementação apenas com base em uma lista de efeitos.

A próxima rodada de execução está especificada em `docs/plano-motion-proxima-rodada.md`. Seu foco é abertura, navegação, revelação do Sobre mim, entradas por rolagem e interações das tecnologias. O percurso principal do iPhone e seu modelo 3D ficam para outra etapa. Respeitar o estado de planejamento do documento: não interpretar sua existência como autorização para implementar imediatamente.


## Fluxo por funcionalidade

Por padrão, criar nova branch por funcionalidade e recomendar uma nova conversa ao iniciar cada uma. A recomendação não bloqueia trabalho já autorizado. Os ajustes relacionados desta rodada ficam em feature/performance-abertura.

## Git Flow com o agente GitHub

Em cada implementação, iniciar o subagente github de .codex/agents/github.toml como responsável pelo Git. Usar worktree e feature/<tema> baseada em develop. Sinalizar entregas estáveis com arquivos e verificações para commits coesos e push normal da feature para origin; aguardar relatório de sincronização ou bloqueios. Se indisponível, informar. Preservar trabalho alheio e histórico. Não criar branches permanentes nem fazer merge, release, deploy ou push forçado.

## Pendência de conteúdo

Micael quer atualizar as informações da Trajetória depois. Aguardar os dados e não alterar esse conteúdo na rodada de performance.
