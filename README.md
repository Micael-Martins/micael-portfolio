# Portfólio de Micael Martins

Projeto Next.js em desenvolvimento. A branch `develop` contém a implementação inicial. A versão iOS em avaliação está isolada em `/previa`, sem substituir a home.

## Executar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000/previa` para a versão iOS. `?intro=1` repete a abertura com nome, orbe e M. A abertura aparece automaticamente na primeira visita da sessão e pode ser pulada. A home em `/` continua disponível.

## Como funciona

- `src/app/previa` reúne a página iOS, seis projetos, galeria, conteúdo bilíngue, movimento, rastro líquido e abertura.
- `public/previa` guarda os recursos visuais usados nessa rota. O retrato em uso é `retrato-barba.png`.
- `src/app` e `src/components` também contêm a versão inicial da home e rotas de projetos.
- `docs/previa-ios.md` registra decisões, fontes e limitações da prévia.
- `docs/conteudo-previa-ios.md` registra as fontes do perfil e da trajetória.
- `instrucoesProjeto/` preserva as instruções e referências originais.

Os projetos exibidos são Flipp!, YADDA, Choice Chamber, Game Stack, Amparo e TaskFlow. A prévia ainda depende de avaliação antes de ser integrada à home. Não há publicação automática.

## Verificar

```bash
npm test
npm run lint
npm run build
```

A interface oferece navegação por teclado e alternativa para movimento reduzido. O teste da abertura está em `tests/previa-orb.test.mjs`.
