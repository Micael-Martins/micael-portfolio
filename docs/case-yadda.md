# YADDA — fontes e decisões do case

A prévia abre em `/previa?iphone=1#app-yadda`. O case usa a navegação do iPhone e mantém a galeria da versão sem esse parâmetro.

| Afirmação | Fonte | Certeza |
| --- | --- | --- |
| App de CAA para iPad, criado em equipe na Apple Developer Academy da UCB | [App Store](https://apps.apple.com/br/app/yadda/id6828025204), README de [CAAapp](https://github.com/manoeltelesps/CAAapp) e Canaltech | Confirmada |
| Micael criou modelos de domínio em SwiftData e implementou as operações de categorias | CAAapp, 7537393c, 59fd0810 e 3825bf16 | Confirmada pelo histórico |
| Micael trabalhou nas sugestões contextuais, na inserção por arrasto e na criação de cartões a partir da conversa | CAAapp, commits 38a54b05, 6618964f e ede171bb | Confirmada pelo histórico |
| Micael sincronizou o blob com a paleta e ajustou a animação de retorno | CAAapp, b259806b e a1ae85e2 | Confirmada pelo histórico |
| Micael priorizou o carregamento inicial da prancha e trabalhou na paleta global | CAAapp, 53b1fe64 e 92aa5aff | Confirmada pelo histórico, sem métrica de ganho |
| O YADDA levou a equipe a Porto Alegre e foi um dos cinco projetos apresentados à imprensa | Relato de Micael, fotos na PUCRS, TechTudo e Canaltech | Confirmada. A seleção para apresentação não estabelece classificação ou título de prêmio |
| A turma reuniu 230 estudantes de cinco unidades | Canaltech, cobertura da formatura no Tecnopuc | Confirmada. O número descreve a turma inteira |

Os links de cobertura ficam em [yadda-press.ts](../src/app/previa/yadda-press.ts). O vídeo é do canal Barba Sou Eu. O Jornal do Comércio contextualiza o evento. As descrições dos links são resumos editoriais.

## Composição e interação

Nas aberturas de Orbeat e Flipp, o jogo circular e a tela vertical deixam bastante espaço horizontal. A prancha do YADDA é 4:3 e tem várias colunas coloridas. Reservamos 54% da grade do desktop para o iPad e empilhamos texto e prancha no celular. O fundo claro deixa o contraste dos pictogramas na própria tela. A barra de navegação, a faixa de tecnologias e as entradas durante a rolagem seguem o guia dos cases.

O [site do YADDA](https://github.com/manoeltelesps/yadda-site/tree/00ff770ee2847f50d31e6262344b164f46c69604) fornece ícone, prancha e tutorial. A frase falada segue a sequência de três botões do rodapé, com entrada em cascata e voz do navegador no idioma escolhido. A referência para o blob é ListeningBlob.swift e o grão de ListeningBlob.metal do app. A versão web adapta a forma e a paleta à rolagem.

As fotos de Micael na PUCRS, da equipe e do telão foram convertidas para WebP. O vídeo vertical da apresentação preserva o áudio e tem reprodução manual. Os originais ficam fora do export.

## Segunda rodada visual

O mosaico inclinado recupera os 36 pictogramas e as cores por classe de palavra do site. O iPad acompanha o ponteiro e a borda do blob varia com quatro ondas sobrepostas. A animação da malha colorida é independente do contorno. O tutorial começa sem som quando 40% da área entra na tela e pausa ao sair. Com movimento reduzido, o tutorial tem início manual e a abertura fica estática.

A prancha é uma demonstração com oito cartões, até doze escolhas e regras locais para os exemplos de conjugação. A fala depende das vozes do navegador. Confira “eu”, “querer”, “água” e “por favor”, apague a última palavra e acione “Falar”. As fotos da formatura podem ser ampliadas. Os créditos usam os quatro colegas listados no catálogo e encerram o case com a frase falada do site original.


## Autoria e performance confirmadas por Micael

Micael confirmou em relato oral que foi um dos principais responsáveis pelo front-end, incluindo componentes de pastas e detalhes visuais, e o principal responsável pela interface do Live Listen, com exceção do orbe. Também desenvolveu a transição entre a tela inicial e a sessão de escuta. O texto anterior dava destaque à animação do orbe de forma que podia sugerir autoria de sua criação. A descrição foi corrigida.

As contribuições centrais de performance incluem carregamento inicial, recarregamento após troca do número de colunas e respostas da inteligência local com Foundation Models (nome normalizado a partir da transcrição oral). Micael relatou redução de aproximadamente 15–16 segundos para média de 1,5 segundo, com respostas mais demoradas em 2–3 segundos. São medições pessoais relatadas pelo autor, sem protocolo de benchmark ou dispositivos registrados. O case apresenta esses valores como resultados dos testes dele.


Micael também confirmou participação efetiva na definição de requisitos funcionais, não funcionais e regras de negócio. Atuou como apoio técnico aos colegas na análise de problemas que sugestões de IA não resolviam. Os papéis de Product Owner e Scrum Master eram de outros integrantes. A menção ao Jira descreve a organização seguida por Micael, sem atribuir a ele gestão de Produto ou Scrum.

## Integração à base de projetos

Versão aprovada integrada à linha feature/projetosApp após validação da expansão pelo ícone na tela projetada do iPhone 3D, retorno ao mesmo ícone e reabertura por teclado. O case utiliza o fluxo compartilhado de phone-launch.tsx. O teste de integração exige WebGL e registra quando o navegador não permite validar o modelo. A rota de avaliação da vitrine continua sendo /previa?iphone=1#projetos.

Na verificação com o modelo carregado, o retorno por histórico podia restaurar a rolagem enquanto a renderização sob demanda ainda estava suspensa. O fechamento agora libera o estado ocupado, solicita um novo quadro do iPhone e espera esse quadro antes de restaurar o foco ao ícone. A verificação cobre fechar, reabrir pelo teclado e fechar com Escape.
