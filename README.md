# Portfólio de Micael Martins

Prévia navegável do portfólio, com direção visual em avaliação. Textos, projetos, foto, trajetória, métricas e contato marcados como provisórios serão substituídos com os dados finais.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. Para verificar a entrega, execute `npm test`, `npm run lint` e `npm run build`.

## Estrutura

- `src/app`: home e rotas pré-geradas de projetos.
- `src/components`: marca, navegação, tecnologias, vitrine, revelações e transição de rota.
- `src/content`: dados editáveis de projetos, tecnologias e trajetória.
- `src/styles/tokens.css`: cores e dimensões semânticas.
- `src/styles/typography.css`: escala e famílias tipográficas.

Tailwind CSS consome os tokens dos arquivos de estilo. A rolagem nativa alimenta a inclinação do dispositivo e a revelação do texto da seção Sobre mim com Motion. A abertura dos apps usa a Web Animations API antes de entrar na rota do projeto.

## Pendências de conteúdo

- Substituir foto e textos da apresentação.
- Informar tecnologias reais, experiência e número de projetos.
- Substituir os cases demonstrativos por projetos reais e suas imagens.
- Inserir datas e marcos da trajetória.
- Informar endereço profissional de e-mail e URL do LinkedIn.
- Completar tradução, formulário e cases personalizados em etapas futuras.
