# Revisão editorial para recrutamento mobile

Revisão de 30/12/2026. Perspectiva simulada de recrutador sênior avaliando um candidato a desenvolvimento mobile; não é uma avaliação de Micael como candidato sênior nem garantia de entrevista. Base: textos PT/EN do preview com visual de `feature/projetosApp` e trajetória aprovada. Leitura de código e conteúdo, sem validação visual nesta rodada e sem nova conferência dos repositórios dos aplicativos ou vagas externas.

## Parecer

Há informação suficiente para justificar uma entrevista inicial para uma posição júnior mobile com Swift, especialmente em uma equipe que valorize interfaces. A autoria integral do Flipp!, sua publicação e evolução, a participação específica em equipe e o trabalho no YADDA sustentam esse interesse. Para React Native, o conteúdo justifica uma conversa exploratória, mas a profundidade demonstrada é menor. Para Android nativo, não há evidência suficiente; React Native não comprova por si só experiência com Kotlin, Android SDK ou publicação no Google Play.

O problema principal não é ausência de experiências. É a diferença entre o que o visitante encontra na apresentação, no resumo do projeto e no case completo. A navegação também determina quais provas ele consegue acessar.

## Alterações aplicadas

- Hero: **Desenvolvedor Mobile / Mobile Developer**.
- Sobre mim: **Desenvolvo aplicativos mobile com Swift e React Native em Brasília.** / **I build mobile apps with Swift and React Native in Brasília.** Restante preservado.
- Título e descrição dos metadados da home e da prévia alinhados ao posicionamento mobile.
- Documentação de conteúdo alinhada. Menções a iOS, iPadOS e macOS nos projetos permanecem, pois identificam plataformas reais.

## Revisão por seção

| Seção | Evidência presente | Leitura para contratação e próximo ajuste sugerido |
| --- | --- | --- |
| Hero | Nome, função e Brasília | O novo título comunica o escopo. Sobre mim explicita Swift e React Native. O ícone Swift ainda sinaliza especialização Apple; uma troca visual é opcional e não foi implementada. |
| Sobre mim | Formação, Academy, interfaces e experiência de uso | Tom pessoal e profissional coerente. A frase final é uma assinatura útil. Swift e React Native agora têm visibilidade imediata. Há uma inconsistência temporal: Sobre mim diz que a graduação está em conclusão e o marco 2027 fala no passado por pedido editorial explícito. Antes de publicação, alinhar ambos ao estado que Micael confirmar; não inferir a conclusão efetiva apenas pela virada do ano. |
| Swift | SwiftUI, UIKit, SwiftData, Dynamic Type, AnyLayout | Bom nível de concretude: descreve aplicação, não apenas enumera ferramentas. Preserve os exemplos de acessibilidade e integração SwiftUI/UIKit. |
| Arquiteturas | MVVM no Amparo e Clean Architecture em macOS; exercícios MVC/VIPER | A distinção entre aplicação e exploração é positiva. A quantidade de padrões não deve substituir decisões concretas dos cases. Não elevar exercícios a experiência de produção. |
| Testes | Estudo de XCTest e Swift Testing e compartilhamento em vídeo | Transparente, mas ainda não demonstra uma regra testada em um app, cenário de erro ou integração à rotina da equipe. Acrescentar um exemplo real quando houver; não afirmar cobertura ou experiência de produção sem evidência. |
| React Native | TypeScript, Expo, componentes, navegação, dados e serviços; Game Stack e TaskFlow | Sustenta o posicionamento mobile, porém falta um case tão convincente quanto os de Swift: responsabilidade própria, decisão técnica, fluxo demonstrável e execução nas plataformas efetivamente testadas. |
| Python e Java | Retomada de estudos e experiência acadêmica | Não são desmoralizantes, mas têm peso semelhante às competências centrais na interface. Podem ficar como formação complementar em revisão futura. Não há motivo para fingir domínio ou removê-las automaticamente. |
| Trajetória | Formação, Academy, embaixadoria/Tech Day, freelancer | Cumpre a intenção aprovada de contar fases da vida. Manter narrativa humana; os detalhes técnicos ficam nos cases. Tech Day comunica autoria, mobilização e alcance concreto de mais de 600 alunos em cinco escolas particulares. Alcance não comprova mudança de carreira dos participantes. |
| Contato | LinkedIn e GitHub | Há um caminho para abordar Micael pelo LinkedIn, mas falta e-mail direto ou formulário nesta apresentação. Também não aparece currículo ou preferência de oportunidade/modalidade. E-mail é o ajuste mais útil para reduzir o esforço de contato; requer endereço e consentimento para exibi-lo. Currículo e disponibilidade são opcionais e precisam de informação real. |

## Revisão dos projetos

| Projeto | O que favorece contato | O que falta ou pode ficar mais claro |
| --- | --- | --- |
| Flipp! | Autoria integral, SwiftUI/SwiftData, ciclo de vida da sessão, publicação e atualizações 1.1/1.15 | O case detalhado é forte. O resumo do catálogo fala mais do programa e do comportamento do app que da responsabilidade ponta a ponta. Sugerir resumo centrado em autoria, interface, persistência e publicação, preservando a orientação recebida. Não acrescentar usuários ou retenção sem dados. |
| YADDA | Interface do Modo Escuta, componentes, requisitos, desempenho e inteligência local; App Store | Já existe resultado técnico: de cerca de 15–16 s para média de 1,5 s nos testes relatados por Micael. Acrescentar dispositivo, versão, cenários e forma de medição quando disponíveis. Não apresentá-lo como benchmark validado nem resultado de toda a base de usuários. O resumo genérico “Participei” subestima a autoria descrita no case. |
| Moody | Entidade UsageTime, ViewModel, visualizações diária/semanal e tratamento da meia-noite | Mostra raciocínio técnico concreto, além da interface. macOS é evidência complementar de Swift, não um aplicativo mobile. Evitar que ele seja a única ou principal prova ao apresentar o perfil mobile. |
| Orbeat | UIKit, jogabilidade, integração de anúncios e organização da equipe; autoria delimitada | Contribuições técnicas e colaboração bem separadas. Música é um diferencial pessoal secundário. Não atribuir a lógica de encerramento à versão final: o case já informa que ficou fora. |
| Game Stack | Registro de horas, persistência e integração com RAWG | Bom candidato a aprofundamento React Native. Descrever uma decisão real sobre dados/estado/erros e o fluxo que Micael implementou. Plataformas e publicação ainda não estão demonstradas pelo texto. |
| TaskFlow | Login, tarefas, Pomodoro, filtros e progresso | Mais específico que “participei do desenvolvimento”, mas ainda parece uma lista de telas. Detalhar uma interação entre estado, persistência e fluxo, com responsabilidade própria. Não inferir backend/autenticação implementados integralmente pela existência de uma tela de login. |
| Amparo | SwiftUI, MVVM, componentes, navegação e colaboração no Figma | Repositório informado por Micael: Velho Manager; histórico ainda pendente de conferência. Não preencher métricas, lançamento ou datas exatas por aproximação. |
| Choice Chamber | Projeto autoral e submissão ao Swift Student Challenge 2026 | Explicar a intenção e uma decisão interativa pode reforçar o case. Submissão não significa premiação. |

## Acesso às evidências

No código atual, os cases personalizados são acessados no percurso `?iphone=1`. A apresentação sem esse parâmetro utiliza a galeria com resumos do catálogo. Nesse percurso, Flipp! e YADDA perdem boa parte do detalhe sobre autoria e resultado.

Além disso, `AppHome` em `phone-projects.tsx` transforma em links somente os aplicativos com registro em `phone-cases.ts`. Os registros atuais são YADDA, Moody, Flipp! e Orbeat; os demais ícones são amostras sem abertura por esse caminho. Assim, as principais provas React Native não têm a mesma acessibilidade dentro da vitrine do iPhone. Trata-se de constatação pelo código, sem teste interativo de navegador nesta rodada. Não foi alterado o fluxo nesta implementação.

## Prioridades propostas, ainda não implementadas

1. Garantir que o visitante encontre os cases completos e os projetos React Native no percurso principal, sem depender de conhecer um parâmetro de URL.
2. Ajustar os resumos de Flipp! e YADDA para refletir as responsabilidades já demonstradas nos cases.
3. Dar a pelo menos um projeto React Native uma apresentação com autoria, decisão técnica e fluxo demonstrável. Confirmar as plataformas em que foi executado; não anunciar experiência Android nativa sem evidência.
4. Exibir um e-mail profissional, após Micael indicar qual pode ser publicado. Acrescentar objetivo/disponibilidade somente se desejado e confirmado.
5. Alinhar o estado da graduação antes de publicação e contextualizar a medição de desempenho do YADDA. Demonstrar um teste real quando houver material.

Não é necessário transformar a trajetória em lista de métricas, encher o site de palavras-chave ou enfraquecer o tom pessoal. A candidatura ganha força com evidências acessíveis, responsabilidade delimitada e coerência entre os textos.
