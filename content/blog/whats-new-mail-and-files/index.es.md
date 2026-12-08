---
title: "La búsqueda solo lee, y el correo conoce todas tus direcciones"
description: "Buscar en tg y en el correo ya no cambia tu archivo, el correo cuenta como tuyas todas tus direcciones, y los archivos de Word y Excel en Google Drive se editan en su sitio con historial."
seoTitle: La búsqueda solo lee y el correo reconoce tus direcciones
seoDescription: Buscar en Telegram y en el correo ya no cambia tu archivo, el correo reconoce todas tus direcciones y Word y Excel en Google Drive se editan con historial.
date: 2026-12-18
tags: [release-notes, cli]
cover: ./cover.jpg
coverAlt: "Mail aliases. Sobre papel lila claro, una terminal con los nuevos comandos de correo y búsqueda, y un gato de tinta con delantal azul que saluda asomado por el borde de arriba"
author: viacheslav-ptsarev
draft: false
---

La búsqueda en tg y en mail ahora solo lee y no guarda nada en tu archivo. El correo conoce todas las direcciones desde las que escribes, y un agente puede editar archivos de Word y Excel directamente en Google Drive, con la opción de recuperar lo que reemplazó.

## Buscar ya no cambia tu archivo

La búsqueda en tg y en mail sigue preguntando también al servidor, pero lo que solo encontró el servidor aparece primero, marcado con `server` en su línea, y no entra en tu archivo. Así un agente que busca algo no cambia nada por el camino.

Para guardar lo que encontró el servidor hay un comando aparte. La respuesta de la búsqueda te lo dice.

```sh
tg work messages sync --query 'vacaciones'
mail personal sync --query 'factura de noviembre'
```

En mail, `sync --query` guarda solo lo que encontró el servidor y no mueve el punto desde el que sigue leyendo un `sync` normal. Con las reuniones de Zoom pasa lo mismo, `zm work meetings list` y `meetings show` ya no escriben en el archivo, y las guarda `zm work meetings sync --query 'planificación'`.

## El correo cuenta como tuyas todas tus direcciones

Si escribes desde varias direcciones en un mismo buzón, puedes nombrarlas.

```sh
mail personal config set aliases me@work.example.com,me.alias@example.com
```

El correo desde esa dirección es tuyo, y el que llega a ella va dirigido a ti, así que `review --unanswered` y `tasks agenda` ven que debes una respuesta. La dirección compartida de un equipo no va aquí, porque el correo de tus compañeros desde ella también contaría como tuyo. Solo tú puedes fijarlas, en una terminal, un agente no puede. Con Gmail y el inicio de sesión de Google no hace falta nada, mail lee tus direcciones "send as" de Gmail en cada `sync`. Y todo lo que está en la carpeta Enviados es tuyo, salga desde la dirección que salga.

## Todos tus boletines en una lista

`wcat review subscriptions list` muestra los boletines y listas de correo que recibes, una fila por lista, los más recientes primero. Cada fila dice cuántos correos llegaron, cuándo llegó el último y cómo darte de baja, con un enlace o una dirección, y si basta con un clic. wcat nunca te da de baja por su cuenta, eso lo decides tú. `type:promotion` deja solo la publicidad, y `--source email:work` un solo buzón.

## Edita Word, Excel y texto directamente en Google Drive

Un agente puede leer un `.docx`, `.xlsx`, Markdown o CSV subido a Drive y cambiarlo en su sitio, un párrafo de un documento, una celda de una hoja o todo el texto de un archivo. Antes de escribir, drive comprueba que el archivo no ha cambiado desde que se leyó, y el contenido reemplazado se queda en tu ordenador. `drive personal files history` muestra esas versiones y `drive personal files restore` devuelve la que quieras. Google Docs y Sheets no se editan así, drive te dice el comando que les sirve.

drive también guarda las versiones anteriores de cada documento sincronizado (`drive personal documents history`) y un registro de cambios. Para ver qué se añadió, cambió o borró en el último día

```sh
drive personal changes --since 1d
```

Las versiones se guardan un año, `keep_versions_for_days` lo cambia.

## Los escaneos y las imágenes se leen como texto

Un PDF sin capa de texto y las imágenes JPEG, PNG y WebP ahora se leen al sincronizar Google Drive y Yandex Disk. En las carpetas de notas, files lee las imágenes, y los PDF escaneados si el paquete `@napi-rs/canvas` está instalado junto a files. Por defecto lo hace el programa `tesseract` en tu ordenador, en ruso e inglés, sin descargar nada. En `read_scans` puedes elegir un modelo de Anthropic u OpenAI, y entonces cada página va a él y se paga por página. En Drive y en Disk se leen hasta 20 páginas por archivo y 100 por sincronización, y también las páginas escaneadas de lado, si está instalado `tesseract-ocr-osd`. Drive y Disk además leen más formatos, como el `.doc` antiguo, `.pptx`, OpenDocument y EPUB.

## La sincronización de ydisk no manda a la papelera el archivo equivocado de tu Disk

Cuando una sincronización o la resolución de un conflicto borra o reemplaza un archivo en Disk, ydisk primero compara su id con el que recuerda. Si en esa ruta ahora hay otro archivo, aunque tenga el mismo contenido, se queda donde está y la sincronización muestra un conflicto. Lo borrado sigue yendo a la papelera de Disk, nada se borra para siempre.

## Notas y personas

Una nota que files ya ha leído se puede vincular a una persona, y aparece en su contexto en wcat.

```sh
files notes links add telegram:'Lucía Ortega' ~/Notes/People/Lucia.md
```

`files notes show note:12 --max-chars 2000` lee solo el principio de una nota larga, y `wcat show` ahora da el texto de una nota o un documento directamente, los primeros 2000 caracteres, así el agente no tiene que abrirla otra vez.

## Cosas más pequeñas

- **Las transcripciones de Zoom** se leen hasta 100 MiB, antes 10 MiB.
- **El servidor para agentes del correo y de Zoom se inicia desde WireCat Desktop**, en la página de la herramienta.
- **`files doctor`** vuelve a revisar las carpetas de notas, por ejemplo una carpeta que ya no existe o dos que se solapan.

## Cómo conseguirlo

En WireCat Desktop pulsa **Actualizar todo** en la página de herramientas, e iniciar los servidores del correo y de Zoom desde él llegó con Desktop 0.10. En una terminal, cada herramienta tiene su propio comando.

```sh
tg upgrade
mail upgrade
drive upgrade
ydisk upgrade
files upgrade
zm upgrade
wcat upgrade
```

Qué cambió en cada versión está en el CHANGELOG de cada herramienta en GitHub, por ejemplo en el de [mail](https://github.com/WireCatLabs/mail-cli/blob/main/CHANGELOG.md), [drive](https://github.com/WireCatLabs/drive-cli/blob/main/CHANGELOG.md) y [ydisk](https://github.com/WireCatLabs/ydisk-cli/blob/main/CHANGELOG.md) (en inglés). Cómo funciona cada herramienta está en la documentación, por ejemplo [correo](/es/docs/mail), [Google Drive](/es/docs/drive) y [Yandex Disk](/es/docs/ydisk).
