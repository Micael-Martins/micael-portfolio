# Memória do projeto Portfólio

Atualizada em 14 de dezembro de 2026 após recuperação do repositório `Micael-Martins/micael-portfolio`, branch `develop`. Fontes principais: `instrucoesProjeto/`, `docs/` e conversas anteriores sobre a criação do site. Este resumo orienta a leitura; os documentos originais preservam os detalhes e o código das referências.

## Objetivo e critério de sucesso

- Construir um portfólio pessoal de Micael Martins com foco em desenvolvimento mobile, projetos, trajetória e contato. A identidade deve comunicar precisão, qualidade, juventude e interesse por UI/UX.
- O site precisa ter personalidade, acabamento visual e interações cuidadosas. O usuário rejeita o aspecto de template genérico produzido por IA.
- O portfólio é o produto principal. Uma conversa anterior definiu a proporção aproximada de 60% de atenção ao site e 40% ao aprendizado de Engenharia de IA aplicada. Isso não autoriza adicionar tecnologia de IA à interface sem benefício concreto.
- O usuário quer entender as decisões e aprender tópicos de Engenharia de IA durante o processo. Não deseja estudar backend dedicado, treinamento de modelos ou infraestrutura complexa neste projeto.
- A primeira implementação foi avaliada em aproximadamente 2/10. A existência de seções, rotas, build e medições técnicas representa apenas uma base. O aceite visual depende de comparação com as referências e avaliação do usuário.
- Em 14 de dezembro de 2026, Micael confirmou que o uso de textos, projetos e dados pessoais provisórios foi intencional. A prioridade atual é acertar a experiência visual e o nível de motion antes de preencher o conteúdo real. O perfil profissional vazio não bloqueia essa etapa.
- O problema recorrente relatado por Micael é a distância entre as referências entregues, inclusive o site de Lando Norris, e as implementações produzidas: o resultado tem ficado visualmente e em movimento muito abaixo da qualidade desejada. A próxima rodada deve demonstrar fidelidade de composição, ritmo, continuidade e resposta às interações em prévias que ele possa avaliar.
- Micael pediu que a próxima implementação visual use um modelo mais potente. Antes de implementar, quer uma comparação visual do protótipo com as referências. A possibilidade de o modelo anterior ter limitado a qualidade é uma hipótese, ainda não uma causa comprovada.
- Na próxima rodada, Micael quer priorizar as microinterações e o motion das referências registradas. O percurso principal do iPhone e seu possível modelo 3D ficam para outra etapa. O escopo e os critérios estão em `docs/plano-motion-proxima-rodada.md`.

## Direção visual e referências

- Base profissional e limpa com expressão visual, surpresa e movimento fluido. Evitar brutalismo, floral, excesso de neon, visual editorial de revista, landing page estática e combinações tecnológicas rejeitadas em `instrucoesProjeto/direcao-criativa-inicial.md`.
- A referência principal para a hierarquia da v1 é o portfólio de Rishi Thakor: apresentação, trabalhos, trajetória e contato. Não adaptar a carta e as portas.
- A assinatura **MI** é a hipótese de marca mais desenvolvida. O I pode representar um celular de lado e se transformar no dispositivo da vitrine. O estudo de forma e movimento da assinatura em `exploracoes/marca-mi-motion/assinatura-mi-referencia.html` foi aprovado como referência; a aplicação na abertura e no site permanece aberta.
- A hero deve ocupar a primeira tela inteira, com foto pessoal em área dedicada e sem monograma repetido sobre a fotografia. A seção Sobre mim vem imediatamente depois, com estudo da revelação de opacidade por caractere ligada à rolagem da referência Jack.
- A composição da seção de serviços de Jack interessa por escala tipográfica, respiro, divisórias, hierarquia e entradas graduais. Não há decisão de incluir uma seção de serviços nem de adotar paleta, fontes e imagens do exemplo.
- Para a navegação, o modelo anterior de tab bar foi rejeitado. A tab bar superior de Sobra e AW Media e o efeito Random Letter Swap são referências. O componente base desse último ainda precisa ser obtido; o formato final da barra está em estudo.
- Para o movimento, estudar a suavidade de Sobra e Verteal, as reações à rolagem de AW Media, a entrada da marca de Julien Pianetti, a abertura de Van Lent e as interações de Lando Norris. Os aspectos escolhidos de cada site estão em `instrucoesProjeto/inspirações/README.md`.

## Fluxo desejado

1. Abertura suave com a assinatura MI e revelação da hero. A sequência tipográfica e a duração continuam em estudo. A proposta anterior era exibir a abertura na primeira visita da sessão e oferecer movimento reduzido.
2. Hero de tela inteira, Sobre mim e tecnologias. A faixa de tecnologias atual foi rejeitada; todos os itens visíveis devem ter interação coerente por mouse, toque e teclado.
3. O elemento de celular mantém continuidade visual da apresentação até a vitrine. O iPhone se centraliza e então revela os projetos como ícones de apps. ContainerScroll é a referência escolhida para adaptar o movimento demonstrado com iPad. YADDA é estudo de continuidade espacial e possível 3D; giro completo e materiais ainda não foram escolhidos.
4. Selecionar um ícone abre o app dentro do iPhone e expande a apresentação do projeto para a janela inteira. O fade simples do protótipo foi rejeitado. Cada case deve poder ter narrativa e composição próprias. O retorno à vitrine e a adaptação para celular estão em aberto.
5. Trajetória como mapa com linha vertical e pontos, do evento mais recente no topo ao mais antigo embaixo. Dados reais ainda pendentes.
6. Chamada para contato e rodapé. A composição de contato atual foi considerada aceitável. “Veja meu trabalho” deve retornar à vitrine na mesma página. Os links LinkedIn e GitHub têm a referência Social Highlight Cards, sem adoção automática de neon.

## Produto e implementação

- Requisitos funcionais incluem cases personalizados, seção Sobre mim, português e inglês, contato por formulário e e-mail, acesso a LinkedIn e GitHub. O formulário requer validação, estados claros, preservação do texto em caso de falha e envio pelo servidor. O conteúdo final e várias decisões de tradução e contato estão pendentes.
- Uma aplicação modular em Next.js, React, TypeScript e Tailwind. A v1 usa GSAP e Motion. Lenis e Three.js são opções condicionadas a protótipos. Cores e tipografia devem permanecer em tokens editáveis.
- A experiência mobile deve ser própria, legível e confortável ao toque. Movimento reduzido, teclado, desempenho e carregamento precisam de validação. A medição de frames da v1 foi apenas em computador, com largura mobile simulada; não comprova desempenho em telefone real.
- Trabalhar por elemento ou sequência visual com prévias experimentáveis. Registrar para cada referência o aspecto escolhido, a aplicação proposta e o que ainda está indefinido. Validar a interpretação com Micael antes de expandir para a página inteira.

## Estado dos materiais

- O repositório no GitHub continha site, código, estudos de movimento e MDs detalhados. Esses arquivos foram restaurados nesta pasta em 14 de dezembro de 2026.
- Alguns MDs do repositório já estavam vazios: `docs/architecture.md`, `docs/professional-profile.md`, `docs/requirements.md` e o antigo `AGENTS.md`. Em 14 de dezembro de 2026, `docs/requirements.md` e `docs/architecture.md` foram preenchidos a partir dos documentos completos em `instrucoesProjeto/`; `AGENTS.md` recebeu as instruções permanentes. Apenas `docs/professional-profile.md` continua vazio por enquanto, de acordo com a prioridade de validar o visual antes do conteúdo pessoal.
- Os registros prioritários para a próxima revisão são `instrucoesProjeto/melhorias-do-prototipo.md`, `instrucoesProjeto/esqueleto-inicial-do-site.md`, `instrucoesProjeto/referencias-visuais.md`, `instrucoesProjeto/direcao-criativa-inicial.md` e `docs/acceptance-criteria.md`.
- As conversas consultadas ajudam a contextualizar objetivos e processo, mas o usuário indicou que os MDs e referências entregues ao projeto têm prioridade.


## Atualização aprovada em 14/12/2026 — performance e correções

- **Avaliação atual:** Micael descreveu o site como “muito legal”. A avaliação de 2/10 acima é histórica, da primeira versão. Preservar a composição e os efeitos atuais.
- **Fluxo permanente:** nova branch por funcionalidade e recomendação de nova conversa ao iniciar cada uma; trabalho já autorizado pode continuar na conversa atual.
- **Rodada autorizada:** elevar volume; vincular abertura ao carregamento real de recursos essenciais; disponibilizar o botão de som em sua posição habitual durante a abertura, com partículas simples discretas; otimizar fluidez preservando efeitos e qualidade visual.
- **Correções autorizadas da hero:** impedir retrato duplicado ao rolar (imagem enviada); fade de saída e retorno do M; reduzir aproximadamente 10% do espaço entre Micael e Martins.
- **Pendência explícita:** atualizar informações da Trajetória depois, em etapa própria. Não alterar textos ou datas agora.
- **Base:** origin/develop 36bb51f; checkout local 2d487a5 estava atrás da versão com áudio e retrato sentado. Ajustes em feature/performance-abertura, sem merge ou publicação automática.
- **Validação pendente:** aprovação da direção atual não constitui aceite antecipado destes ajustes de som, loading e movimento.
