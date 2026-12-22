---
title: "JSON.parse altera IDs inteiros grandes sem avisar: por que 9007199254740993 vira ...992"
slug: "jsonparse-altera-ids-inteiros-grandes-sem-avisar-por-que-9007199254740993-vira-992"
author: "Guih"
source: "devto_webdev"
published: "Tue, 22 Dec 2026 00:09:52 +0000"
description: "O frontend busca um pedido pelo ID que veio da API, e o backend responde "não encontrado". No log, o ID está diferente no último dígito. O que está acontecen..."
keywords: "json, log, obj, que, console, number, com, como"
generated: "2026-12-22T00:16:42.160629"
---

# JSON.parse altera IDs inteiros grandes sem avisar: por que 9007199254740993 vira ...992

## Overview

O frontend busca um pedido pelo ID que veio da API, e o backend responde "não encontrado". No log, o ID está diferente no último dígito. O que está acontecendo é isto: const text = '{"id": 9007199254740993, "name": "order"}' ; const obj = JSON . parse ( text ) ; console . log ( obj . id ) ; console . log ( Number . MAX_SAFE_INTEGER ) ; console . log ( Number . isSafeInteger ( obj . id ) ) ; console . log ( 9007199254740993 === 9007199254740992 ) ; console . log ( JSON . stringify ( obj ) ) ; No Node.js v26.13.0 a saída é: 9007199254740992 9007199254740991 false true {"id":9007199254740992,"name":"order"} O JSON diz ...993 , o valor lido é ...992 . Sem exceção, sem aviso. E quando você faz JSON.stringify para devolver o objeto, é o valor errado que é enviado e salvo. Com mais dígitos, a diferença aumenta: console . log ( JSON . parse ( '{"id": 1234567890123456789}' ) . id ) ; 1234567890123456800 O res.json() do fetch se comporta igual: new Response ( '{"id": 9007199254740993}' ) . json ( ) . then ( o => console . log ( o . id ) ) ; 9007199254740992 Por que acontece Um number do JavaScript é um double IEEE 754, com mantissa de 53 bits. Todo inteiro só é representado com exatidão até ±(2^53 - 1), ou seja, 9007199254740991 , o Number.MAX_SAFE_INTEGER . Acima disso, o intervalo entre inteiros representáveis passa a ser 2, depois 4, depois 8, e assim por diante. 9007199254740993 cai num desses buracos e é arredondado para o valor representável mais próximo, 9007199254740992 . Por isso 9007199254740993 === 9007199254740992 dá true . O formato JSON em si não limita o tamanho dos números. A perda acontece na conversão do número JSON para number do JavaScript. O módulo json do Python, por exemplo, gera um int de precisão arbitrária, e o mesmo JSON mantém o valor: python -c "import json; d=json.loads('{\"id\": 9007199254740993}'); print(d['id'], type(d['id']).__name__)" 9007199254740993 int É por isso que o problema costuma aparecer como "o ID está certo no servidor (Python, long do Java, BIGINT do banco) e quebra assim que chega ao navegador ou ao Node.js". IDs de 64 bits, como os Snowflake IDs, quase sempre ficam acima da faixa segura. A correção 1. Envie IDs como string (a melhor opção) A correção mais confiável é não mandar inteiros grandes como número JSON. Ninguém faz conta com ID, então string basta: const obj = JSON . parse ( '{"id": "9007199254740993"}' ) ; console . log ( obj . id , typeof obj . id ) ; console . log ( BigInt ( obj . id ) + 1n ) ; 9007199254740993 string 9007199254740994n Se precisar mesmo calcular, converta para BigInt depois do parse. APIs que devolvem o mesmo valor como número e como string (tipo id e id_str ) usam exatamente esse contorno. 2. Use o context.source do reviver no lado que recebe Se não dá para mudar a API, um reviver do JSON.parse consegue ler o texto original. O terceiro argumento, context , tem a propriedade source com o texto do número antes do arredondamento: const text = '{"id": 9007199254740993, "price": 12.5}' ; const obj = JSON . parse ( text , ( key , value , context ) => { if ( typeof value === 'number' && ! Number . isSafeInteger ( value ) && Number . isInteger ( value ) ) { return BigInt ( context . source ) ; } return value ; } ) ; console . log ( obj ) ; { id : 9007199254740993n , price : 12.5 } É um recurso relativamente novo (JSON.parse source text access). Funcionou no meu Node.js v26.13.0, mas se você precisa suportar navegadores ou runtimes mais antigos, confira o suporte antes ou use um parser dedicado como o json-bigint . 3. Escrevendo BigInt de volta O JSON.stringify não serializa BigInt sozinho: JSON . stringify ( obj ) ; TypeError: Do not know how to serialize a BigInt O JSON.rawJSON , do mesmo conjunto de recursos, permite gerar o valor como número sem aspas: console . log ( JSON . stringify ( obj , ( k , v ) => typeof v === 'bigint' ? JSON . rawJSON ( v . toString ( ) ) : v ) ) ; { "id" : 9007199254740993 , "price" : 12.5 } No code review IDs inteiros de 64 bits ( BIGINT do banco, Snowflake IDs) devolvidos como número JSON. IDs recebidos no frontend ou no Node.js e reenviados direto com PUT / POST . Dados de teste só com IDs pequenos. Um único valor como 9007199254740993 já revela o problema. Lugares onde cabe uma checagem com Number.isSafeInteger() . O que fica Um number do JavaScript só guarda inteiros com exatidão até Number.MAX_SAFE_INTEGER (9007199254740991). Qualquer coisa maior é arredondada em silêncio por JSON.parse e res.json() , e reenviar o valor corrompe o dado original. Faça a API mandar IDs grandes como string; no lado que recebe, use o context.source do reviver com BigInt , e JSON.rawJSON para escrever de volta. Escrito com ajuda de IA.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/guih/jsonparse-altera-ids-inteiros-grandes-sem-avisar-por-que-9007199254740993-vira-992-54j8

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
