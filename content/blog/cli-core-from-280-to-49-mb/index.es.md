---
title: Cómo la instalación de cli-core bajó de 280 a 49 MB
description: La biblioteca común bajo todos los CLI de WireCat se instalaba en 280.4 MB, ahora en 48.8 MB. Qué quité, qué se instala ahora en el primer uso, qué paso lo empeoró y qué no medí.
seoDescription: La biblioteca común de los CLI de WireCat pasó de 280.4 MB a 48.8 MB al instalarse. Qué quité, qué se instala en el primer uso y qué no medí.
date: 2026-11-29
tags: [cli, benchmarks]
cover: ./cover.jpg
coverAlt: "cli-core 48.8 MB, instalación, antes 280.4 MB. Una tarjeta oscura con una tabla, Instalación de cli-core, por pasos, y un gato de tinta con delantal azul que sentado en una maleta pequeña mientras dos ratones se llevan un engranaje"
author: viacheslav-ptsarev
draft: false
---

A día de hoy tengo una familia de 19 CLI de WireCat con los que un agente de IA trabaja con Telegram, el correo, Notion, etc. Instalar cada uno tarda mucho, y cuando llega un usuario nuevo y instala varios a la vez, es bastante penoso.

Me puse a ver qué pasaba y vi que los CLI apenas comparten paquetes, porque se instalan con npm. Todos se apoyan en una misma biblioteca, cli-core, pero cada uno metía en su bundle su propia copia, y `npm i -g` además instala a cada herramienta su propio árbol de dependencias. Instalas 5 CLI y tienes 5 copias de lo mismo. Y la propia cli-core pesaba casi 300 MB, porque arrastraba todo lo que alguna vez se le había metido: gráficos, voz, búsqueda semántica, lectores de documentos.

Al final la instalación de cli-core bajó de 280.4 MB a 48.8 MB en disco. No se perdió ninguna función, y de los comandos solo cambió de nombre uno: `account sessions` ahora se llama `account devices`.

En el post:

- adónde se iban los 280 MB, si casi nada de eso hace falta para arrancar
- qué se quitó fácil y qué hubo que pasar a instalar en el primer uso
- el paso después del cual la instalación creció en vez de bajar
- qué queda en los 48.8 MB y qué no medí

No lo hice a mano, sino con varias sesiones de Claude Code en paralelo. Yo ponía las tareas, tomaba las decisiones sobre el plan y miraba las mediciones, y los agentes escribían el código y los PR. La mayor parte del trabajo cupo en 1 día.

## Cómo medí y adónde se iban los 280 MB

El script `scripts/install-size.ts` instala con npm en una carpeta vacía exactamente el archivo de cli-core que reciben los usuarios, y cuenta cuánto espacio en disco ocupa `node_modules`. Medí en Linux x64. La mayoría de las mediciones se hicieron en un runner de GitHub, y los primeros 280.4 MB y 152.6 MB en local, con el mismo script. Ahora una release falla si la instalación pasa del techo, y el techo es la última medición más un 5%. Ahora mismo es 52 MB.

Hubo otra medición, con la que empezó todo. En octubre hice `npm i @wirecat/max-cli` y obtuve 244 MB y 130 paquetes. Es la instalación de un CLI entero, no solo de cli-core, y sus cifras no se pueden mezclar con los 280.4. El objetivo del plan era bajar de 100 MB, y también se refiere a max-cli.

Paso a paso salió así:

| Qué hicimos | Instalación de cli-core |
| --- | --- |
| Antes de empezar | 280.4 MB |
| Gráficos al bundle, Anthropic con `fetch`, lector de Word propio | 178.3 MB |
| MCP SDK, zod y un par de bibliotecas más al bundle, diccionario ruso en gzip | 152.6 MB |
| Voz, búsqueda semántica y lectores se instalan en el primer uso, tipos y mapas solo en `-dev`, una sola cli-core común | 58.0 MB |
| SQLite solo para tu sistema | 48.8 MB |

Y así se ve para una persona, con tg-cli como ejemplo. Lo instalé con npm en una carpeta vacía con la caché vacía, como si lo instalara por primera vez, 3-4 veces por versión:

| tg-cli | Tiempo de instalación | En disco |
| --- | --- | --- |
| Antes (cli-core 1.3) | 13-19 s, normalmente unos 15 | 342 MB |
| Después (cli-core 3.0, sin el paso de SQLite) | 10-14 s, normalmente unos 10 | 105 MB |

El espacio bajó más de 3 veces, y el tiempo solo más o menos un tercio, porque a partir de ahí lo que frena es la red y que npm de por sí no es rápido.

Con la velocidad no había problema. Cada biblioteca pesada ya se cargaba solo cuando arrancaba su función, los gráficos con el primer gráfico, la voz con la primera transcripción. El problema era solo el disco, porque npm instala todo eso a cualquiera que instale cualquier CLI.

Estos son algunos de los trozos más grandes según la medición de octubre de max-cli (es el otro conjunto, el de 244 MB):

| Qué | Cuánto |
| --- | --- |
| Gráficos: echarts con zrender y tslib | 67 MB |
| Voz: sherpa-onnx y el decodificador de Opus | 33 MB |
| SDK de Anthropic con dependencias | 21 MB |
| Servidor MCP con zod | 16 MB |
| Búsqueda semántica: ONNX y el tokenizador | 15 MB |
| Lectores de páginas web y HTML | 15 + 10 MB |
| Mapas de código fuente de cli-core, 1 635 archivos `.map` | 9.7 MB |
| mammoth, el lector de Word | 8 MB |

De echarts solo dibujamos barras y líneas con SVG, y 51 MB del paquete son sus builds ya hechos para el navegador, que aquí nadie ha cargado nunca. Los mapas de código fuente no servían para nada, porque cada uno apunta a `../src`, `src` nunca entró en el paquete, y los mapas no tienen `sourcesContent`.

## Qué se quitó fácil

esbuild metió los gráficos en un solo archivo con las partes que de verdad usamos, y salieron 567 KB en vez de unos 65 MB (esto ya está medido sobre cli-core, no sobre max-cli). echarts pasó a las dependencias de desarrollo, y su licencia está en `THIRD_PARTY_NOTICES`.

El SDK de Anthropic estaba ahí por una sola llamada, el streaming de la respuesta. El adaptador de OpenAI de al lado siempre había funcionado con `fetch` pelado en 63 líneas, así que decidí hacer Anthropic igual, y ahora los dos proveedores funcionan del mismo modo. Eso sí, ahora el stream lo tenemos que parsear nosotros, así que lleva 16 tests sobre un `fetch` falso, por ejemplo con una respuesta cortada en medio de un carácter UTF-8 y con un stream interrumpido. Antes de la release hubo también una llamada real: el adaptador respondió OK con 25 tokens, y la API rechazó una petición con `temperature` con un 400 y el texto "temperature: Extra inputs are not permitted". Es decir, para esta versión de la API la temperatura es una entrada de más. El adaptador no la envía de todos modos, pero antes eso se apoyaba en un comentario en el código, y ahora está comprobado en vivo.

Sustituí mammoth (8 MB y 23 paquetes) por un lector propio. Un `.docx` es un zip con `word/document.xml` dentro, y al almacén solo le hacen falta los párrafos, las listas y las celdas de las tablas. El descompresor y el parser de XML ya los teníamos. El texto se compara con lo que daba mammoth, en archivos de prueba hechos en LibreOffice y pandoc. Hay 2 diferencias: un salto de línea dentro de un párrafo ahora es una línea nueva (mammoth pegaba las palabras), y se conserva el valor de un campo simple, por ejemplo el número de página. En octubre, en la instalación de max-cli, `npm audit` se quejaba justo por mammoth (sprintf-js a través de argparse, y mammoth necesita argparse solo para su propia línea de comandos). En el archivo de cli-core que medimos ahora, `npm audit` dio 0 antes y después del cambio, así que el aviso ya se había ido antes y no gracias a este paso.

Estos 3 pasos dieron 178.3 MB.

El siguiente paso, hasta 152.6, fue sobre las bibliotecas que necesitan casi todos: el MCP SDK junto con zod, LiquidJS y un par más. También se metieron en el bundle, y el diccionario ruso para la búsqueda se comprimió con gzip, 3.5 MB pasaron a 0.6. Por cierto, en el plan zod estaba en la sección "qué no va a bajar", porque lo arrastra el MCP SDK, y MCP hace falta para `mcp`. Al final bajó junto con el SDK.

## La voz y la búsqueda semántica se instalan en el primer uso

La voz (33 MB en disco), la búsqueda semántica (unos 17 MB) y los lectores de PDF/HTML ya no se instalan con el paquete. El primer comando que los necesita los descarga solo en `<carpeta de datos de WireCat>/engines/<nombre>/<versión>/`, con la versión exacta y el hash de npm, pasando por una carpeta temporal para que no queden archivos a medias. Hay una sola copia para todos los CLI, se hayan instalado como se hayan instalado.

Quería que la instalación en el primer uso nunca rompiera un comando. Por eso ningún comando desaparece de `--help` ni de la lista de herramientas MCP, esté el motor o no. Sin red, la persona recibe un error claro y el comando exacto que tiene que repetir, y el resto del comando sigue funcionando, la búsqueda, por ejemplo, busca simplemente por palabras. Si 2 CLI instalan el mismo motor a la vez, uno instala y el otro espera y coge el que ya está listo. Y todo esto en silencio, el progreso va solo a stderr, para que `--json` y MCP reciban exactamente lo mismo que antes.

Claro que esos megas no han desaparecido, simplemente los descarga quien los necesita. La descarga es más pequeña que lo que ocupa en disco (los lectores de páginas web y HTML, por ejemplo, liberan 22.9 MB de disco y se descargan en 3.1 MB), y la voz además necesita un modelo de cientos de MB. Y max-cli de momento mantiene los motores de voz en sus propias dependencias, así que a sus usuarios se les instalan desde el principio, como antes.

Mientras los agentes hacían esto, los tests descargaron motores no en una carpeta temporal, sino en mi carpeta de datos real de WireCat: ahí están resvg, huggingface y el motor wirecat, unos 22 MB. Solo se descargaron paquetes, nadie tocó mis datos, pero aun así es un fallo del test, no debe escribir en la carpeta real.

## Una sola cli-core para todos y el paso que lo empeoró

Un usuario no necesita los `.d.ts`, los mapas ni `src`. Son 12.3 MB y 1 676 archivos en cada instalación. No quise un paquete aparte con los tipos, así que ahora cada release sale en 2 versiones del mismo build: `X.Y.Z` para los usuarios, sin tipos, y `X.Y.Z-dev` con todo, y la release comprueba que el JavaScript de las dos coincide byte a byte. El repositorio de un CLI usa `-dev` con una sola línea de override en `pnpm-workspace.yaml`, y los usuarios nunca ven esa versión. Los agentes comprobaron que la versión ligera de verdad se instala con npm, pnpm y Bun, en local y en global.

Antes cada CLI metía en su bundle su propia copia de cli-core, y en tg casi todo el bundle de 14.7 MB era cli-core. Ahora la propia cli-core sale ya compilada, el CLI la coge del paquete instalado, y en disco hay una sola copia. Con pnpm y Bun es exactamente así, mientras que `npm -g` sigue guardando una copia por herramienta. El bundle de tg pasó a 1.7 MB. De paso, los 51 puntos de entrada de cli-core se quedaron en 7, ya que la release rompía compatibilidad de todos modos.

El prototipo era 70-130 ms más lento en un `tg --help` en caliente. Puse un techo de +50 ms, más lento significa que no se publica. esbuild con 51 puntos de entrada daba 325 archivos pequeños, y `--help` tocaba 182 de ellos. Ayudaron 2 cosas a la vez, menos puntos de entrada y juntar los trozos pequeños en otros más grandes, y salió +27-31 ms. Eso sí, el prototipo se midió en una máquina con carga y la versión final en una tranquila, así que las cifras absolutas no se deben comparar entre sí, lo que se compara es la diferencia con el build actual en la misma ejecución.

Antes de la release pillamos una cosa más: un servidor MCP arrancado antes de una actualización se rompía después de ella, porque la actualización sustituía los archivos del bundle bajo el proceso vivo, y el siguiente import diferido fallaba. Ahora cli-core tiene un preload que, 2 segundos después de arrancar el servidor, carga todos los archivos del bundle, y una actualización real con el servidor en marcha funciona.

Y ahora el paso que lo empeoró. El PR con la cli-core común dejó además en el paquete, junto al bundle, todos los `.js` sin empaquetar, porque parecía que hacían falta para `import.meta.url`. Es decir, el usuario recibía cli-core dos veces, empaquetada y sin empaquetar, y la propia cli-core pesaba 34.5 MB en la instalación. Si se suman las mediciones vecinas, en este paso la instalación creció unos 15 MB. En el siguiente PR se comprobó, y resultó que por ruta solo se lanzan 2 archivos (el proceso hijo de embeddings y el binario de la comprobación de compatibilidad) y lo que importan, 12 archivos de 49 KB. Los otros 1 678 archivos, unos 17 MB, se fueron, y cli-core se quedó en 17.1 MB. Junto con la búsqueda semántica y los lectores, que pasaron a instalarse en el primer uso en esas mismas horas, en el runner salieron 58.0 MB.

## SQLite para tu sistema y una publicación que llevó medio día

Los últimos 9 MB fueron aburridos, pero llevaron más tiempo que nada. El paquete de SQLite traía bibliotecas para todos los sistemas a la vez, 12 MB en cada instalación, cuando hace falta una. En 1.2.0 está dividido en paquetes por plataforma (darwin, linux gnu/musl, win32), y npm, pnpm y Bun instalan solo el suyo según `os`, `cpu` y `libc`. En linux-x64 son 1.8 MB. Por cierto, el plan decía que `optionalDependencies` no ayudan, porque npm las instala por defecto. Para paquetes con los campos `os`/`cpu`/`libc` sí ayudan, y luego el plan se corrigió.

El código llevó poco, y la publicación medio día. Para la publicación de confianza desde GitHub Actions, npm quiere que cada nombre de paquete nuevo se confirme en el navegador, y hay 6 nombres nuevos. 3 de los 6 respondieron 409 "already exists" (al final con ellos todo estaba bien), y el script de publicación falló con un nombre que ya se había publicado desde Actions, así que lo arreglaron para que se salte lo que ya está hecho y no abandone el resto. Luego, en medio de todo esto, GitHub quitó el runner macos-14, la tarea que corría en él se canceló, y por culpa de ella la primera ejecución de la publicación no publicó nada en absoluto. Y cuando por fin salió 1.2.0, npm no la mostró hasta unos minutos después.

Mientras yo peleaba con SQLite, otra sesión pasaba todos los CLI a cli-core 3.0, así que ese medio día no se perdió.

cli-core tiene una comprobación de compatibilidad (parity) que compila los CLI de su lista contra la nueva cli-core antes de publicarla. Cuando los CLI pasaron a cli-base 2.x, dejó de comprobar nada en absoluto. `cli-dev bundle` se negaba a compilar con una dependencia `file:` y pedía una versión exacta, así que cada build de un CLI fallaba antes de compilar. Y no fallaba de forma visible, porque después de la release que rompía compatibilidad todos los CLI estaban en la lista de fallos conocidos, y para ellos la tarea solo avisa. Duró unas horas por la tarde, hasta el arreglo esa misma noche. Después del arreglo compilaron 6 CLI de 7, cli-memo y la plantilla fallan por sus propios motivos.

## Qué queda en los 48.8 MB y qué no medí

| Paquete | Cuánto |
| --- | --- |
| `@wirecat/cli-core` | 17.2 MB |
| `@wirecat/cli-base` | 4.1 MB |
| parte nativa de keyring | 3.3 MB |
| valibot | 1.8 MB |
| SQLite para linux-x64 | 1.8 MB |

El resto son 142 paquetes pequeños, 147 de primer nivel en total. El trozo más grande ahora es la propia cli-core, y a partir de aquí yo me fijaría en ella, no en las dependencias.

Qué no medí:

- el tamaño con pnpm, Bun y npx, el script instala solo con npm (con pnpm y Bun se comprobó que se instala y que hay una sola copia, pero no el tamaño)
- macOS y Windows a mano, allí CI compila y pasa los tests, pero el tamaño de la instalación solo lo miré en Linux x64
- cuánto tarda la descarga de los motores en el primer uso con una red lenta
- la instalación completa de un CLI concreto después de todos los pasos, todas las cifras de arriba son de cli-core, un CLI añade lo suyo
- el ahorro en WireCat Desktop completo, los unos 190 MB del plan son un cálculo, no una medición

El plan con la tabla de dependencias y las decisiones está en [cli-core](https://github.com/WireCatLabs/cli-core/blob/main/docs/dev/plans/2026-10-18-install-size.md), y sobre la cli-core común con las mediciones del tiempo de arranque hay [un plan aparte](https://github.com/WireCatLabs/cli-core/blob/main/docs/dev/plans/2026-11-28-shared-cli-core.md). Si en tu macOS o Windows la instalación sale bastante más grande, escríbeme, me interesa saber dónde fallé.
