# Verificação preliminar de movimento — v1

Em 4 de dezembro de 2026, a página de produção local foi aberta no Aside Browser e rolada programaticamente pelo trecho da vitrine durante 1,4 s. Foram registrados os intervalos de `requestAnimationFrame`.

| Janela testada | Frames | Média | Mediana | P95 |
| --- | ---: | ---: | ---: | ---: |
| Desktop, 1280 × 800 | 168 | 120 fps | 8,3 ms | 9,1 ms |
| Largura mobile, 390 × 844 | 168 | 120 fps | 8,3 ms | 8,8 ms |

O navegador deste computador atualiza a 120 Hz. A medição mostra que o protótipo ficou acima da meta de 60 fps **nesse ambiente**, mas a janela mobile foi simulada no mesmo computador, não medida em um telefone real. Antes de publicar, repetir a inspeção em aparelhos móveis e com a página preenchida por imagens reais. Também medir separadamente o carregamento com rede limitada para verificar a meta de cinco segundos.
