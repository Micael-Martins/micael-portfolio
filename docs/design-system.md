# Design system da v1

Os valores visuais desta versão são provisórios. Ajuste cores e dimensões comuns em `src/styles/tokens.css` e tipografia em `src/styles/typography.css`; as classes utilitárias do Tailwind usam esses valores semânticos. A marca MI preserva o desenho do estudo aprovado, enquanto seu uso na hero e na vitrine ainda pode evoluir.

O movimento está dividido por responsabilidade: animações predefinidas da assinatura e da faixa de tecnologias em CSS, dispositivo vinculado à rolagem em GSAP/ScrollTrigger, e entradas e fades de interface em Motion. Respeitar `prefers-reduced-motion` em cada componente novo.
