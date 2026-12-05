# Design system da v1

Após a avaliação de 5 de dezembro de 2026, o visual da v1 requer revisão significativa. A nota aproximada foi 2/10. Os tokens e componentes atuais dão suporte à edição, enquanto a composição e as interações precisam seguir as [melhorias registradas](../instrucoesProjeto/melhorias-do-prototipo.md).

Os valores visuais desta versão são provisórios. Ajuste cores e dimensões comuns em `src/styles/tokens.css` e tipografia em `src/styles/typography.css`; as classes utilitárias do Tailwind usam esses valores semânticos. A marca MI preserva o desenho do estudo aprovado, enquanto seu uso na hero e na vitrine ainda pode evoluir.

O movimento está dividido por responsabilidade: animações predefinidas da assinatura e da faixa de tecnologias em CSS, dispositivo vinculado à rolagem em GSAP/ScrollTrigger, e entradas e fades de interface em Motion. Respeitar `prefers-reduced-motion` em cada componente novo.
