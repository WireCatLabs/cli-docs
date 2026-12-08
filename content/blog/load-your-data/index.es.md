---
title: "Carga en WireCat casi cualquier dato tuyo"
description: "Las exportaciones de LinkedIn y WhatsApp, tus propias tablas, carpetas de documentos y demás ahora se cargan en WireCat con un solo comando, y cargarlas otra vez no crea duplicados. Tu agente busca en ellas junto con tus chats y tu correo."
seoDescription: Carga en WireCat exportaciones de LinkedIn y WhatsApp, tablas y carpetas de documentos con un comando, sin duplicados. Tu agente busca en ellas y en tus chats.
date: 2026-12-01
tags: [release-notes, cli]
cover: ./cover.jpg
coverAlt: "Load 17, templates for your tables. Sobre papel lila claro, una terminal que importa una exportación de LinkedIn, y un gato de tinta con delantal azul que trepa por el borde izquierdo con un ratón en la cabeza"
author: viacheslav-ptsarev
draft: false
---

Ahora puedes cargar en WireCat casi cualquier dato tuyo, y tu agente buscará en ellos junto con tus chats y tu correo. Por ejemplo un archivo de LinkedIn con tus contactos y mensajes, una tabla de un CRM antiguo o una carpeta de contratos y demás. Hay muchos formatos - archivos de apps tal cual, CSV, JSON, PDF, audio. Todo se queda en tu ordenador.

Después tu agente responde preguntas que antes chocaban con que los datos estaban en otra aplicación. Por ejemplo quién de LinkedIn te escribió sobre contratación, o con quién te reuniste la primavera pasada.

Creo que a mucha gente le servirá exportar su LinkedIn y buscar en él de verdad, así que lo hice sencillo. Normalmente basta con un comando. Si cargas el mismo archivo otra vez, no cambia nada, y una persona de exportaciones distintas con el mismo correo o teléfono es una sola persona. Abajo enseño qué comando carga qué, cómo preparar tu propia tabla y qué hacer si tu servicio no está.

1. [Qué puedes cargar y cómo](#1-qué-puedes-cargar-y-cómo)
2. [Exportaciones de apps con un solo comando](#2-exportaciones-de-apps-con-un-solo-comando)
3. [Tus propias tablas y los enlaces entre ellas](#3-tus-propias-tablas-y-los-enlaces-entre-ellas)
4. [Documentos, grabaciones de llamadas y n8n](#4-documentos-grabaciones-de-llamadas-y-n8n)
5. [Por qué no habrá duplicados y cómo quitar lo que sobra](#5-por-qué-no-habrá-duplicados-y-cómo-quitar-lo-que-sobra)
6. [Si tu servicio no está](#6-si-tu-servicio-no-está)

## 1. Qué puedes cargar y cómo

Si un servicio tiene una herramienta de WireCat, no hace falta cargar nada. tg y wa copian tus mensajes solos, mail trae tu correo, y un CRM como HubSpot trae las oportunidades con sus contactos y demás. Lo conectas una vez, y después cada `sync` carga solo lo nuevo. Todas las herramientas se ven en WireCat Desktop, en la página Herramientas.

Para todo lo demás hay 3 comandos, y cuál usar depende de lo que tengas:

| Lo que tienes | Con qué se carga | Formato |
| --- | --- | --- |
| Una exportación de una app: LinkedIn, Contactos de Google, un calendario, WhatsApp | `wcat records import` | tal como la da la app, `.zip`, `.csv`, `.vcf`, `.ics`, `.txt` |
| Una exportación de Telegram Desktop | `tg <perfil> import` | `result.json` |
| Tus propios datos: personas, empresas, oportunidades, mensajes, reuniones | `wcat records import` | CSV según una plantilla, o JSON |
| Documentos y grabaciones | `files import` | PDF, Word, Markdown, `.vtt`, `.srt`, audio |

Los tres leen el archivo en tu ordenador y no lo envían a ningún sitio. Una carga con wcat va a su propia cuenta de importación (es solo un nombre que le das a la carga, por ejemplo `import:linkedin`), así puedes buscar en ella por separado y quitarla con un solo comando. Una exportación de Telegram va directamente a tu historial de tg, de eso hablo abajo.

## 2. Exportaciones de apps con un solo comando

Casi cualquier aplicación puede darte una copia de tus datos, y wcat entiende por los archivos qué tiene delante, no hay que preparar nada. Por ejemplo un archivo de LinkedIn:

```sh
wcat records check Basic_LinkedInDataExport.zip --account import:linkedin
wcat records import Basic_LinkedInDataExport.zip --account import:linkedin
```

`check` no escribe nada, solo muestra qué se añadirá y qué se saltará, e `import` es el que carga. Después tienes en la búsqueda tus contactos con su cargo y su página de perfil, sus empresas y tus mensajes.

Por cierto, a partir del 20 de diciembre LinkedIn quita del archivo de contactos el correo, las empresas y los cargos, así que mejor pide el archivo antes de esa fecha. Lo preparan en entre 10 minutos y un día, y el enlace dura 72 horas. Si pides el archivo después del 20 de diciembre, cárgalo en una cuenta nueva, por ejemplo `import:linkedin-2027`, si no, en la antigua quitará las empresas a tus contactos.

Con las demás es igual:

| Exportación | Comando |
| --- | --- |
| Contactos de Google (Google CSV) | `wcat records import contacts.csv --account import:google --region es` |
| Una agenda `.vcf` | `wcat records import contacts.vcf --account import:contacts --region es` |
| Un calendario (`.ics` o un `.zip` con ellos) | `wcat records import calendar-export.zip --account import:calendar` |
| Un chat de WhatsApp (`.zip` o `.txt`) | `wcat records import 'WhatsApp Chat - Lena Ortiz.zip' --account import:whatsapp --me 'Noor Haddad'` |

`--region` sirve para los números sin `+`. Sin él ese número se guarda, pero no puedes encontrar a la persona por él. En WhatsApp pon en `--me` tu nombre tal como aparece en el chat, si no, todos los mensajes contarán como recibidos.

La exportación de WhatsApp no tiene zona horaria, la hora se lee en la zona de tu ordenador, y `--timezone Europe/Madrid` pone otra. Y no siempre está claro qué parte de la fecha es el día y cuál el mes. Entonces `check` pide `--date-order dmy` o `mdy`, wcat aquí no adivina. Una reunión del calendario que se repite cada semana se guarda una vez, no como una copia por cada fecha.

La exportación de Telegram Desktop (JSON) la carga el propio tg, porque es tu propio historial. Cárgala en el perfil desde el que la hiciste (`personal` aquí es el nombre del perfil, pon el tuyo):

```sh
tg personal import ~/Downloads/Telegram/result.json --dry-run
tg personal import ~/Downloads/Telegram/result.json --yes
```

Así entran en la búsqueda también los chats de los que saliste hace tiempo. De los adjuntos quedan solo los nombres, los archivos no se copian. tg lee un archivo de hasta 256 MB, así que un chat grande mejor expórtalo aparte, y no acepta la exportación de una cuenta ajena.

En la próxima versión de WireCat Desktop podrás hacer lo mismo con el ratón. En la página Analítica, en la pestaña Almacenamiento, aparecerá el bloque Cargar una exportación - eliges un archivo o una carpeta, escribes el nombre de la cuenta, pulsas Comprobar y ves qué se añadirá, y después Importar. Para una exportación de Telegram muestra el comando de tg que hay que ejecutar en una terminal.

## 3. Tus propias tablas y los enlaces entre ellas

Si no hay una exportación lista, por ejemplo tus datos están en un Excel de clientes o en un CRM que solo da CSV, puedes cargarlos como tu propia tabla. Qué columnas hacen falta lo muestra la plantilla:

```sh
wcat records templates show person > people.csv
```

Hay 17 plantillas, además de personas y empresas hay, por ejemplo, facturas e incluso un extracto bancario, `wcat records templates list` las muestra todas. A cada fila le das tu propio `external_id`, y con él una tabla hace referencia a otra. Por ejemplo una persona en `people.csv` tiene `c-harbour` en la columna `organization`, y `companies.csv` tiene una fila con ese id. Varias tablas en una carpeta se cargan en una sola ejecución junto con los enlaces:

```sh
wcat records check ./crm-export --account import:crm
wcat records import ./crm-export --account import:crm
```

El remitente de un mensaje también puedes indicarlo solo con un correo o un teléfono, y entonces `people.csv` no hace falta. Un archivo cuyo nombre no dice qué contiene, por ejemplo `README.txt`, detiene la carga de la carpeta antes de que se escriba nada. En lugar de CSV sirve JSON con las mismas columnas, es cómodo si los datos los da un script.

Si hay un error en algún sitio, `check` muestra el archivo, la fila y la columna - corriges la celda y compruebas otra vez:

```text
refused messages.csv:3 kind: fields.kind is one of sms, chat, email, linkedin, whatsapp, facebook, other (record.invalid)
```

## 4. Documentos, grabaciones de llamadas y n8n

Una carpeta de documentos o grabaciones la carga files, y después tu agente busca en cada archivo:

```sh
files import ~/Documents/contracts --account import:contracts
```

Con `--transcribe` files además transcribe las grabaciones con un modelo que funciona en tu ordenador, no sale nada fuera. El modelo se descarga una vez con `tg models download parakeet-v3` (unos 670 MB), y para `.m4a` y `.wav` también hace falta ffmpeg. Un archivo que luego quitas de la carpeta se queda en WireCat.

Si tus leads y oportunidades ya pasan por n8n, puedes enviarlos directamente a wcat con el nodo `@wirecat/n8n-nodes-wirecat`. En él eliges qué enviar (un lead, una oportunidad y demás) y emparejas los campos, no hace falta montar JSON a mano. No hay clave de API, n8n se registra en wcat, y una vez introduces el código que muestra wcat. Para eso wcat tiene que ser accesible desde n8n por HTTPS, por ejemplo con Tailscale Funnel, y tu ordenador tiene que estar encendido, si no, el nodo devuelve un error. Cómo configurarlo está en el [README del nodo](https://github.com/WireCatLabs/n8n-nodes-wirecat).

## 5. Por qué no habrá duplicados y cómo quitar lo que sobra

Las exportaciones hay que hacerlas varias veces, el mismo LinkedIn o una tabla del CRM después de cada cambio. Y con duplicados tu agente ve dos personas en lugar de una, y la mitad del historial acaba en la que no es. Por eso lo hice así:

- **El mismo archivo otra vez** no cambia nada. Al final `import` dice cuántos registros se crearon, se actualizaron y se quedaron como estaban.
- **En tu propia tabla** wcat reconoce una fila por su `external_id`. Cambiaste una celda y cargaste otra vez - no aparece un segundo registro. Las oportunidades, los mensajes, las reuniones y los documentos se actualizan, pero las facturas, los contratos y demás registros de dinero wcat no los sobrescribe por su cuenta, solo dice en el informe que cambiaron en el origen.
- **Las personas de exportaciones distintas** se unen por correo, teléfono o página de perfil. Las empresas de tus tablas se unen por dominio o identificador fiscal, pero en las exportaciones una empresa solo tiene nombre, y esas no se unen. Una persona de LinkedIn con el mismo correo que en Contactos de Google es una sola persona, y tu agente ve los dos historiales.
- **Solo por el nombre** wcat no une personas de fuentes distintas, porque dos Ana García distintas se unen con demasiada facilidad. Las personas de un chat de WhatsApp, donde no hay nada más que el nombre, se quedan dentro de su cuenta de importación. Dentro de ella dos Anas de chats distintos se convierten en una sola persona, así que los chats con tocayos mejor cárgalos en cuentas distintas.
- **Telegram** guarda los mensajes igual que la sincronización, por sus números, y el siguiente `sync` no añade copias.
- **files** al ejecutarse otra vez actualiza solo los archivos que cambiaron, pero un archivo renombrado o movido se convierte en un segundo documento.
- **n8n** con el mismo ID actualiza el registro, así que puedes activar sin miedo el reintento ante error en n8n.

Aun así hay huecos. Contactos de Google no da a un contacto su propio id, y una persona a la que cambiaste el número o el nombre y que no tiene correo llega como otra persona en la siguiente exportación. Lo mismo pasa con los números de un `.vcf` sin `--region`, y un mensaje de WhatsApp que se editó entre exportaciones llega como un mensaje nuevo. Las tarjetas `.vcf` con esos números `check` las nombra de antemano.

Puedes buscar justo después de cargar, y tu agente busca igual:

```sh
wcat search people 'Mira Olsen'
wcat search all 'harbour drawings' --source import:linkedin
```

En cada resultado se ve de qué cuenta viene. Si cargaste en el sitio equivocado, `wcat records clear --account import:linkedin` primero solo cuenta lo que borrará, y con `--yes` lo borra. Las personas a las que diste una etiqueta o una tarea, o que conoce otra fuente, se quedan. Una exportación de Telegram pasa a ser parte de tu historial de tg, y así no se puede quitar.

## 6. Si tu servicio no está

Entonces hay 2 opciones. La rápida es exportar los datos del servicio a CSV y cargarlos según una plantilla, como en la sección 3.

La segunda es hacer tu propio CLI. Todas las herramientas de WireCat las monto a partir de la plantilla [cli-template](https://github.com/WireCatLabs/cli-template), y es abierta. Le das la dirección de la descripción de la API (OpenAPI, Swagger, Google Discovery), y monta un CLI donde cada operación es un comando, más un servidor MCP y una skill para tu agente. Con PokeAPI pasan 26 segundos desde la dirección de la descripción hasta 102 comandos que funcionan, incluida la descarga de la plantilla:

```sh
npx @wirecat/cli-template new my-cli --preset generic --spec-url <dirección de la descripción>
```

Y si quieres que los datos del servicio se sincronicen en WireCat, como los de tg o HubSpot, eso se describe en un solo config. Así salieron attio, linear y wordpress en 3 días, lo conté en detalle en el post [Un CLI para tu propio servicio a partir de un solo config](/es/blog/a-cli-from-one-config).

Necesitas wcat 3.10.5, tg 0.144.1 y files 0.6 o más nuevos. En WireCat Desktop pulsa Actualizar todo en la página Herramientas, y en una terminal ejecuta `wcat upgrade`, `tg upgrade` y `files upgrade`. Cómo pedir cada exportación y qué no se guarda de ella está en la página [Carga tus exportaciones](/es/docs/load-exports). Si tu servicio no está y con la plantilla no te sale, escribe en el tema Ayuda de nuestro Telegram, te ayudo.
