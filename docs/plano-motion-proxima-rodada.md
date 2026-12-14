# Próxima rodada visual — especificação de execução

**Estado:** planejamento. **Data:** 14 de dezembro de 2026. **Autorização atual:** planejar; não implementar nesta conversa.

## Objetivo

- Elevar a qualidade percebida de composição, microinterações e motion do portfólio.
- Usar as referências pelo comportamento escolhido por Micael; não reproduzir a estética completa de cada site.
- Validar prévias curtas com Micael antes de integrar os movimentos à página inteira.
- Manter textos, projetos, fotografia e contatos provisórios nesta rodada.

## Escopo

| ID | Elemento | Referência selecionada | Comportamento a construir | Aceite da prévia |
| --- | --- | --- | --- | --- |
| M01 | Abertura e assinatura MI | [estudo aprovado da MI](../exploracoes/marca-mi-motion/assinatura-mi-referencia.html), [Sobra](https://sobra.be/en/), [Julien Pianetti](https://www.julienpianetti.com/#works), [Van Lent](https://vanlent.dev) | Preservar desenho, ponta arredondada, variações de velocidade, pausa antes do I e rastro lateral do estudo aprovado. Experimentar entrada da marca e revelação da hero com continuidade visual. Evitar espera artificial. | A assinatura tem impacto e caráter próprios; a passagem para a hero é perceptível como uma sequência, sem corte/fade genérico. Mostrar prévia da abertura isolada. |
| M02 | Navegação superior | [Sobra](https://sobra.be/en/), [AW Media](https://awmedia.marketing), [Random Letter Swap](../instrucoesProjeto/inspirações/random-letter-swap-nav.md), [Lando Norris](https://landonorris.com) | Estudar a forma da tab bar superior e a resposta ao cursor. Refinar a troca de letras conforme a referência escolhida; obter o componente base ou validar visualmente uma reprodução. Preservar destinos reais, foco de teclado e toque. | Micael aprova a forma da barra e o comportamento de cada estado: repouso, hover, foco, item ativo e mobile. Não aceitar apenas letras embaralhadas com um cabeçalho comum. |
| M03 | Sobre mim | [Jack](../instrucoesProjeto/inspirações/jack-3d-creator-prompt.md) | Revelação de opacidade por caractere ligada ao progresso real da rolagem. Revisar escala, largura de linha e respiro para que o efeito seja legível. | A progressão acompanha a rolagem nos dois sentidos, sem saltos; texto permanece acessível e legível. Mostrar prévia isolada e comparar com o comportamento de Jack. |
| M04 | Entradas e rolagem entre seções | [AW Media](https://awmedia.marketing), [Verteal](https://www.verteal.com), [Lando Norris](https://landonorris.com) | Dar resposta à chegada dos elementos na viewport e continuidade entre seções. Definir ritmo, distância e sobreposição por elemento; evitar aplicar o mesmo fade a tudo. Preservar controle da rolagem pelo visitante. | Mostrar gravação da passagem hero → Sobre mim → tecnologias → projetos. Micael consegue identificar composição, ritmo e continuidade próximos aos aspectos que selecionou. |
| M05 | Tecnologias | [feedback do protótipo](../instrucoesProjeto/melhorias-do-prototipo.md) | Redesenhar a apresentação atual. Manter ícones monocromáticos e informações sobre experiência, capacidade e projetos. Todos os itens visíveis respondem de forma coerente a mouse, toque e teclado. | Nenhum item visível parece interativo sem funcionar. Estados de interação e conteúdo são consistentes no desktop e no mobile. |
| M06 | Perfis profissionais | [Social Highlight Cards](https://microkit.co/components/social-highlight-cards) | Inspecionar primeiro o componente; prototipar apenas a apresentação de LinkedIn e GitHub. Não importar neon/luzes como identidade do site. | Micael avalia a prévia antes da integração. Links e estados de foco/toque funcionam. |

## Fora desta rodada

- Modelo 3D do iPhone; pesquisa, aquisição e integração desse recurso aguardam decisão e material de Micael.
- Transformação da assinatura MI no iPhone, percurso 3D/scroll do aparelho, giro e materialidade do dispositivo.
- Abertura de app dentro do aparelho e expansão contínua para o case. A intenção permanece registrada em `instrucoesProjeto/`; esta rodada não a substitui.
- Conteúdo pessoal definitivo, cases reais, fotografia final, formulário e tradução completa.
- Copiar capacete, paletas, tipografias, imagens ou estética completa das referências.

## Ordem de execução futura

1. Usar **GPT-6.3 Astra no Codex com raciocínio alto** para a próxima implementação visual, se estiver disponível. Registrar o modelo e o esforço usados. Se não estiver disponível, selecionar o modelo mais capaz do Codex presente no ambiente e informar a substituição antes de executar. Não presumir que trocar o modelo, por si só, resolve o problema de direção visual.
2. Inspecionar as referências acessíveis e registrar, por ID acima, o trecho observado. Evidências ainda incompletas: navegação interna de Lando Norris, Sobra e avaliação da prévia local em largura mobile. Se uma referência não carregar, usar o registro existente e declarar a limitação.
3. Criar prévias isoladas de M01, M02 e M03. Apresentar cada uma a Micael com comparação visual e descrição das diferenças. Incorporar correções antes da integração.
4. Criar prévias de M04 e M05 no fluxo da página. Inspecionar M06 e apresentar opção apenas se ela combinar com a direção do site.
5. Integrar os movimentos aprovados. Preservar a estrutura editável de tokens, componentes e conteúdos. Não marcar uma prévia como aprovada com base em build, testes ou métricas.
6. Verificar desktop e celular, mouse, toque, teclado, movimento reduzido, legibilidade e desempenho. Registrar dispositivo e condições de medição.

## Critério de conclusão

- Micael avalia as prévias em movimento, confirma ou corrige cada elemento e aprova o conjunto visual desta rodada.
- Comparação documentada entre intenção, referência e resultado observado para M01–M05; M06 somente se selecionado após inspeção.
- Build, lint e testes sem regressões relevantes; validação técnica complementa o aceite visual.

## Fontes permanentes

- [Memória do projeto](memoria-do-projeto.md)
- [Correções da primeira implementação](../instrucoesProjeto/melhorias-do-prototipo.md)
- [Esqueleto da página](../instrucoesProjeto/esqueleto-inicial-do-site.md)
- [Referências visuais](../instrucoesProjeto/referencias-visuais.md)
- [Inspirações e aspectos escolhidos](../instrucoesProjeto/inspirações/README.md)
