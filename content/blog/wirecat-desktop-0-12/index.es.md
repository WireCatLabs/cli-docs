---
title: "WireCat Desktop 0.12: tus datos, una página para cada empresa y búsqueda desde cualquier ventana"
description: "Cuéntale a WireCat una vez quién eres y cuál es tu empresa, y cada agente lo lee antes de escribir por ti. Cada empresa tiene ahora su propia página, y una misma empresa de distintas importaciones pasa a ser un solo registro. La búsqueda en tus mensajes y correo se abre desde cualquier programa, memo ahora se llama wcat, y las herramientas ocupan mucho menos espacio."
seoTitle: "WireCat Desktop 0.12: página por empresa y búsqueda global"
seoDescription: Cuéntale a WireCat quién eres y cada agente lo lee antes de escribir por ti. Cada empresa tiene su página y la búsqueda se abre desde cualquier ventana.
date: 2026-12-03
tags: [release-notes, search]
cover: ./cover.jpg
coverAlt: "Desktop 0.12. Sobre papel lila claro, una captura de la página Tus datos, y un gato de tinta con delantal azul que está sentado en el borde de arriba con la cola colgando"
author: viacheslav-ptsarev
draft: false
---

WireCat Desktop instala las herramientas de WireCat, inicia sesión por ti y le da a tu agente de IA tus chats, correo, reuniones, documentos y notas. Todo queda en tu ordenador. Ya no hace falta explicarle a tu agente cada vez quién eres y a qué se dedica tu empresa. Lo escribes una vez, y cada agente que conectas lo lee antes de escribir por ti.

Pídele a tu agente una propuesta para un cliente o una respuesta a un proveedor, y puede empezar por tu papel y por la historia de esa empresa: quién trabaja allí, qué tratos siguen abiertos, qué se dijo la última vez. Y una empresa que está en tu CRM y en una importación ahora es un solo registro, y se ve de qué se formó. Además, de la 0.9 a la 0.12 Desktop ganó la búsqueda rápida desde cualquier programa, memo pasó a ser wcat y las herramientas ocupan mucho menos espacio.

Estos últimos días trabajé sobre todo en empresas, así que empiezo por ahí.

1. [Tus datos: quién eres y cuál es tu empresa](#1-tus-datos-quién-eres-y-cuál-es-tu-empresa)
2. [Cada empresa tiene su página](#2-cada-empresa-tiene-su-página)
3. [Una empresa de varios CRM e importaciones](#3-una-empresa-de-varios-crm-e-importaciones)
4. [Busca desde cualquier programa](#4-busca-desde-cualquier-programa)
5. [memo ahora es wcat, y las notas viven en files](#5-memo-ahora-es-wcat-y-las-notas-viven-en-files)
6. [Las herramientas ocupan menos](#6-las-herramientas-ocupan-menos)
7. [Contactos en pestañas, y Slack](#7-contactos-en-pestañas-y-slack)
8. [Comentarios en el CRM y transcripción con tu propia clave](#8-comentarios-en-el-crm-y-transcripción-con-tu-propia-clave)
9. [Cosas más pequeñas](#9-cosas-más-pequeñas)
10. [Lo que viene](#10-lo-que-viene)
11. [Cómo conseguirla](#11-cómo-conseguirla)

## 1. Tus datos: quién eres y cuál es tu empresa

Los Ajustes tienen una pestaña nueva, **Tus datos**. Escribes unas líneas sobre ti y sobre tu empresa, añades archivos como tu CV o una presentación de la empresa y eliges una carpeta de documentos (los archivos y carpetas necesitan la herramienta Files). Ahí mismo añades los dominios web de tu empresa, tu papel y tu cargo. Con los dominios WireCat distingue a tus clientes de tus proveedores, y ya no confunde tu propia empresa con un cliente.

![La pestaña Tus datos en Ajustes: tu nombre, unas líneas sobre ti y un CV](./your-data-es.webp "Lo rellenas una vez, y desde entonces los agentes lo leen solos.")

Si WireCat todavía no sabe cuál es tu empresa, la página Clientes te lo pregunta. La eliges entre las empresas que WireCat ya tiene o escribes su nombre.

Lo mismo funciona en la terminal. Con `wcat owner show` un agente sabe en una sola lectura quién eres y qué hacen tus empresas. Tu nombre y el texto sobre ti los cambias con `wcat owner update`, y añades, cambias o quitas tus empresas con `wcat owner organizations`. Un dominio que sobra se quita así:

```bash
wcat owner organizations update organization:12 --remove-domain old-site.example
```

Solo tú puedes cambiar esto. Un agente en la terminal tiene que añadir `--as-owner`, y entonces el comando te pide permiso a ti, y por MCP un agente solo puede leer. Los detalles están en la página [Tus datos](/es/docs/your-data).

## 2. Cada empresa tiene su página

La página Clientes tiene una pestaña nueva, **Empresas**. Lista todas las empresas que WireCat conoce y marca cuáles son clientes, proveedores o socios y dónde trabajas tú. Tu propia empresa lleva su propia marca. Cada fila muestra el dominio, cuántas personas trabajan allí y cuántos tratos siguen abiertos. Puedes filtrar la lista o buscar una empresa por su nombre.

![La pestaña Empresas en Clientes: la categoría, las personas y los tratos abiertos de cada empresa](./companies.webp "Empresas de tu CRM, tus importaciones y tu correo en una sola lista.")

Abre cualquier empresa, y su página muestra a su gente con sus papeles, los tratos y leads por las etapas de tu embudo, los últimos mensajes y reuniones de su gente, facturas, archivos, etc.

La ficha de una persona en Contactos muestra ahora dónde trabaja, a quién reporta y en qué tratos está. Si tu CRM la puso en el sitio equivocado o ya se fue, lo corriges ahí mismo: confirmas, cambias el papel o marcas que esa relación terminó. Tu corrección manda sobre lo que vino del CRM.

## 3. Una empresa de varios CRM e importaciones

Un caso típico: un cliente está en tu CRM, y el mismo cliente está otra vez en una hoja de cálculo que exportaste de un CRM antiguo. Hasta ahora eran 2 empresas, y tu agente veía la mitad de la historia. Ahora WireCat las une en una al final de cada importación (`wcat records import`). Los duplicados que ya tienes se unen en tu primera importación después de actualizar wcat. La sincronización del propio CRM también las unirá cuando salgan las próximas actualizaciones de las herramientas de Bitrix24, amoCRM y HubSpot.

Las reglas:

- el mismo dominio web o de correo de la empresa, el mismo número fiscal o de registro las unen enseguida
- el mismo nombre y una persona o un teléfono en común también las unen
- el mismo nombre solo no une nada, y la pareja te espera para revisión (`wcat review kind:organization_merge`)

La última regla la hice prudente a propósito. Puede haber una docena de empresas llamadas Alfa, y prefiero preguntarte una vez más antes que unirlas sin avisar.

![La página de una empresa: unida desde 3 fuentes, cada unión con su motivo y un botón Deshacer unión](./company-merged.webp "Se ve de qué se formó la empresa, y cualquier unión se puede deshacer.")

La página de una empresa muestra de qué cuentas se formó y qué empresas se unieron a ella. Cada unión dice por qué y quién la hizo, WireCat o tú. Si una unión estaba mal, pulsa **Deshacer unión** y confirma. La empresa vuelve a ser independiente, con su gente y sus tratos, y lo que se añadió después de la unión se queda donde está. En la terminal, `wcat organizations merge` y `wcat organizations unmerge` hacen lo mismo. Solo tú puedes unir a mano.

El límite de 500 empresas también desapareció, la lista ahora carga 100 cada vez y llega hasta el final.

## 4. Busca desde cualquier programa

**Búsqueda rápida.** Busca en tus mensajes, correo y notas desde un solo campo, sin cambiar a la app. Pulsa Ctrl+Alt+Shift+Space (Cmd+Option+Shift+Space en macOS) en cualquier programa, aunque WireCat esté minimizado o detrás de otras ventanas, y se abre una ventana de búsqueda. Dentro de la app, Ctrl+K (Cmd+K en macOS) abre la misma ventana.

Los resultados aparecen desde la primera letra, en grupos como Personas, Mensajes y Correo, tres en cada uno, y el resto espera detrás de una fila Mostrar más. Cada resultado dice de dónde viene, por ejemplo de Telegram o del correo.

Elige uno con las flechas y Enter lo abre donde vive. Un mensaje se abre en su chat, un correo en su hilo y una persona en Contactos. Una nota se puede leer en la propia ventana de búsqueda, y Esc te devuelve a la lista.

Puedes cambiar el atajo o desactivarlo en Ajustes, en la pestaña **WireCat**, en **Búsqueda rápida**. En Linux con Wayland una app no puede tomar una tecla en todos los programas, así que en el mismo sitio aparece un comando que puedes asignar a una tecla en los ajustes de teclado del sistema.

## 5. memo ahora es wcat, y las notas viven en files

**memo ahora es wcat.** Sigue encontrando lo que sabes de una persona o un proyecto en tus mensajes, correo y notas. Se instala como `@wirecat/wirecat` y el comando ahora es `wcat`, por ejemplo `wcat search all 'vacaciones'`.

**Las notas pasaron a files.** Las carpetas de notas, las bóvedas de Obsidian y la importación de PDF o Word ahora son de una herramienta nueva, files (`@wirecat/files-cli`). `wcat search notes` sigue encontrando tus notas junto a tus mensajes y tu correo.

**Los nombres viejos no tienen alias.** Ya no existe el comando `memo`. Si un script o el prompt de un agente ejecuta `memo`, cámbialo por `wcat`, o por `files` para notas, carpetas e importación. Cuando Desktop conecta un agente, registra el servidor MCP con su nombre nuevo, `wirecat`. Sigue mostrando la entrada vieja de `memo` para que puedas quitarla. Si conectaste una app de IA a mano, cambia `memo mcp serve` por `wcat mcp serve` en sus ajustes de MCP.

**Actualiza todas tus herramientas de WireCat el mismo día.** La primera ejecución de wcat pasa el almacén compartido a un formato nuevo, y una versión vieja de cualquier herramienta de WireCat no lo abre hasta que la actualices.

**El cambio lleva un par de clics.** En un ordenador nuevo, la primera configuración ya trae wcat y Files marcados. Si instalaste Desktop antes, te ofrece el conjunto básico, con los dos marcados, y solo tienes que aceptar. Si memo sigue instalado, la página Herramientas ofrece **Sustituir memo**. Desktop instala Files si tienes carpetas de notas, luego wcat, y quita memo. En una terminal, `memo upgrade` hace lo mismo. En los dos casos, la primera ejecución de wcat mueve los ajustes, claves y temporizadores de memo.

## 6. Las herramientas ocupan menos

**Los archivos compartidos se guardan una vez.** Desktop ahora instala las herramientas con su propia copia de pnpm, y los archivos que usan varias herramientas están en el disco una sola vez. Seis herramientas ocupaban unos 1,9 GB y ahora ocupan unos 600 MB. No hace falta que instales pnpm.

**Las herramientas instaladas con npm se mudan solas.** En la siguiente actualización de una herramienta, Desktop instala la versión nueva a su manera, comprueba que funciona, pasa a ella el servicio en segundo plano y solo después quita la copia de npm. Si falla un paso, la copia vieja se queda y sigue funcionando. Una copia que Desktop no pudo quitar aparece en la fila de la herramienta, con el comando para quitarla.

**Una actualización fallida se deshace.** Si una versión nueva no pasa su comprobación, Desktop la instala otra vez, y si vuelve a fallar, pone la versión que tenías. Además, las actualizaciones ya no dejan archivos viejos. Antes cada una dejaba de 40 a 90 MB.

## 7. Contactos en pestañas, y Slack

**Contactos en tres pestañas.** Ve por separado personas, bots y organizaciones, en las pestañas Personas, Bots y Organizaciones, y cada remitente está en una de ellas. Aquí las organizaciones son los buzones de empresas que te escriben, y las empresas con su gente y sus tratos están en la pestaña Empresas de Clientes. La ayuda del filtro Desconocidos explica quién acaba ahí y cómo una persona pasa a Conocidos. La [guía de Contactos](/es/docs/desktop/contacts) explica cómo WireCat ordena a las personas.

**Slack.** Añade Slack en la página Herramientas e inicia sesión en la propia ventana. Tu agente puede leer y buscar en tus canales, mensajes directos e hilos.

## 8. Comentarios en el CRM y transcripción con tu propia clave

**Comentarios en Bitrix24 y amoCRM.** Tu agente ya puede dejar un comentario en tu CRM. En Bitrix24 es un comentario en un trato, un lead, un contacto o una empresa. Se puede vincular a varios registros a la vez, así que aparece en el historial de cada uno. En amoCRM es una nota en un solo trato, contacto o empresa.

```bash
b24 work activities create comment --subject deal:12 --text "Pidieron un descuento"
```

Si el perfil copia las actividades, el comentario entra en la copia local enseguida y no aparece dos veces tras sincronizar. Y si deniegas `activities.create`, un agente no puede dejar ningún comentario.

**Transcripción de llamadas con tu propia clave.** Las grabaciones de Zoom y las llamadas de Beeline ya se pueden transcribir con OpenAI, no solo en tu ordenador. También sirve tu propio servicio con una API compatible con OpenAI, si está elegido como el modelo de IA compartido de WireCat. La clave va con ese modelo, la guardas una vez con `wcat models ai set openai`, y la transcripción se activa en el perfil:

```bash
zm work config set transcribe_engine openai
```

Por defecto todo se sigue transcribiendo en local y nada sale de tu ordenador. Si una transcripción con el servicio falla, el error dice por qué (la clave no es válida, no queda saldo, no existe ese modelo) y qué comando lo arregla. Solo tú puedes cambiar estos ajustes, y un agente por MCP recibe una negativa.

## 9. Cosas más pequeñas

- **Actualizaciones en Linux con un clic.** Si WireCat viene de apt.wirecat.dev, actualizar desde la app instala la versión nueva al momento. El sistema te pide la contraseña en su propia ventana.
- **Registros, Agentes y Herramientas se abren más rápido** si vuelves a ellas en un par de minutos.
- **Las herramientas retiradas se marcan.** Cuando npm retira una herramienta, Desktop la oculta si no la tienes, y la marca como **Obsoleto** con el mensaje de npm si la tienes.
- **Las reuniones sin enlace propio vuelven a aparecer** en la página Reuniones. Si alguna aún no se puede abrir, la página dice cuántas no se muestran y por qué.

## 10. Lo que viene

**Quién eres en HubSpot.** Desktop ya lo tiene: después de entrar en HubSpot te pregunta quién eres en esa cuenta, para que una sincronización traiga tus tratos y los que no tienen responsable, y no toda la cuenta. Nunca elige a nadie por ti. Empieza a funcionar cuando salga la próxima actualización de la herramienta de HubSpot. Hasta entonces el inicio de sesión funciona como antes.

**Reglas para llamadas grabadas.** wcat tiene ahora reglas para llamadas y reuniones grabadas: qué fuentes tomar, qué hacer con ellas y con qué modelo, cuántos tokens al día pueden gastar, etc. Por ahora solo puedes guardarlas y comprobarlas (`wcat recordings rules`), y empiezan a ejecutarse en las próximas versiones.

## 11. Cómo conseguirla

Si ya tienes Desktop, la app te propone actualizar sola. Si eres nuevo, descarga WireCat en [wirecat.dev/es/download](/es/download) para macOS, Windows o Linux. La búsqueda rápida necesita wcat, y buscar desde la primera letra necesita wcat 3.5 o posterior. Las páginas de empresas necesitan wcat 3.10.14 o posterior, y Desktop también te propone esa actualización. En una terminal, `wcat upgrade` actualiza wcat.

La [guía de Desktop](/es/docs/desktop) cubre cada página, cada versión de la 0.9.0 a la 0.12.6 tiene sus propias [notas de la versión en GitHub](https://github.com/WireCatLabs/wirecat-desktop/releases), y los cambios de las herramientas están en sus CHANGELOG: [wcat](https://github.com/WireCatLabs/wirecat/blob/main/CHANGELOG.md), [files](https://github.com/WireCatLabs/files-cli/blob/main/CHANGELOG.md), [Bitrix24](https://github.com/WireCatLabs/bitrix24-cli/blob/main/CHANGELOG.md), [amoCRM](https://github.com/WireCatLabs/amo-cli/blob/main/CHANGELOG.md), [Zoom](https://github.com/WireCatLabs/zoom-cli/blob/main/CHANGELOG.md) y [Beeline](https://github.com/WireCatLabs/beeline-cli/blob/main/CHANGELOG.md).

Si tus empresas se unieron mal, cuéntamelo en [Discord](https://discord.gg/DebENqbRrJ) o en [GitHub](https://github.com/WireCatLabs/wirecat-desktop/issues). Iré ajustando las reglas de unión con casos reales. Las ideas de qué hacer después van en [la página de ideas](/es/ideas). Lo leo todo.
