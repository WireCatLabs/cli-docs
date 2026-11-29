---
title: "Comparación con otras herramientas"
---

Deja tus notas donde están y que tu agente de IA busque en ellas. Files lee tus carpetas de notas, bóvedas de
Obsidian y archivos PDF y Word en el almacén local de tu ordenador, y tu agente encuentra un fragmento con el archivo
del que viene. Otras herramientas abiertas también leen una carpeta de notas, pero la mayoría son motores de memoria
que necesitan un modelo o un servidor. Aquí Files aparece junto a ellas para que elijas la que encaja.

Las marcas de las otras herramientas vienen de la documentación de cada proyecto, comprobada el 24 de octubre de
2026. Cada marca enlaza a la página de la que viene. Las marcas de Files se comprobaron con el código de notas de
memo 0.131.66, que pasó a Files. La búsqueda en correo, chats y reuniones, las personas y los recuerdos están en
[wcat](../wcat/compare.md).

**En esta página:**

1. [Funciones](#funciones)
2. [Cuándo encaja mejor otra herramienta](#cuándo-encaja-mejor-otra-herramienta)

✅ sí · 🟡 en parte · ❌ no · ➖ no está en su documentación

## Funciones

| Función | Files | Hindsight | mem0 | Graphiti | Cognee | basic-memory |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Lee una carpeta de notas | ✅ | ✅ [↗][hs-int] | ➖ | ❌ [↗][gr] | 🟡 [↗][cg] | ✅ [↗][bm] |
| Cada resultado indica su fuente | ✅ | ✅ [↗][hs-core] | ➖ | 🟡 [↗][gr-mcp] | ➖ | ✅ [↗][bm] |
| Se instala sin Docker ni servidor de base de datos | ✅ | 🟡 [↗][hs] | ✅ [↗][m0] | ❌ [↗][gr-db] | ✅ [↗][cg] | ✅ [↗][bm] |
| Funciona sin clave de LLM | ✅ | ❌ [↗][hs-core] | ➖ | ❌ [↗][gr-env] | ✅ [↗][cg-news] | ✅ [↗][bm] |
| Nube alojada, para tener las mismas notas en cualquier dispositivo | ❌ | ✅ [↗][hs-price] | ✅ [↗][m0] | 🟡 [↗][gr] | ✅ [↗][cg] | ✅ [↗][bm] |

Files nunca cambia los archivos que lee. La búsqueda por significado usa un modelo local, y la búsqueda por palabras
funciona sin él.

## Cuándo encaja mejor otra herramienta

- **Quieres que un agente escriba y reordene tus notas Markdown.** basic-memory lee y escribe las propias notas por
  MCP. Files deja tus archivos como están.
- **Quieres que la memoria se forme sola con lo que lees.** Hindsight, mem0, Graphiti y Cognee usan un modelo para
  sacar hechos del texto. Files guarda el texto y su fuente, y los hechos se registran en wcat.
- **Necesitas las mismas notas en varios dispositivos.** basic-memory y las herramientas alojadas sincronizan por su
  nube. Files tiene un almacén por ordenador.

Si Files encaja, empieza por la [instalación](./installation.md).

[hs]: https://github.com/vectorize-io/hindsight
[hs-core]: https://github.com/vectorize-io/hindsight#core-concepts
[hs-int]: https://hindsight.vectorize.io/sdks/integrations/obsidian
[hs-price]: https://vectorize.io/pricing
[m0]: https://github.com/mem0ai/mem0
[gr]: https://github.com/getzep/graphiti
[gr-db]: https://github.com/getzep/graphiti#requirements
[gr-env]: https://github.com/getzep/graphiti#optional-environment-variables
[gr-mcp]: https://github.com/getzep/graphiti/tree/main/mcp_server
[cg]: https://github.com/topoteretes/cognee
[cg-news]: https://github.com/topoteretes/cognee#latest-news
[bm]: https://github.com/basicmachines-co/basic-memory
