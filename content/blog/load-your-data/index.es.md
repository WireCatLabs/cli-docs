---
title: "Cómo cargar en WireCat todo lo que tienes"
description: "Los servicios se sincronizan solos, y las exportaciones de LinkedIn, WhatsApp y Telegram, tus propias tablas y carpetas de documentos se cargan con un solo comando."
date: 2026-12-01
tags: [release-notes, cli]
author: viacheslav-ptsarev
draft: false
---

Las exportaciones de LinkedIn, WhatsApp y otras apps ahora se cargan en WireCat con un solo comando, sin preparación, y tg mete una exportación de Telegram Desktop directamente en tu historial de Telegram. Todo se queda en tu ordenador, y tu agente busca en ello junto con tus chats. Abajo están todas las formas en que los datos llegan a WireCat.

## Los servicios se sincronizan solos

Si un servicio tiene una herramienta de WireCat, no hay nada que cargar. tg y wa copian tus chats, mail tu correo, una herramienta de CRM como HubSpot copia los negocios con sus contactos, etc. Conectas una vez, y desde entonces cada `sync` carga solo lo nuevo. WireCat Desktop muestra todas las herramientas en la página Herramientas.

Todo lo demás lo carga `wcat records import`. Lee un archivo en tu ordenador y no lo envía a ninguna parte. Siempre va en pareja con `wcat records check` con los mismos argumentos, que muestra qué se añadiría y qué se saltaría, y no escribe nada.

## Exportaciones de otras apps

Casi cualquier app puede darte una copia de tus datos. wcat entiende por los archivos qué tiene delante, y guarda los datos en una cuenta de importación con el nombre que elijas, por ejemplo `import:linkedin`. Cada exportación tiene su propio nombre, así puedes buscar en ella por separado y borrarla con un solo comando.

| Exportación | Comando |
| --- | --- |
| Archivo de LinkedIn (`.zip` o su carpeta) | `wcat records import Basic_LinkedInDataExport.zip --account import:linkedin` |
| Google Contactos (Google CSV) | `wcat records import contacts.csv --account import:google --region es` |
| Libreta de direcciones `.vcf` | `wcat records import contacts.vcf --account import:contacts --region es` |
| Calendario (`.ics` o un `.zip` con ellos) | `wcat records import calendar-export.zip --account import:calendar` |
| Chat de WhatsApp (`.zip` o `.txt`, tal como lo da el teléfono) | `wcat records import 'WhatsApp Chat - Lena Ortiz.zip' --account import:whatsapp --me 'Noor Haddad'` |

`--region` sirve para los números sin `+`. Sin él ese número se guarda, pero no se encuentra a nadie por él. Cargar el mismo archivo otra vez no cambia nada. Las personas se enlazan con las que ya tienes por dirección de correo, número de teléfono o página de perfil, y nunca solo por el nombre, porque así es fácil unir a dos personas distintas. La única excepción es WhatsApp, cuya exportación solo tiene nombres, así que la gente de un chat se queda dentro de su propia cuenta de importación.

**LinkedIn.** Los contactos se convierten en personas con su página de perfil y su cargo, las empresas en organizaciones y las conversaciones en mensajes. Desde el 20 de diciembre LinkedIn quita del archivo de contactos las direcciones de correo, las empresas y los cargos, así que es mejor pedir el archivo antes de esa fecha. Tardan en prepararlo de 10 minutos a un día, y el enlace dura 72 horas. Un archivo que pidas después del 20 de diciembre cárgalo en una cuenta nueva, por ejemplo `import:linkedin-2027`. En la cuenta antigua quitaría las empresas a tus contactos.

**WhatsApp.** La exportación de un chat no tiene zona horaria, y no siempre está claro qué parte de la fecha es el día y cuál el mes. `--me` con tu nombre tal como aparece en el chat marca tus mensajes como enviados por ti. Si por las fechas no se ve el orden, `check` pide `--date-order dmy` o `mdy`, wcat aquí no adivina, y `--timezone Europe/Madrid` fija la zona. Sin `--me` todos los mensajes cuentan como recibidos. Un archivo `.txt` sin el `.zip` se carga con el mismo comando. El chat vive en su propia cuenta de importación, aparte del historial que sincroniza wa.

**Calendario.** Un evento que se repite se guarda como un solo evento con su regla de repetición, sin una copia para cada fecha, y los asistentes con dirección de correo se convierten en personas.

## Telegram se carga en tu perfil

Una exportación de Telegram Desktop en formato JSON es tu propio historial, así que la carga tg, en el perfil de la cuenta de la que salió.

```sh
tg personal import ~/Downloads/Telegram/result.json --dry-run
tg personal import ~/Downloads/Telegram/result.json --yes
```

`personal` aquí es el nombre de tu perfil de tg, pon el tuyo. Los mensajes quedan igual que los guarda la sincronización, así que el siguiente `sync` no añade copias. Los chats de los que saliste también se cargan. No están en la lista de chats, pero la búsqueda los encuentra. Los adjuntos solo se nombran, los archivos en sí no se copian, y se lee un archivo de hasta 256 MB. tg no acepta la exportación de otra cuenta.

## Tus propias tablas

Si los datos no están en ningún servicio, puedes reunirlos en una tabla. Una plantilla te da las columnas:

```sh
wcat records templates show person > people.csv
```

Hay plantillas para personas, empresas, mensajes y más, y `wcat records templates list` las muestra todas. Varias tablas en una carpeta se cargan en una sola ejecución, junto con los enlaces entre archivos. Por ejemplo, el remitente de `messages.csv` se encuentra en `people.csv`, y la empresa de una persona en `companies.csv`. También puedes dar el remitente solo con su correo o su teléfono, y entonces `people.csv` no hace falta. Un archivo JSON con una lista de filas funciona igual que un CSV. Un archivo de la carpeta cuyo nombre no indica un tipo de registro, por ejemplo `README.txt`, detiene toda la carga antes de que se escriba nada.

```sh
wcat records check ./crm-export --account import:crm
wcat records import ./crm-export --account import:crm
```

`check` dice el archivo, la línea y la columna de cada error, así puedes corregir la celda y comprobar otra vez:

```text
refused messages.csv:3 kind: fields.kind is one of sms, chat, email, linkedin, whatsapp, facebook, other (record.invalid)
```

## Una carpeta de documentos y grabaciones

files carga PDF, Word, Markdown y transcripciones `.vtt` y `.srt`.

```sh
files import ~/Documents/contracts --account import:contracts
```

Cada archivo se convierte en un documento. Al ejecutarlo otra vez solo se actualizan los archivos que cambiaron, y un archivo que quitaste de la carpeta se queda en WireCat. Con `--transcribe` files además transcribe las grabaciones con un modelo de voz local, y nada sale de tu ordenador. El modelo se descarga una vez (unos 670 MB), y para `.m4a` y `.wav` hace falta también ffmpeg. `files sources add` añade una sola página web o un solo archivo.

## Desde n8n

Si tus leads y negocios ya pasan por n8n, puedes enviarlos directamente a wcat. El nodo `@wirecat/n8n-nodes-wirecat` se instala en n8n desde Settings → Community Nodes. En él eliges un lead, un negocio, una persona o una empresa y asignas los campos, sin montar JSON a mano. El mismo ID enviado otra vez actualiza el registro en lugar de crear una copia, así que puedes activar sin miedo el reintento en caso de error en n8n. No hay clave de API. n8n se registra en wcat, y tú escribes una vez el código que muestra wcat. El nodo también sabe leer, por ejemplo buscar en todo lo que hay en wcat para un AI Agent de n8n.

Para esto n8n tiene que llegar a wcat por HTTPS, por ejemplo con Tailscale Funnel:

```sh
wcat mcp server start --public-url https://laptop.example.ts.net
```

El [README del nodo](https://github.com/WireCatLabs/n8n-nodes-wirecat) explica cómo configurarlo. `wcat records clear --account n8n:site --yes` borra los datos de prueba, así que es mejor dar a cada workflow su propia cuenta.

## En WireCat Desktop

En la próxima versión de Desktop la página Almacenamiento tendrá un bloque Cargar una exportación. Eliges un archivo o una carpeta, escribes el nombre de la cuenta, pulsas Comprobar y ves qué se añadiría y qué se saltó wcat, y luego pulsas Importar. Para una exportación de Telegram Desktop muestra el comando de tg que hay que ejecutar en una terminal.

## Cómo encontrar lo cargado y cómo quitarlo

```sh
wcat search people 'Mira Olsen'
wcat search all 'harbour drawings' --source import:linkedin
```

Cada resultado dice de qué cuenta viene. Si cargaste algo donde no era, `wcat records clear --account import:linkedin` primero solo cuenta lo que borraría, y con `--yes` lo borra. Las personas a las que diste una etiqueta o una tarea, o que conoce otra fuente, se quedan. Una exportación de Telegram pasa a ser parte de tu historial en tg, y así no se puede quitar.

## Cómo conseguirlo

Necesitas wcat 3.10.5, tg 0.144.1 y files 0.6 o más nuevos. En WireCat Desktop pulsa Actualizar todo en la página Herramientas, o en una terminal ejecuta `wcat upgrade`, `tg upgrade` y `files upgrade`. Cómo pedir cada exportación y qué no se guarda de ella está en la página [Carga tus exportaciones](/es/docs/load-exports).
