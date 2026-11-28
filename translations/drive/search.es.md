---
title: "Encontrar un documento"
---

Encuentra una decisión, un fragmento o un seguimiento en tus documentos importados sin abrir cada archivo de Google.
Tú o tu agente buscáis por una palabra que recordáis o por el significado de una pregunta, y filtráis los resultados
con vuestras propias etiquetas.

Cada resultado es un fragmento con el título del documento y un enlace al original en Google. La búsqueda lee la
copia de tu ordenador, así que funciona sin conexión; sincroniza antes cuando necesites los cambios más recientes. La
búsqueda por palabras funciona enseguida. La búsqueda por significado necesita un modelo pequeño que se descarga una
vez, y encuentra un fragmento aunque use otras palabras que tu pregunta.

**En esta página:**

1. [Elegir una búsqueda](#choose-a-search)
2. [Qué resultado aparece primero](#which-result-comes-first)
3. [Buscar por significado](#search-by-meaning)
4. [Comprobar qué se buscó](#check-what-was-searched)
5. [Reunir contexto de distintas fuentes](#gather-context-across-sources)
6. [Buscar imágenes por lo que muestran](#search-images-by-what-they-show)

```text prompt
Use drive CLI with profile personal to find the budget decision in my imported project documents.
Show the matching passage and original Google link. Tell me which selected sources were skipped.
```

## Elegir una búsqueda

| Qué recuerdas | Cómo buscar |
| --- | --- |
| Una palabra distintiva | `drive personal search 'budget' --exact --json` |
| Una de dos cuestiones | `drive personal search 'budget OR launch' --exact --json` |
| Un seguimiento etiquetado | `drive personal search 'budget AND tag:follow-up' --exact --json` |
| La pregunta, no su formulación | Prepara la [búsqueda por significado](#search-by-meaning) y haz la pregunta con palabras normales |
| Una persona vinculada a la fuente | Usa `documents list person:PERSON_UID` y revisa las fuentes |

Los metadatos están en detalles y listados; no son una API universal de búsqueda por campos.
Usa etiquetas y filtros de personas/listados compatibles, sin inventar campos de Google en
el texto. La búsqueda no indexa comentarios, permisos ni historial de revisiones en Google.

Las notas se buscan aparte de los documentos: `drive personal notes list DOC_ID text:review` encuentra parte de una palabra,
sin distinguir mayúsculas, en el título y el texto de la nota. Un término de menos de tres caracteres se rechaza.

Para uso manual:

```sh
drive personal search 'budget decision' --exact --json
drive personal search 'budget AND tag:follow-up' --exact --json
drive personal documents show DOC_ID --json
drive personal tags list DOC_ID --json
```

Sustituye `DOC_ID` por el ID Google de un resultado, o pasa su `ref` (`document:42`) tal cual. `--exact` busca palabras. El detalle incluye
IDs, títulos y texto de pestañas, tablas y notas al pie. Encabezados, pies, comentarios, imágenes
y sugerencias no forman parte del texto indexado. Usa `tag:follow-up` solo o con palabras para
buscar etiquetas locales. `drive personal search` no tiene opción `--tag`; no admite campos
exclusivos de mensajes.

## Qué resultado aparece primero

Un archivo cuyo título coincide con tus palabras aparece primero. El orden es: título igual a
la consulta, título que contiene la frase y título con todas las palabras en cualquier orden.
Ese resultado incluye `title` en `found_by`, aunque el texto sea largo y mencione las palabras
solo una vez o no las contenga.

Esto se aplica a consultas de palabras como `budget decision`. Una consulta con un campo
(`tag:follow-up`), `OR`, `NOT`, un comodín o una expresión regular conserva el orden de las
coincidencias del texto.

## Buscar por significado

Descarga el modelo de búsqueda una vez y después crea el índice por significado del texto importado. La descarga no
necesita perfil ni inicio de sesión, y todas las herramientas de WireCat de este ordenador comparten el modelo:

```sh
drive models download e5-small
drive personal sync --embed
drive personal search 'what did we agree to spend?' --json
```

Los campos de la consulta valen para cada resultado, encontrado por palabras o por significado: `budget tag:follow-up` encuentra
por significado solo documentos con la etiqueta `follow-up`, y `-tag:draft` excluye los etiquetados. Solo las palabras se buscan
por significado, así que una consulta solo de campos (`date>=30d`, `tag:follow-up`) lista los documentos que coinciden, los más
recientes primero. `date:` lee la última edición del documento en Google Drive, la misma hora que un resultado muestra como `updated_at`.

La descarga utiliza internet; el índice se crea en tu ordenador. `drive` nunca descarga por sí solo un modelo que
falta. El índice cubre las notas y documentos pendientes de toda la base compartida, incluidos otros perfiles, pero la
búsqueda de `drive` sigue leyendo solo la cuenta Google seleccionada. La búsqueda por palabras funciona sin él. Cero resultados significa que
no hubo coincidencias en lo importado, no que el documento no exista en Google Drive; antes de la primera
importación, `not_imported` lo indica. Consulta [problemas de sincronización](./troubleshooting.md).

## Comprobar qué se buscó

`--limit` limita resultados y `--page` elige la página; no amplían la cobertura. La búsqueda
no descarga de Google. Para actualidad, ejecuta `drive personal sync` y revisa
`drive personal status --json`. Para leer la caché sin red:

```sh
drive personal --offline search 'budget' --exact --limit 10 --page 1 --json
drive personal --offline documents show DOC_ID --json
```

Lee el fragmento y metadatos guardados antes de interpretarlos como una decisión. Abre el enlace
Google para comprobar la versión actual. Si aparece `meaning_skipped`, revisa su explicación en lugar de suponer que
la búsqueda por significado se ejecutó. Los PDF escaneados y las imágenes se leen por OCR, según `read_scans`, así que
su texto se busca como cualquier otro. Las presentaciones de Slides, un escaneo de más de 20 páginas, un escaneo con
`read_scans` en `off` y otro contenido no compatible no tienen texto, así que quedan fuera de la búsqueda por palabras
y de la búsqueda por significado. Sus nombres se indexan: una palabra del nombre del archivo los encuentra, y el
resultado tiene `not_read` con el motivo (es `null` para un archivo que `drive` leyó). Abre el `url` de ese resultado;
no hay fragmento que citar. Consulta [formatos](./usage.md#which-document-types-are-searchable)
y [recetas](./recipes.md#refresh-a-project-and-prepare-a-meeting-brief).

## Reunir contexto de distintas fuentes

Para encontrar evidencia del proyecto en los documentos importados junto con otras fuentes elegidas,
usa `wcat` con la misma base compartida. La [receta de Drive y `wcat`](./recipes.md#gather-project-context-with-wcat)
explica cómo elegir carpetas, limitar la sincronización y seleccionar la fuente `drive:personal`.
Leer un archivo Google mediante una aplicación conectada no basta para añadirlo a esa búsqueda local.
Las coincidencias conservan las fechas y enlaces de sus fuentes; revisar las relaciones con el proyecto
sigue siendo un paso separado.

## Buscar imágenes por lo que muestran

Con `picture_search` activado en el perfil, `drive personal search "cat on a sofa"` también
ofrece `pictures`: imágenes más cercanas al contenido del texto, con `ref`, `score`, `title` y
`url`. Es una lista separada de `hits`. Con la opción desactivada no hay `pictures`.

Escribe consultas de imágenes en inglés: el modelo solo entiende inglés y el agente traduce
primero otras preguntas. Si el modelo no está descargado, `pictures_skipped` informa de que falta el modelo; los `hits` habituales no se ven afectados.

Antes de activar la opción, sigue la [preparación compartida del modelo](./configuration.md#change-and-check-a-value).
