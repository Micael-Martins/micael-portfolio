# Prévia iOS · 14 de dezembro de 2026

Estudo em /previa, sem integração à home e sem publicação. A instrução mais recente prioriza a página e os projetos iOS. A sessão de origem confirmou Astra 6.3 em esforço alto. A direção ainda depende de avaliação visual.

## Comparação antes da implementação

Inspeção no Safari, janela de aproximadamente 1324 × 772 pontos. No protótipo a palavra Martins quase toca a área vazia do retrato. O texto está muito apertado, a profissão fica longe do título e o menu sai de cena. No código, a MI é revelada por recorte horizontal, o Sobre vai de 72% a 100% de opacidade e a troca de rota apaga a página inteira.

- M01. O estudo local desenha o contorno do M com ponta móvel, desacelera na diagonal e solta o I depois de uma pausa. Manter o gesto no canto sem bloquear a página ou encadear letras da esquerda para a direita.
- M02. Em [Lando Norris](https://landonorris.com) os controles ocupam os cantos e o centro fica livre para a cena em camadas. Reservar o topo para navegação compacta, com foco e seleção visíveis. A interação interna do menu e a mola original de RandomLetterSwap não foram verificadas. Usar rolagem vertical de glifos em ordem aleatória apenas na interação.
- M03. O Jack fornecido usa contraste de 20% a 100% por caractere. Aumentar o intervalo e vincular a leitura aos dois sentidos da rolagem.
- M04. A [Arquiteteia](https://arquiteteia.com) ocupa a área inteira com fotografia em movimento, com o nome atravessando a largura e pequenos controles nos extremos. A [MANA](https://en.manayerbamate.com) isola a lata central entre ilustrações laterais e separa o controle de produto. No Lando o capacete e o retrato compartilham o mesmo eixo. Explorar uma única cena com retrato, nome e ícones reais em planos distintos. Transferir a perspectiva para as telas no percurso de projetos. A [tipografia cinética](https://lovable.dev/guides/website-design-trends-2026) será uma resposta à rolagem. São observações de composição e hipóteses de movimento, sem medição das curvas dos sites.
- M05. Substituir a faixa repetida por um conjunto único de controles com exemplos de uso e projeto associado. M06 fica fora do estudo de reprodução de componentes. Usar links diretos nos perfis.

## Teste visual de 14/12
Antes da alteração, em 635 × 854, o recorte de estúdio cobre parte da profissão e do acesso aos projetos. Para preservar a composição central em camadas observada em Lando, separar a legenda do retrato no celular. O seletor de Swift só substitui um parágrafo longo. Adaptar a seleção compacta de Sobra e AW Media com indicador móvel e expansão por toque. No mapa vertical, a linha de 2026 abre apenas YADDA e etapas sem apps voltam ao Sobre. Usar os ícones como destinos independentes, mantendo a hierarquia de Rishi.

## Integração da abertura do orbe · 14/12/2026

A prévia local em `6790` recebeu a abertura criada em `feeb`. Ambos partem de `540b67c`. Os arquivos de origem estavam fora do histórico de commits. A integração foi feita por cópia e adaptação na rota isolada, sem alterar a página principal, o worktree de origem ou o GitHub. Esta seção substitui a hipótese M01 para a prévia.

- [Página](../src/app/previa/page.tsx) e [controle da abertura](../src/app/previa/intro.tsx) usam a chave de sessão `previa-orbe-v1`, separada da home. A visita direta a uma seção interna pula a abertura. A rota aceita `#inicio` e o parâmetro `?intro=1` permite rever a animação. A preferência de movimento reduzido prevalece.
- [Animação](../src/app/previa/orb-animation.js) preserva a escrita do nome, a transformação em orbe e o M que se acomoda e sobe. Duração nominal de 7,33 s, com espera pelo carregamento e limite de segurança de 15 s. O [M do cabeçalho](../src/app/previa/header-mark.tsx) substitui a assinatura desenhada. O código anterior de assinatura segue guardado sem uso.
- A [prévia](../src/app/previa/portfolio.tsx) conserva o retrato com barba ampliado, as abas de tecnologias, os seis projetos e a trajetória. O [rastro líquido](../src/app/previa/color-trail.ts) espera a liberação da página e começa a se retrair após três segundos.
- Verificação no navegador de desktop em 1280 × 720. Conferidos nome, orbe, deslocamento do M, destino no cabeçalho, retorno na mesma sessão, botão de pular por clique e Enter. TypeScript, ESLint e o [teste automatizado](../tests/previa-orb.test.mjs) passaram. O teste usa um canvas simulado e verifica espera, conclusão e cancelamento. Em 390 × 844, conferidos o nome e o M final no cabeçalho. Os oito testes de npm test passaram. A conferência visual com movimento reduzido continua pendente.

Para revisar, abrir [a sequência completa](http://127.0.0.1:3287/previa?intro=1) ou [a prévia normal](http://127.0.0.1:3287/previa).
