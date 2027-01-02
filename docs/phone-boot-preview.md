# Prévia do acendimento do iPhone

Prévia implementada em `feature/projetosApp`, aguardando avaliação visual. A persistência por navegador foi escolhida por Micael.

No servidor de desenvolvimento, abra [a prévia desde Sobre mim](http://127.0.0.1:3000/?hello=1#sobre) e role até Projetos. Recarregar esse endereço permite rever a estreia sem alterar a preferência salva. Use [a raiz](http://127.0.0.1:3000/) para testar o comportamento normal.

## Comparação visual

| Aspecto | Antes da mudança | Referência escolhida | Adaptação |
| --- | --- | --- | --- |
| Tela durante o giro | Wallpaper azul e ícones de projetos visíveis desde o primeiro quadro frontal. | O [Apple Hello Effect](https://21st.dev/@ncdai/components/apple-hello-effect) escreve “hello” em traço contínuo sobre um fundo simples. | Começar com OLED preto. Mostrar a marca da Apple no primeiro trecho visível; revelar “hello” perto do fim do giro, dentro da projeção da tela. |
| Material do lettering | Não há lettering na tela do dispositivo. | O componente fornecido usa SVG com `pathLength` animado e traço sólido; o efeito de vidro não faz parte do componente. | Usar os caminhos do “hello” fornecidos pelo usuário e testar traço translúcido, borda luminosa discreta e refração suave, sem mudar a silhueta do lettering. |
| Continuidade | O giro termina com a vitrine já ligada. | A escrita tem duração própria. | Reservar um pequeno trecho de rolagem após o “hello” para o fade do preto à vitrine existente. Não prender a rolagem enquanto a escrita termina. |
| Navegação | A tabBar desaparece na seção do iPhone e volta na Trajetória. | A referência é apenas o lettering. | Preservar esse comportamento e a abertura atual dos projetos. |

## Comportamento da prévia

1. **Primeira chegada:** OLED preto → Apple branca com fade curto → “hello” desenhado perto do fim do giro → rolagem adicional acende a vitrine por fade. A escrita permanece confinada ao OLED e acompanha a projeção 3D.
2. **Visitas seguintes no mesmo navegador:** OLED preto durante o giro → fade para a vitrine no mesmo trecho final; sem marca nem “hello”.
3. **Persistência:** gravar a conclusão em `localStorage` somente quando a vitrine tiver acendido. Se a pessoa sair antes, a sequência completa continua disponível na próxima visita.
4. No celular, o acendimento acompanha a rolagem sem giro 3D. Com movimento reduzido ou em telas de celular com menos de 510 px de altura, a vitrine aparece diretamente. O foco por teclado leva aos apps com a tela acesa.

## Integração

O alias `@/*` aponta para `src/*`. Assim, `src/components/ui` guarda os componentes reutilizáveis e permite os imports do exemplo. O projeto já inclui Motion, TypeScript e Tailwind em `src/app/globals.css`. Para configurar a CLI do shadcn futuramente, execute `npx shadcn@latest init` na raiz e escolha `@/components/ui` e a folha global indicada.

O SVG do “hello” usa o traçado fornecido por Micael, de Chánh Đại (@ncdai). Na tela, a borda clara, o gradiente e o reflexo superior simulam vidro. A escrita termina mesmo quando a rolagem para. A rolagem seguinte controla o fade. Os estilos do aparelho ficam em `src/app/previa/phone.css`.

Com o servidor ativo, rode `node --test tests/browser/phone-boot.test.mjs`. A variável `BOOT_CAPTURES` aceita uma pasta para as capturas dos quatro estados.
