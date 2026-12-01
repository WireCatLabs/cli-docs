---
title: "WireCat Desktop 0.12: busca en tus mensajes y correo desde cualquier ventana"
description: "Un atajo en cualquier programa abre una búsqueda en tus mensajes, correo y notas. memo ahora se llama wcat, y las notas pasaron a files. Las herramientas ocupan mucho menos espacio, una actualización fallida se deshace, y Contactos tiene las pestañas Personas, Bots y Organizaciones."
date: 2026-12-03
tags: [release-notes, search]
author: viacheslav-ptsarev
draft: false
---

WireCat Desktop instala las herramientas de WireCat, inicia sesión por ti y le da a tu agente de IA tus chats, correo, reuniones, documentos y notas. Todo queda en tu ordenador. De la 0.9 a la 0.12 ganó la búsqueda rápida, que se abre con un atajo desde cualquier programa. memo ahora se llama wcat y las notas pasaron a una herramienta nueva, files. Desktop hace el cambio en un par de clics, y si conectaste algo a mano, tienes que cambiar un par de cosas. Además, tus herramientas ocupan mucho menos espacio en disco, y una actualización fallida ya no te deja sin la herramienta.

## Busca desde cualquier programa

**Búsqueda rápida.** Busca en tus mensajes, correo y notas desde un solo campo, sin cambiar a la app. Pulsa Ctrl+Alt+Shift+Space (Cmd+Option+Shift+Space en macOS) en cualquier programa, aunque WireCat esté minimizado o detrás de otras ventanas, y se abre una ventana de búsqueda. Dentro de la app, Ctrl+K (Cmd+K en macOS) abre la misma ventana.

Los resultados aparecen desde la primera letra, en grupos como Personas, Mensajes y Correo, tres en cada uno, y el resto espera detrás de una fila Mostrar más. Cada resultado dice de dónde viene, por ejemplo de Telegram o del correo.

Elige uno con las flechas y Enter lo abre donde vive. Un mensaje se abre en su chat, un correo en su hilo y una persona en Contactos. Una nota se puede leer en la propia ventana de búsqueda, y Esc te devuelve a la lista.

Puedes cambiar el atajo o desactivarlo en Ajustes, en la pestaña **WireCat**, en **Búsqueda rápida**. En Linux con Wayland una app no puede tomar una tecla en todos los programas, así que en el mismo sitio aparece un comando que puedes asignar a una tecla en los ajustes de teclado del sistema.

## memo ahora es wcat, y las notas viven en files

**memo ahora es wcat.** Sigue encontrando lo que sabes de una persona o un proyecto en tus mensajes, correo y notas. Se instala como `@wirecat/wirecat` y el comando ahora es `wcat`, por ejemplo `wcat search all 'vacaciones'`.

**Las notas pasaron a files.** Las carpetas de notas, las bóvedas de Obsidian y la importación de PDF o Word ahora son de una herramienta nueva, files (`@wirecat/files-cli`). `wcat search notes` sigue encontrando tus notas junto a tus mensajes y tu correo.

**Los nombres viejos no tienen alias.** Ya no existe el comando `memo`. Si un script o el prompt de un agente ejecuta `memo`, cámbialo por `wcat`, o por `files` para notas, carpetas e importación. Cuando Desktop conecta un agente, registra el servidor MCP con su nombre nuevo, `wirecat`. Sigue mostrando la entrada vieja de `memo` para que puedas quitarla. Si conectaste una app de IA a mano, cambia `memo mcp serve` por `wcat mcp serve` en sus ajustes de MCP.

**Actualiza todas tus herramientas de WireCat el mismo día.** La primera ejecución de wcat pasa el almacén compartido a un formato nuevo, y una versión vieja de cualquier herramienta de WireCat no lo abre hasta que la actualices.

**El cambio lleva un par de clics.** En un ordenador nuevo, la primera configuración ya trae wcat y Files marcados. Si instalaste Desktop antes, te ofrece el conjunto básico, con los dos marcados, y solo tienes que aceptar. Si memo sigue instalado, la página Herramientas ofrece **Sustituir memo**. Desktop instala Files si tienes carpetas de notas, luego wcat, y quita memo. En una terminal, `memo upgrade` hace lo mismo. En los dos casos, la primera ejecución de wcat mueve los ajustes, claves y temporizadores de memo.

## Las herramientas ocupan menos

**Los archivos compartidos se guardan una vez.** Desktop ahora instala las herramientas con su propia copia de pnpm, y los archivos que usan varias herramientas están en el disco una sola vez. Seis herramientas ocupaban unos 1,9 GB y ahora ocupan unos 600 MB. No hace falta que instales pnpm.

**Las herramientas instaladas con npm se mudan solas.** En la siguiente actualización de una herramienta, Desktop instala la versión nueva a su manera, comprueba que funciona, pasa a ella el servicio en segundo plano y solo después quita la copia de npm. Si falla un paso, la copia vieja se queda y sigue funcionando. Una copia que Desktop no pudo quitar aparece en la fila de la herramienta, con el comando para quitarla.

**Una actualización fallida se deshace.** Si una versión nueva no pasa su comprobación, Desktop la instala otra vez, y si vuelve a fallar, pone la versión que tenías. Además, las actualizaciones ya no dejan archivos viejos. Antes cada una dejaba de 40 a 90 MB.

## Contactos en pestañas, y Slack

**Contactos en tres pestañas.** Ve por separado personas, bots y organizaciones, en las pestañas Personas, Bots y Organizaciones, y cada remitente está en una de ellas. La ayuda del filtro Desconocidos explica quién acaba ahí y cómo una persona pasa a Conocidos. La [guía de Contactos](/es/docs/desktop/contacts) explica cómo WireCat ordena a las personas.

**Slack.** Añade Slack en la página Herramientas e inicia sesión en la propia ventana. Tu agente puede leer y buscar en tus canales, mensajes directos e hilos.

## Cosas más pequeñas

- **Actualizaciones en Linux con un clic.** Si WireCat viene de apt.wirecat.dev, actualizar desde la app instala la versión nueva al momento. El sistema te pide la contraseña en su propia ventana.
- **Registros, Agentes y Herramientas se abren más rápido** si vuelves a ellas en un par de minutos.
- **Las herramientas retiradas se marcan.** Cuando npm retira una herramienta, Desktop la oculta si no la tienes, y la marca como **Obsoleto** con el mensaje de npm si la tienes.
- **Las reuniones sin enlace propio vuelven a aparecer** en la página Reuniones. Si alguna aún no se puede abrir, la página dice cuántas no se muestran y por qué.

## Cómo conseguirla

Si ya tienes Desktop, la app te ofrece la actualización ella sola. Si eres nuevo, descarga WireCat en [wirecat.dev/es/download](/es/download) para macOS, Windows o Linux. La búsqueda rápida necesita wcat, y buscar desde la primera letra necesita wcat 3.5 o posterior. Con un wcat más antiguo la ventana hace la búsqueda completa. En una terminal, `wcat upgrade` actualiza wcat.

La [guía de Desktop](/es/docs/desktop) cubre cada página, cada versión de la 0.9.0 a la 0.12.0 tiene sus propias [notas de la versión en GitHub](https://github.com/WireCatLabs/wirecat-desktop/releases), y las herramientas se describen en los repositorios de [wcat](https://github.com/WireCatLabs/wirecat) y [files](https://github.com/WireCatLabs/files-cli).

Las ideas de qué hacer después van en [la página de ideas](/es/ideas), y las preguntas en [Discord](https://discord.gg/DebENqbRrJ) o en [GitHub](https://github.com/WireCatLabs/wirecat-desktop/issues). Lo leo todo.
