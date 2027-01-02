---
title: "¿Y si Python permitiera 'end' como fin de bloque? (y IV)"
slug: "y-si-python-permitiera-end-como-fin-de-bloque-y-iv"
author: "Baltasar García Perez-Schofield"
source: "devto_python"
published: "Sat, 02 Jan 2027 13:07:02 +0000"
description: "Una entrada ligera para estos días de fiesta. Antes de nada, me encanta Python , programo con Python desde 2008, aproximadamente. Desde luego, no es mi único..."
keywords: "que, python, como, una, para, sintaxis, con, bloque"
generated: "2027-01-02T13:20:26.651220"
---

# ¿Y si Python permitiera 'end' como fin de bloque? (y IV)

## Overview

Una entrada ligera para estos días de fiesta. Antes de nada, me encanta Python , programo con Python desde 2008, aproximadamente. Desde luego, no es mi único lenguaje de programación, y puedo criticar cualquiera de los lenguajes de programación que uso. Ninguno de ellos es perfecto, ni mucho menos. Mis tiempos de C++ fanboy terminaron hace mucho. El otro día estaba viendo un vídeo de Tsoding , un programador ruso que programa en directo en Youtube . Me encontré con este [clip, recortado de uno de sus vídeos: The problem with Python syntax ( https://www.youtube.com/watch?v=Vn8ugLkXucI ). Habla del "ruido" generado por la sintaxis del lenguaje. Python permite una sintaxis con muy poco ruido, pero el problema es que cuando tienes varios bloques de código anidados, es difícil ver dónde empieza y acaba cada uno. Lo compara desfavorablemente con la sintaxis de Lua, un lenguaje de programación sencillo diseñado para ser embebido. Sí, tiene end . Por supuesto, los pythonistas te dirán que si te pasa eso, es porque tu programa está mal hecho, que tienes que refactorizar para convertirlo en un programa más pythonico ( pythonic ). En un gist de GitHub , RobertAKARobin destaca, de entre lo malo de Python , la cultura . Dice que, mientras la mayoría de los programadores aceptarán defectos de su lenguaje favorito, los Pythonistas en cambio, dirán, que: "Solamente no entiendes en lenguaje." Esto demostraría, según sus palabras (aunque yo estoy de acuerdo), que los Pythonistas tienen un tanto de complejo de superioridad. Bueno, en cualquier caso, me he planteado si habrá más quejas públicas por esta sintaxis basada en la indentación forzada. En este post en python.land, Eric Van Baaren hace una revisión a la contra , demostrándote que el problema lo tienes tú (tal y como hemos discutido en el párrafo anterior): Es difícil saber dónde termina una función. El problema es que escribes funciones demasiado grandes, refactoriza. Las sentencias condicionales hacen que la lógica se complique, así como la sintaxis de bloques. El problema es que si tienes más de una o dos instrucciones en el cuerpo de una decisión, debes refactorizar. DevDouter se queja, entre otras cosas, sobre la sintaxis de Python, en un suboro de Reddit . Alguien aconseja el plugin para VSCode Rainbow indent , que hace la indentación más evidente. Claro, también hay gente que odia las llaves ('{', '}') como delimitación de bloques. En el blog hackerrefactor , nos encontramos con "8 razones por las que Python apesta" ( 8 reasons why Python sucks ) . La razón número tres, es la sintaxis. La razón viene a ser la misma: cuando el código se complica, la legibilidad sufre. En esta pregunta de StackOverflow , nos encontramos varias razones para no utilizar indentado simple como marca de bloques: La "tradición" es que el número de espacios no es significativo, lo que viola el principio de "menor sorpresa". La refactorización, y copiar y pegar código hace que provocar errores sea realmente muy sencillo. Claramente, un código copiado tiene que colocarse en el nivel de indentado correcto, mientras que refactorizar un código implica colocarlo también en su nivel de indentado correcto dentro de nueva colocación. Generación de código: la generación automatizada de código no coloca un bloque de código solo entre llaves, sino que tiene que calcular el indentado de cada nuevo bloque. Lo cierto es que, para ser justos, no todos estos aspectos se solucionan con añadir end como fin de bloque. Al fin y al cabo, sería una solución pensada para modificar Python lo menos posible. En cualquier caso, puede abrir nuestra perspectiva sobre si es tan bueno utilizar la indentación como única marca de comienzo y fin de bloque. Eso sí, hay que tener en cuenta que hay gente que se lo ha tomado tan en serio como para escribir una modificación profunda de Python: Brackets . La imagen del principio de esta entrada está tomada de este proyecto. ¿Y tú, que opinas?

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/baltasarq/y-si-python-permitiera-end-como-fin-de-bloque-y-iv-4i75

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
