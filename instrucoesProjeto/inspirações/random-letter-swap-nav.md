# Random Letter Swap Nav

Prompt e wrapper recebidos do usuário em 5 de dezembro de 2026, a partir de 21st.dev. Os escapes de formatação foram removidos para facilitar leitura. O efeito de troca de letras foi selecionado para a navegação. A implementação base `random-letter-swap.tsx` ainda precisa ser obtida.

## Prompt fornecido

You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles.
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:

### m-random-letter-swap-1.tsx

```tsx
"use client";

import { RandomLetterSwap } from "@/components/ui/random-letter-swap";

const links = ["Home", "Work", "About", "Blog", "Contact"];

export default function RandomLetterSwapNav() {
  return (
    <div className="flex min-h-50 items-center justify-center px-6">
      <nav className="flex items-center gap-8">
        {links.map((link) => (
          <RandomLetterSwap
            className="cursor-pointer font-medium text-muted-foreground text-sm hover:text-foreground"
            key={link}
            label={link}
            staggerDuration={0.025}
            transition={{ duration: 0.6, type: "spring" }}
          />
        ))}
      </nav>
    </div>
  );
}
```

### demo.tsx

```tsx
import RandomLetterSwapNav from "@/components/ui/m-random-letter-swap-1";

export default function Default() {
  return <RandomLetterSwapNav />;
}
```

## Integração futura

Usar `src/components/ui` conforme o alias existente. Adaptar cores ao design system e rótulos/destinos às seções reais. O wrapper é uma demonstração visual. A navegação final precisa de links semânticos, foco e movimento reduzido, com o efeito original preservado após inspeção do componente base.
