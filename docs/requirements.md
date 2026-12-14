# Requisitos do portfólio

Conteúdo recuperado de [instrucoesProjeto/requisitos.md](../instrucoesProjeto/requisitos.md) em 14 de dezembro de 2026.

Este documento registra os requisitos acordados para apresentar o autor, mostrar seus projetos e facilitar o contato profissional. Decisões ainda não concluídas estão identificadas como pendências.

As decisões de arquitetura estão documentadas em [arquitetura.md](../instrucoesProjeto/arquitetura.md).

As correções visuais de 5 de dezembro de 2026 estão em [melhorias do protótipo](../instrucoesProjeto/melhorias-do-prototipo.md) e no [esqueleto revisado](../instrucoesProjeto/esqueleto-inicial-do-site.md). Para a próxima avaliação, consultar também os [critérios de aceite](acceptance-criteria.md). A primeira implementação está distante da direção visual desejada.

## Requisitos funcionais

| Código | Requisito |
| --- | --- |
| RF01 | Apresentar todos os projetos desenvolvidos pelo autor, com navegação visual simples entre eles. |
| RF02 | Disponibilizar uma página de case personalizada para cada projeto, com liberdade de composição visual e narrativa, sem exigir um modelo fixo. |
| RF03 | Apresentar inicialmente, em cada case, título, data de criação, imagens, personalização com identidade visual própria, principal papel do autor e links disponíveis. Incluir uma pequena seção de colaboradores quando houver. |
| RF04 | Disponibilizar uma seção “Sobre mim”. |
| RF05 | Disponibilizar versões do site em português e inglês. |
| RF06 | Disponibilizar uma seção “Entre em contato”, com formulário para encaminhar mensagens ao e-mail profissional do autor. |
| RF07 | Oferecer acesso fácil ao LinkedIn e ao GitHub do autor. |
| RF08 | Solicitar nome, e-mail para resposta e mensagem como campos obrigatórios do formulário. Validar o preenchimento e o formato do e-mail. |
| RF09 | Indicar quando o envio estiver em andamento, prevenir submissões repetidas durante esse período e apresentar retorno claro de sucesso ou falha. |
| RF10 | Preservar o texto preenchido caso o envio falhe, permitindo uma nova tentativa. |
| RF11 | Encaminhar a mensagem ao e-mail profissional do autor e permitir que ele responda ao endereço informado pelo visitante. |
| RF12 | Disponibilizar acesso ao endereço de e-mail como alternativa ao formulário de contato. |

A confirmação de sucesso no formulário deve indicar que a mensagem foi aceita para envio, sem afirmar que ela já chegou à caixa de entrada.

## Requisitos não funcionais

| Código | Requisito |
| --- | --- |
| RNF01 | Manter identidade visual coerente e característica do autor, preservando a liberdade de personalização dos cases. |
| RNF02 | Adaptar a apresentação e a navegação a computadores, tablets e celulares. |
| RNF03 | Oferecer experiência visual e interativa mais elaborada no computador e simplificada e prática no mobile. |
| RNF04 | Atender à meta de carregamento de até 5 segundos. A métrica e as condições de medição ainda serão definidas. |
| RNF05 | Facilitar a manutenção autônoma pelo autor, com responsabilidades organizadas e recursos reutilizáveis quando compartilhados entre partes do site. |
| RNF06 | Proteger o formulário contra spam. O mecanismo e seus critérios de aceitação ainda serão definidos. |
| RNF07 | Manter as credenciais de envio restritas ao servidor, sem expô-las ao navegador. |

## Pendências

- **Conteúdo dos cases:** definir o conteúdo final e a narrativa de cada projeto. Os itens de RF03 representam a base inicial.
- **Idiomas:** definir a abrangência da tradução, o idioma inicial e a forma de alternância. Traduzir navegação, apresentação, cases, formulário e mensagens de retorno, preservando a página atual ao alternar, foi proposto e ainda precisa de confirmação.
- **Mobile:** decidir se a simplificação afetará apenas a apresentação ou também incluirá versões resumidas dos textos.
- **Desempenho:** definir o significado de “carregado”, os dispositivos, a conexão e o procedimento de medição para verificar RNF04.
- **Acessibilidade:** definir os critérios de aceitação, incluindo navegação por teclado, contraste, descrição de imagens e preferência por movimento reduzido.
- **Compatibilidade:** definir os navegadores e tamanhos de tela utilizados na validação.

A base escolhida usa Next.js, React, TypeScript e Tailwind, com GSAP e Motion para animações. Lenis e Three.js são opções a avaliar conforme as referências e os protótipos. Manter cores centralizadas em tokens, tipografia em arquivo próprio e componentes reutilizáveis.
