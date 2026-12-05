# Melhorias do protótipo

Atualizado em 5 de dezembro de 2026 a partir da conversa de avaliação da primeira implementação.

## Situação atual e objetivo

Micael avaliou o protótipo em aproximadamente 2/10 e afirmou que ele está muito distante da versão desejada. A presença das seções e o funcionamento das rotas representam uma base técnica. A avaliação visual e a experiência de movimento continuam pendentes de revisão com o usuário.

A próxima rodada deverá aproximar composição, proporção, ritmo, profundidade e continuidade das referências escolhidas. Substituir placeholders por conteúdo real, isoladamente, será insuficiente para alcançar esse objetivo.

## Correções solicitadas

| Parte | Feedback e direção confirmada | Material e próxima decisão |
| --- | --- | --- |
| Navegação | O modelo atual da tab bar foi rejeitado. Usar a referência RandomLetterSwap para o efeito nos textos. | [Registro](referencias-visuais.md). Falta o código base de RandomLetterSwap. A forma final da barra continua em estudo. |
| Hero | Ocupar a primeira tela inteira. A área da fotografia deve conter apenas a foto, removendo a marca repetida nesse espaço. | A composição final entre nome, descrição e foto ainda será estudada. |
| Sobre mim | Posicionar logo abaixo da hero. O usuário gostou da animação de texto da referência Jack. | Estudar a revelação de opacidade por caractere vinculada à rolagem. |
| Tecnologias | A apresentação atual não agradou e apenas parte dos itens respondia. Todos os itens visíveis precisam oferecer interação coerente. | Preservar ícones monocromáticos e acesso às informações de experiência, capacidade e projetos. Rever o desenho da faixa e sua posição em relação ao Sobre mim. |
| Vitrine mobile | O resultado atual está totalmente distante da intenção. | A ideia de home de aplicativos continua relevante. Validar em prévia mobile a relação com a nova animação do iPhone. |
| Dispositivo | Adaptar para iPhone a animação escolhida cuja demonstração usa iPad. | [ContainerScroll](inspirações/container-scroll-animation.md) e [estudo YADDA](inspirações/yadda-site-estudo.md). |
| Abertura de projeto | Ao centralizar o iPhone, revelar os ícones. O clique abre um app dentro dele e depois expande a apresentação para toda a janela do site. | O fade simples da implementação atual deverá evoluir para essa sequência contínua. O retorno ainda requer definição. |
| Trajetória | Criar um mapa conectado com linha vertical e pontos representando as etapas. | Preservar ordenação do mais recente no topo ao mais antigo embaixo. Textos e datas continuam provisórios. |
| Contato | Considerado aceitável pelo usuário. | Aproveitar a composição como base, preencher dados reais quando disponíveis. |

## Preferências de estilização aprendidas

O prompt do portfólio Jack foi fornecido para estudo. Micael destacou a hero de tela inteira, as animações do Sobre mim e principalmente a seção de serviços. Essa seção combina tipografia de grande escala, espaçamento generoso, divisórias, hierarquia de número/título/descrição e entradas graduais. Guardar essa composição como repertório para adaptar conteúdo existente. A inclusão de uma seção de serviços no portfólio ainda depende de decisão do usuário.

O texto do Sobre mim dessa referência ganha opacidade caractere por caractere conforme o progresso da rolagem. A preferência confirmada é a animação. Paleta escura, fontes, gradientes, imagens 3D decorativas, efeito magnético, serviços e cards empilhados do exemplo continuam sendo características da referência que precisam de escolhas específicas antes de aplicação.

O YADDA ajuda a entender a continuidade entre um aparelho e diferentes momentos da página. Seu uso de 3D é uma possibilidade técnica a avaliar para o percurso do iPhone. O giro completo do iPad e a troca de tela enquanto ele está de costas pertencem ao exemplo estudado e ainda precisam de escolha para o portfólio.

## Como receber referências e validar a interpretação

O usuário pode fornecer prompts de bibliotecas, código, links, prints, gravações e descrições em linguagem comum. Cabe à implementação traduzir a intenção em proporção, posição, sobreposição, sequência e comportamento responsivo. Para cada referência, registrar o aspecto escolhido, o destino no portfólio e as partes ainda indefinidas.

Trabalhar por elemento ou sequência visual com prévias que o usuário possa experimentar. O usuário deve poder corrigir a interpretação antes da expansão para a página inteira. Código compilando, rotas funcionando e medições de frames complementam a avaliação visual feita com ele.

As duas mensagens com transcrição defeituosa e sua interpretação foram descartadas a pedido do usuário. Usar a explicação posterior em quatro itens sobre iPad, iPhone, ícones e expansão.

## Pendências antes da próxima implementação

- Obter a implementação de RandomLetterSwap e definir a forma da tab bar.
- Compor a primeira tela com fotografia e sem a marca repetida sobre ela.
- Confirmar a posição das tecnologias, considerando Sobre mim imediatamente após a hero.
- Preparar prévia do percurso do iPhone, distinguindo o movimento escolhido de ContainerScroll das possibilidades 3D mostradas pelo YADDA.
- Definir retorno da apresentação do projeto à vitrine e comportamento correspondente em telas pequenas.
- Validar o mapa da trajetória com linha vertical e etapas conectadas.
- Retomar as metas de desempenho e acessibilidade com a nova composição, imagens e dispositivo, incluindo testes em telefone real.

## Materiais preservados

- [Referências visuais e escolhas](referencias-visuais.md).
- [Prompt completo de Jack](inspirações/jack-3d-creator-prompt.md).
- [Wrapper e prompt RandomLetterSwap](inspirações/random-letter-swap-nav.md).
- [Prompt e código ContainerScroll](inspirações/container-scroll-animation.md).
- [Histórico e engenharia reversa do YADDA](inspirações/yadda-site-estudo.md).
