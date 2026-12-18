---
title: "Shopify Agentic custa US$ 0 por mês: script em Python pra comparar com o Basic"
slug: "shopify-agentic-custa-us-0-por-ms-script-em-python-pra-comparar-com-o-basic"
author: "Nuvem Dev"
source: "devto_python"
published: "Fri, 18 Dec 2026 12:11:17 +0000"
description: "A página de preços da Shopify em português tem um plano chamado Agentic: US$ 0 por mês, pensado para vender em canais de IA (ChatGPT, Perplexity, Copilot). S..."
keywords: "ticket, taxa, com, basic, shopify, por, planos, agentic"
generated: "2026-12-18T12:20:05.097054"
---

# Shopify Agentic custa US$ 0 por mês: script em Python pra comparar com o Basic

## Overview

A página de preços da Shopify em português tem um plano chamado Agentic: US$ 0 por mês, pensado para vender em canais de IA (ChatGPT, Perplexity, Copilot). Só paga quando vende. A taxa de cartão online é a mesma do Basic: 2,9% + US$ 0,30. Então o que muda é a mensalidade. Vamos medir isso em código, porque a taxa fixa de 30 centavos pesa em ticket baixo. O que a página diz (18/12/2026) Agentic: US$ 0/mês, taxa de cartão online a partir de 2,9% + 30¢ Basic: US$ 29/mês no anual, US$ 39 no mensal, mesma taxa 2,9% + 30¢ Grow: US$ 79 anual / US$ 105 mensal, taxa 2,7% + 30¢ Fonte: https://www.shopify.com/br/precos O script Salve como custo_shopify.py : #!/usr/bin/env python3 import sys TAXA_PCT , TAXA_FIXA = 0.029 , 0.30 PLANOS = { "Agentic" : 0.0 , "Basic anual" : 29.0 , "Basic mensal" : 39.0 } def custo ( plano , pedidos , ticket ) : fee = pedidos * ( ticket * TAXA_PCT + TAXA_FIXA ) return PLANOS [ plano ] + fee if __name__ == "__main__" : ticket = float ( sys . argv [ 1 ] ) if len ( sys . argv ) > 1 else 25.0 print ( f "ticket medio: US$ {ticket:.2f}" ) print ( f "{'pedidos/mes':>12} " + " " . join ( f "{p:>14}" for p in PLANOS ) ) for n in ( 1 , 5 , 10 , 30 , 100 ) : print ( f "{n:>12} " + " " . join ( f "{custo(p, n, ticket):>14.2f}" for p in PLANOS ) ) por_pedido = ticket * TAXA_PCT + TAXA_FIXA print ( f "taxa por pedido: US$ {por_pedido:.2f} ({por_pedido/ticket*100:.1f}% do ticket)" ) Rodando python3 custo_shopify.py 25 Saída real, que eu rodei: ticket medio: US$ 25.00 pedidos/mes Agentic Basic anual Basic mensal 1 1.03 30.02 40.02 5 5.13 34.12 44.12 10 10.25 39.25 49.25 30 30.75 59.75 69.75 100 102.50 131.50 141.50 taxa por pedido: US$ 1.03 (4.1% do ticket) Com ticket de US$ 10 a taxa por pedido vira US$ 0,59, ou 5,9% do valor. Roda com python3 custo_shopify.py 10 pra ver o seu caso. Como ler A diferença entre os planos é sempre a mensalidade: US$ 29 ou US$ 39 por mês. A taxa por pedido é igual. Em ticket baixo, os 30 centavos fixos dominam. Ticket alto dilui. O script não mede o que o Agentic entrega. A página o descreve como plano para canais de IA; o Basic traz loja completa, temas e domínio. Compare recursos antes, não só preço. Taxas e planos mudam: confira em shopify.com/br/precos antes de decidir. A taxa de transação de terceiros (se não usar Shopify Payments) é outra: 2% no Basic. Se quiser a versão com a taxa dos outros planos, é só trocar o dicionário PLANOS e a taxa percentual (Grow 2,7%, Advanced 2,5%). Já fiz uma conta parecida em outro post: https://dev.to/nuvemdev/quanto-a-shopify-leva-de-cada-pedido-script-em-python-com-as-taxas-de-dezembro2026-2h0j Versão em newsletter, com vídeo curto: https://nuvemdev.substack.com Divulgação: o link da Shopify abaixo é de afiliado. Se você assinar por ele, eu posso receber uma comissão, sem custo extra pra você: https://go.nowto.link/shopify (teste grátis).

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/nuvemdev/shopify-agentic-custa-us-0-por-mes-script-em-python-pra-comparar-com-o-basic-32bp

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
