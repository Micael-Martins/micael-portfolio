# Micael Martins · Desenvolvedor iOS

[Ver o portfólio](https://micael-martins.github.io/micael-portfolio/) · [Rever a abertura](https://micael-martins.github.io/micael-portfolio/?intro=1) · [Abrir o acervo](https://micael-martins.github.io/micael-portfolio/#acervo) · [Acompanhar publicações](https://github.com/Micael-Martins/micael-portfolio/actions/workflows/pages.yml)

A branch padrão `main` guarda a versão publicada. A branch `develop` integra as próximas alterações.

Portfólio bilíngue de aplicativos para iPhone, iPad e outras plataformas. O acervo reúne Flipp!, YADDA, Choice Chamber, Game Stack, Amparo e TaskFlow. Cada app tem um link direto, uma descrição e o relato da contribuição de Micael. A galeria usa capturas quando disponíveis. Amparo usa uma ilustração e aguarda material público confirmado.

## Começar em uma cópia nova

Use Node.js 24 e npm. Os testes e a exportação importam o catálogo TypeScript diretamente no Node.

```sh
git clone https://github.com/Micael-Martins/micael-portfolio.git
cd micael-portfolio
git switch develop
npm ci
npm run dev
```

Abra [localhost:3000/previa](http://localhost:3000/previa). No desenvolvimento, `/` ainda mostra o protótipo anterior. O GitHub Pages exibe a versão iOS na raiz do site. O mesmo componente mantém as duas versões iOS em sincronia.

## Adicionar um projeto

O [catálogo](src/app/previa/catalog.ts) controla os dados, a ordem do acervo, a seleção da Hero, os destaques e os vínculos da trajetória. O acervo deriva os filtros e as contagens dos registros.

1. Coloque ícone e capturas em [public/previa](public/previa). Use nomes simples e respeite maiúsculas e minúsculas. Só inclua mídia que possa ser publicada.
2. Em `entries`, duplique um registro próximo do novo app. Use o exemplo abaixo como modelo e substitua os textos. A posição na lista define a ordem no acervo.
3. Escolha um `id` único e estável. Letras minúsculas, números e hífens são aceitos. O endereço `#app-meu-app` depende dele. Mudar um ID quebra links compartilhados.
4. Para associar o app a uma etapa da trajetória, acrescente o ID ao campo `projectIds` de um item de `events`. Revise o texto e a data nos dois idiomas.
5. Rode as verificações e abra o link direto. Confira os idiomas, filtros, imagens, navegação por teclado e tela pequena.

```ts
{
  id: 'meu-app',
  name: 'Meu App',
  year: 2026,
  groups: ['iOS'],
  tech: 'SwiftUI · SwiftData',
  color: '#a8dcff',
  symbol: Shapes,
  summary: ['O que o app faz.', 'What the app does.'],
  contribution: ['O que desenvolvi.', 'What I built.'],
},
```

| Campo ou seleção | Como editar |
| --- | --- |
| `summary`, `contribution` | Primeiro português, depois inglês. Use `techEn` se a linha de tecnologias precisar de tradução. |
| `groups` | Escolha uma ou mais plataformas. Para criar uma categoria nova, amplie o tipo `Project['groups']`. |
| `icon`, `screens` | Nome do arquivo e lista ordenada de imagens. Omita o que faltar. O componente usa o ícone ou o símbolo Lucide como alternativa. Use `wide: true` para capturas horizontais. |
| `url`, `team` | Link HTTPS da loja, repositório ou demo e créditos confirmados. Ambos são opcionais. |
| `heroProjects` | Selecione três IDs com ícones usando `withIcon`. A composição e as animações têm três posições. |
| `featuredProjects` | Escolha os projetos com ícone e pelo menos três capturas. A pilha mostra as três primeiras e a galeria abre a sequência completa. |

## Onde trabalhar

| Arquivo | Responsabilidade |
| --- | --- |
| [portfolio.tsx](src/app/previa/portfolio.tsx) | Navegação, idiomas, perfil, tecnologias, trajetória e contatos |
| [gallery.tsx](src/app/previa/gallery.tsx) | Destaques, acervo, filtros, diálogos e links como [Flipp!](https://micael-martins.github.io/micael-portfolio/#app-flipp) |
| [intro.tsx](src/app/previa/intro.tsx) e [orb-animation.js](src/app/previa/orb-animation.js) | Carregamento adaptativo, transformação em orbe e chegada do M |
| [intro-sound.ts](src/app/previa/intro-sound.ts) | Web Audio, amostras e sequências musicais |
| [motion.ts](src/app/previa/motion.ts), [color-trail.ts](src/app/previa/color-trail.ts) e [preview.css](src/app/previa/preview.css) | Rolagem, rastro líquido, estilos e responsividade |
| [Decisões](docs/previa-ios.md) e [fontes do conteúdo](docs/conteudo-previa-ios.md) | Histórico de design, materiais disponíveis e pendências |

A abertura toca uma vez por sessão. Use `?intro=1` para repetir, ou “Pular abertura” e Esc para entrar direto. Links internos e movimento reduzido pulam a introdução. O site tenta iniciar com som e respeita o bloqueio de reprodução do navegador. Se o navegador bloquear o áudio automático, a primeira interação libera o som. A abertura oferece apenas “Pular abertura”. O controle de áudio fica no cabeçalho, disponível após entrar no site, e silencia a página até a recarga.

Para testar os detalhes sonoros, pressione as cinco tecnologias diferentes em qualquer ordem e experimente três ou cinco cliques rápidos no M. Os links de apps da trajetória também respondem ao foco do teclado. As gravações adaptadas de Button Sounds têm [licença MIT](public/previa/audio/LICENSE.txt). A fonte Manrope acompanha a [licença OFL](public/previa/OFL.txt).

## Verificar e publicar

```sh
npm run lint
npm test
npm run build:pages
```

Os testes cobrem o catálogo, a sequência do orbe e o protótipo original. O [build do Pages](scripts/build-pages.mjs) usa um diretório temporário e recria `out/pages`. Pode rodar ao lado do servidor de desenvolvimento. O comando `npm run build` gera o build Next.js convencional e compartilha `.next` com o servidor local. Pare esse servidor antes de usá-lo.

Para inspecionar a exportação na raiz de um servidor local com Python 3, rode os comandos abaixo e abra [localhost:8080](http://localhost:8080/).

```sh
PAGES_BASE_PATH='' npm run build:pages
python3 -m http.server 8080 --bind 127.0.0.1 --directory out/pages
```

**A publicação pública acompanha a branch `main`.** Use branches `codex/nome-da-alteracao` para cada mudança, integre o trabalho em `develop` e promova a versão revisada para `main` por pull request. A `develop` reúne o trabalho em andamento e executa verificações sem publicar. Pull requests para ambas as branches também executam verificações. Ao integrar em `main`, o [workflow](.github/workflows/pages.yml) instala as dependências do lockfile, executa lint e testes, exporta o site e publica o artefato pelo GitHub Pages. Em caso de falha, consulte o primeiro passo com erro em Actions. Para desfazer uma mudança publicada, reverta o commit em uma nova alteração e integre em `main`.

O caminho público padrão é `/micael-portfolio`. Em Actions ele acompanha o nome do repositório. Para novos arquivos estáticos fora do catálogo, atualize a lista de recursos em `scripts/build-pages.mjs` e use [asset](src/app/previa/asset.ts) para construir a URL. A hospedagem é estática e não executa APIs ou código de servidor em tempo de requisição.
