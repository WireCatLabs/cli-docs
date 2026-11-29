---
title: "Archivos adjuntos"
---

Envía fotos y documentos desde el terminal, guarda los archivos que te enviaron, escucha notas de voz como texto y encuentra un mensaje por las palabras dentro de su archivo. Así tu agente puede responder a partir de un PDF o un escaneo que llegó a un chat hace semanas.

Enviar, descargar y leer son pasos separados. Una descarga guarda el archivo en esta computadora, y la lectura (extracción) lleva su texto al índice de búsqueda, así que un escaneo descargado sigue siendo una imagen hasta que algo lo lee. El almacén local nunca guarda el archivo en sí, solo sus claves: dónde lo tiene WhatsApp y cómo descifrarlo.

**En esta página:**

1. Qué puedes hacer
2. Lo que puedes enviar
3. Lo que guarda el almacén local
4. Descargar
5. Reenviar
6. Notas de voz y archivos de audio como texto
7. Leer el texto de los archivos
8. Archivos para un agente remoto
9. Conservar copias después de eliminar la fuente
10. Siguiente paso

## Qué puedes hacer

| Tarea | Comando |
| --- | --- |
| Enviar un archivo, una foto, un vídeo o una nota de voz | `wa personal messages send --file`, `--photo`, `--voice` |
| Guardar los archivos de un mensaje, o de un chat completo | `wa personal messages download` |
| Enviar nuevamente un mensaje almacenado, archivo incluido | `wa personal messages forward` |
| Escuche una nota de voz o un archivo de audio como texto | `wa personal messages transcribe` |
| Vea los archivos que conoce el almacén local y que aún necesitan texto | `wa personal attachments list` |
| Leer texto de archivos guardados en el índice de búsqueda | `wa personal attachments extract` |
| Mantén el texto que tu agente leyó de un escaneo o una foto | `wa personal attachments update` |
| Buscar un mensaje por su archivo | `wa personal search messages 'has:file'`, `'content:…'` |

## Lo que puedes enviar

Un mensaje contiene un archivo y el texto se convierte en su título. Un `--photo` y un vídeo `--file` juntos forman un álbum: el texto es el título de la foto y la respuesta es el mensaje de la foto. Sin texto, un teléfono puede mostrarlos como dos mensajes. Un álbum contiene únicamente fotos y vídeos, por lo que se rechaza un documento junto a una foto. Sólo el mensaje de la foto llega a el almacén local; El vídeo está en el chat de WhatsApp. Una foto muestra la pequeña vista previa que muestra el chat antes de descargarse (ni un WEBP ni un video todavía). El envío necesita un comando explícito y pasa los [permisos y límites de envío](./permissions.md) del perfil, como lo hace cualquier envío.

| Archivo | Opción | Lo que obtiene el chat |
| --- | --- | --- |
| Documentos, archivos y cualquier otro archivo | `--file` | Un archivo para descargar, con su nombre |
| JPG, PNG, WEBP | `--photo` | Una foto; `--file` envía el original como un archivo |
| MP4, M4V, MOV | `--file` | Un vídeo reproducible; `--as-file` lo envía como archivo para descargar |
| Grabación de Ogg Opus | `--voice` | Una nota de voz, sola: sin texto ni ningún otro archivo al lado |

```sh
wa personal messages send "Book club" "the agenda" --file agenda.pdf
wa personal messages send "Book club" "us, last week" --photo photo.jpg
wa personal messages send "Book club" --file trip.mp4 --as-file
wa personal messages send "Book club" --voice note.ogg
```

`--filename` cambia el nombre que ven los demás, no el formato. `wa` rechaza un archivo de una carpeta de credenciales o de sus propias carpetas a menos que agregue `--allow-any-file`. WhatsApp no ​​tiene entregas silenciosas o programadas ni publicaciones como otra persona, por lo que `wa` no tiene `--silent`, `--at-time` o `--send-as`.

## Lo que guarda el almacén local

Para cada foto, vídeo, nota de voz, audio, documento y pegatina que llega a el almacén local, `wa` guarda su nombre, tamaño y tipo, y sus claves. Las claves nunca aparecen en una respuesta, en JSON, en la salida de MCP o en eventos `watch`. Un lugar guarda sus coordenadas, nombre y dirección, y una tarjeta de contacto su nombre y la propia tarjeta, por lo que ambos pueden ser reenviados. La tarjeta contiene un número de teléfono, por lo que permanece con las llaves y nunca se muestra. Una ubicación en vivo sólo se mantiene donde estaba.

Dos tipos de mensajes no tienen claves, por lo que `wa` no puede guardar ni reenviar su archivo:

- **Una foto o un vídeo que se puede ver una vez.** Las propias aplicaciones de WhatsApp no guardan ni reenvían uno, por lo que `wa` deja caer sus claves cuando llega.
- **Un mensaje almacenado antes de que `wa` manejara los archivos.** Nombra su archivo, pero no puede recuperarlo.

WhatsApp mantiene un archivo en sus servidores solo por un tiempo limitado, y un archivo que ya no guarda no se descarga. `wa` le pide a tu teléfono que lo cargue nuevamente, como lo hacen las propias aplicaciones de WhatsApp, pero el teléfono cifra la nueva copia con una clave que no comparte con los dispositivos vinculados. La descarga entonces finaliza con `media.retry-failed` ("el teléfono cargó este archivo nuevamente, pero la nueva copia no se descargó") y no guarda nada, en lugar de un archivo roto. Abra el archivo en el teléfono o pídale al remitente que lo envíe nuevamente.

## Descargar

El ID del mensaje `3EB0A1B2C3D4E5F6A7B8` en esta página es ficticio; toma uno real de `messages list -v`.

```sh
wa personal messages download "Book club" 3EB0A1B2C3D4E5F6A7B8 --output-dir ~/Downloads --json
wa personal messages download "Book club" --all --output-dir ./book-club
```

Una descarga recupera el archivo con las claves en el almacén local; el mensaje debe estar ahí, así que mantenga `serve` ejecutándose. Un lugar, una tarjeta de contacto o un archivo sin claves se nombra en `skipped` y no se guarda nada para ello. Un archivo que WhatsApp ya no guarda no se descarga ([lo que guarda el almacén local](#what-the-store-keeps)), y si el teléfono tampoco lo tiene, la descarga finaliza con la salida `6`. `--all` guarda todos los archivos del chat, el más nuevo primero; ejecútelo nuevamente para continuar donde se detuvo. Mientras se ejecuta `serve`, se realiza una descarga a través de su conexión ([una conexión por dispositivo](./sessions.md#one-connection-per-device)).

## Reenviar

```sh
wa personal messages forward "Book club" 3EB0A1B2C3D4E5F6A7B8 --to "Ann Lee"
```

Un reenvío envía nuevamente el texto y el archivo del almacén local, marcados como reenviado, o el lugar o la tarjeta de contacto del almacén local. Necesita el mensaje en el almacén local, con claves para su archivo; de lo contrario se rechaza y no se envía nada, y lo reenvías por teléfono. Un lugar o una tarjeta almacenados en un `wa` antiguo, una ubicación activa y un mensaje con varias tarjetas de contacto se rechazan de la misma manera.

Un reenvío reutiliza las claves del archivo y no comprueba que WhatsApp aún conserva el archivo: comprobarlo significaría descargarlo primero. Un archivo antiguo puede llegar al destinatario como si no se pudiera abrir. Para estar seguro, descárgalo y envíalo como un archivo nuevo.

## Notas de voz y archivos de audio como texto

```sh
wa personal models list kind:audio                    # the speech models, and which are downloaded
wa personal models download parakeet-v3    # once, about 670 MB
wa personal messages transcribe "Book club" 3EB0A1B2C3D4E5F6A7B8 --local
```

En WhatsApp, `transcribe` siempre utiliza un modelo en esta máquina; `--local` lo dice explícitamente y `--model` elige uno. La grabación no sale de tu computadora. Sin un modelo descargado, el comando se detiene con la salida `6` y nombra el modelo a descargar.

Un archivo de audio que alguien envió se escucha de la misma manera: una grabación hecha en otra app, como las Notas de voz del iPhone, llega como archivo, no como nota de voz. Los archivos MP3, FLAC y Ogg no necesitan nada más. AAC y M4A, el formato del iPhone, necesitan `ffmpeg` instalado en esta máquina; sin él, el comando lo indica. Se rechaza el audio de más de una hora.

## Leer el texto de los archivos.

`wa` lee capas de texto por sí mismo: texto sin formato, texto PDF y DOCX, ODT, ODS, XLSX, PPTX y EPUB. El texto dentro de una imagen o un escaneo no se lee de esta manera.

```sh
wa personal messages download "Book club" 3EB0A1B2C3D4E5F6A7B8 --output-dir ./files --extract
wa personal attachments extract --chat "Book club" --download --output-dir ./files
wa personal attachments list 'is:needs_text' --json
wa personal search messages 'content:"reading list"'
```

`--extract` lee los archivos guardados en esta descarga. `attachments extract` lee los archivos ya guardados, o con `--download` guarda primero los que aún no se han descargado. `attachments list` muestra cada archivo, dónde se guardó y si se conserva su texto, nunca el texto en sí.

Tu agente lee un escaneo o una fotografía, con sus propias herramientas de visión. Luego, el agente guarda el texto para que la búsqueda lo encuentre:

```sh
wa personal attachments update "Book club" 3EB0A1B2C3D4E5F6A7B8 --text-file scan.txt
```

Para leer escaneos de forma masiva con la API de un modelo, configura `models.ocr.provider` y `models.ocr.model`, y ejecuta `attachments extract --ocr`. Las imágenes van a ese proveedor solo con un `--ocr` explícito.

## Archivos para un agente remoto

Un agente en esta computadora abre la ruta guardada. Un agente en otra computadora obtiene los bytes de un archivo con `attachments show`, un fragmento de tamaño limitado cada vez, como base64 en JSON; `--page` convierte una página PDF en una imagen, con el paquete opcional `@napi-rs/canvas` instalado donde `wa` puede cargarlo. Consulta [desde el navegador](./remote.md) para conectar dicho agente.

## Conservar copias después de eliminar la fuente

Para conservar un archivo después de que el remitente lo elimine, guarda copias verificadas en el [archivo multimedia independiente](./archive.md#keep-independent-media-copies), con copias de seguridad diarias si las activas.

## Siguiente paso

Busca un mensaje por su archivo con `has:file`, `filename:` o `content:` ([búsqueda](./search.md#files)) y consulta todas las opciones en la [página de comandos](./commands.md).
