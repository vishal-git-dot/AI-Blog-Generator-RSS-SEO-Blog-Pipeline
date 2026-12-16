---
title: "NVIDIA lanza Nemotron 3.5 Decision, un modelo de decisión abierto de 8B para elecciones de agentes, a unos 18 ms por decisión"
slug: "nvidia-lanza-nemotron-35-decision-un-modelo-de-decisin-abierto-de-8b-para-elecciones-de-agentes-a-unos-18-ms-por-decisin"
author: "IA Compa"
source: "devto_ai"
published: "Wed, 16 Dec 2026 16:53:21 +0000"
description: "NVIDIA lanzó Nemotron 3.5 Decision el 15 de diciembre de 2026: un modelo de decisión abierto de 8.49B que lee un estado, una pregunta y un conjunto de opcion..."
keywords: "decision, una, nvidia, nemotron, modelo, que, index, por"
generated: "2026-12-16T16:55:39.013327"
---

# NVIDIA lanza Nemotron 3.5 Decision, un modelo de decisión abierto de 8B para elecciones de agentes, a unos 18 ms por decisión

## Overview

NVIDIA lanzó Nemotron 3.5 Decision el 15 de diciembre de 2026: un modelo de decisión abierto de 8.49B que lee un estado, una pregunta y un conjunto de opciones a la vez y devuelve una probabilidad para cada una, con 66 en el Artificial Analysis Decision Index v2.1, según su tarjeta de modelo. Qué cambió con Nemotron 3.5 Decision NVIDIA lanzó Nemotron 3.5 Decision, su primer modelo de decisión, el 15 de diciembre de 2026, disponible el mismo día como pesos abiertos en Hugging Face en versiones BF16 y NVFP4 bajo la licencia OpenMDW 1.1. El modelo de 8.49 mil millones de parámetros no escribe texto: lee un estado, una pregunta y un conjunto de opciones en una sola pasada — hasta 131,072 tokens de entrada — y devuelve una probabilidad para cada opción, para las elecciones repetidas dentro de un agente, como qué herramienta llamar, si una acción es segura o si escalar a una persona. NVIDIA dice que Nemotron 3.5 Decision cambia entre un modo rápido, que lee el estado una vez y responde todas las preguntas en la misma pasada, y un modo preciso, que relee el estado con cada pregunta. Su tarjeta de modelo reporta 66 en el Artificial Analysis Decision Index v2.1 y 56.53 en el Decision Index 0.4.1 de Hugging Face, ambos en la versión NVFP4 en modo de rendimiento, y NVIDIA reporta una latencia mediana de unos 18 milisegundos por decisión en una RTX PRO 6000, la más baja de cualquier modelo de 5B a 10B en el Decision Index al 15 de diciembre de 2026. NVIDIA advierte que su confianza no es una probabilidad calibrada de acierto y que complementa, en vez de reemplazar, a los modelos de protección dedicados. Corre en vLLM, SGLang, llama.cpp y NVIDIA NIM, con disponibilidad alojada en OpenRouter, Amazon SageMaker JumpStart, Google Cloud y Microsoft Foundry. Nemotron 3.5 Decision en cifras 66 — Artificial Analysis Decision Index v2.1 (NVFP4, modo de rendimiento) 56.53 — Puntaje completo del Decision Index 0.4.1 (NVFP4, modo de rendimiento) ≈18 ms — Latencia mediana por decisión, 1 × RTX PRO 6000 (Decision Index) Por qué Nemotron 3.5 Decision importa para los negocios Por qué importa: un negocio que opera agentes de IA paga miles de pequeñas llamadas diarias de enrutamiento, clasificación y verificación de seguridad, y Nemotron 3.5 Decision le permite sacar esas llamadas de un modelo de lenguaje grande y pasarlas a un modelo abierto pequeño que puede alojar él mismo — unos 17 GB en BF16, o unos 7.09 GB en NVFP4 — a unos 18 milisegundos por decisión. Los equipos pueden postentrenarlo con sus propios ejemplos, pasar las llamadas de baja confianza a un modelo mayor o a una persona, y reducir el costo y la latencia de cada paso de agente que en realidad es solo una elección acotada. Fuentes NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents — NVIDIA NVIDIA-Nemotron-3.5-Decision-8B-BF16 model card — NVIDIA

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/iacompa/nvidia-lanza-nemotron-35-decision-un-modelo-de-decision-abierto-de-8b-para-elecciones-de-agentes-393f

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
