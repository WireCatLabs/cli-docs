---
title: "Uso diario"
---

Guarda tu buzón en tu ordenador y deja que tu agente lo lea, lo ordene y lo responda. Conectas un buzón, lo mantienes
al día con un temporizador y ves qué puede hacer tu agente con él: encontrar un correo, listar a quién debes una
respuesta, ordenar el buzón con opción de deshacer y redactar respuestas que envías tú.

Cada comando empieza por un perfil, un nombre que eliges para un buzón (`personal` en los ejemplos). Las referencias,
los ids y los cursores de los ejemplos son inventados (`me%40example.com`, `5b0e1c2a@example.com`): usa los que den tu
búsqueda, tu ejecución o tu lista.

**En esta página:**

1. [El perfil va primero](#the-profile-comes-first)
2. [Conectar un buzón](#connect-a-mailbox)
3. [Revisión: qué hay de nuevo, qué debes y qué esperas](#review-what-is-new-what-you-owe-what-waits)
4. [Bandeja de entrada: el correo nuevo ordenado por un modelo de IA](#inbox-new-mail-sorted-by-an-ai-model)
5. [Buscar en tu correo](#search-your-mail)
6. [Exportar el correo](#export-mail)
7. [Mirar antes de sincronizar y traer un archivo](#look-before-you-sync-and-bring-in-an-archive)
8. [Ordenar el buzón](#organise-the-mailbox)
9. [Borradores](#drafts)
10. [Tus propias etiquetas](#your-own-tags)
11. [Enviar, responder y reenviar](#send-reply-and-forward)
12. [Agentes](#agents)
13. [Salida para scripts](#output-for-scripts)

## El perfil va primero

Un perfil es un nombre que eliges para una cuenta. Es la primera palabra de todo comando que usa una cuenta:

```sh
mail personal folders list
```

`MAIL_PROFILE=personal` hace lo mismo para una sesión de la terminal. Nunca se da un perfil por supuesto, ni siquiera el único: un
comando sin perfil se detiene con el código de salida 2 y muestra los perfiles de este ordenador.

## Conectar un buzón

Primero prepara el buzón: activa IMAP y crea una contraseña de aplicación. [Preparar el buzón](./providers.md) tiene los pasos
de cada proveedor, y `session start` también los imprime.

```sh
mail personal session start --address me@example.com # new profile: finds the server, shows the steps, asks for the app password.
mail personal session start                 # an existing profile: asks for the app password again (checked, kept in the keyring)
mail personal account check                 # logs in and lists what the server supports
mail personal folders list                  # folders with role and counts
mail personal sync --since-time 2026-10-01  # reads new mail into the shared store; stored mail is skipped
```

`session start` en un perfil nuevo debe encontrar el servidor de correo. Primero mira en su tabla de
[proveedores](./providers.md). Después mira el registro MX del dominio. Después consulta la lista de servidores de correo de
Thunderbird y el archivo de ajustes del propio dominio. Si ninguno conoce el servidor, fíjalo tú con `--host`, `--port` y
`--security`, o nombra un proveedor de la tabla: `--provider yandex`.

En una terminal, `session start` pregunta lo que falta: el proveedor y la dirección. Sin terminal no pregunta nada. Entonces la
falta de `--address` o de la contraseña es un error, y lee la contraseña de `MAIL_PASSWORD`. El perfil se guarda solo después
de que el servidor acepte la contraseña de aplicación. Outlook.com y Microsoft 365 solo aceptan OAuth, así que `session start` abre el navegador
para ellos ([conectar Outlook](./outlook.md)). Para cambiar el servidor de un perfil existente, usa `config set` o un nombre de perfil nuevo.

`session start` toma la contraseña de la terminal o de `MAIL_PASSWORD`. Nunca la toma de una opción ni de una dirección. Cuando
el servidor la acepta, `mail` la guarda en el llavero del sistema operativo. Si el llavero falla, `mail` la guarda en un archivo
privado y lo avisa una vez por stderr. `--credential-storage file` elige el archivo; no lo recomendamos. Si `mail` no tiene
contraseña, lee la que dejó Himalaya (`secret-tool`, servicio `himalaya`, cuenta el nombre del perfil). Así una configuración
existente de Himalaya no necesita una contraseña nueva.

`sync` lee INBOX y la carpeta Sent; en Gmail lee All Mail, porque el correo archivado sale de INBOX. `--folder` o el
ajuste `folders` del perfil indican otras carpetas. Lee los últimos 30 días: el ajuste `sync_since` del perfil lo cambia
(`mail personal config set sync_since 1y`), y `--since-time` lo cambia para una ejecución. Lee primero el correo más nuevo. `--max-messages` limita el correo nuevo de
una ejecución. `--rescan` lista de nuevo toda la ventana. Guarda el texto y las cabeceras, y el texto de cada adjunto que
puede leer, no los archivos. Lee adjuntos de hasta 10 MB cada uno: los ajustes del perfil `read_attachments` (`false` no
lee ninguno) y `max_attachment_mb` lo cambian, y `--no-attachments`, `--attachments` y `--max-attachment-mb <n>` lo
cambian para una ejecución. Un archivo sin leer conserva su nombre y su tamaño. `messages show` de un correo con un
archivo así vuelve a leer ese correo del servidor, cada adjunto sea cual sea su tamaño, y muestra el texto; `--offline`
muestra el correo guardado. Para conservar un archivo, usa `attachments download`. Las reglas de la cuenta (`mail personal rules`) también valen
aquí: el correo que nombra una regla de omisión no se lee, y una regla de sobre conserva solo su remitente, su fecha y su
tamaño.

Un buzón grande no cabe en una sola ejecución. `sync` tiene un presupuesto de peticiones al servidor, fijado por su plazo: 15
minutos en una terminal, 45 segundos por MCP. `--timeout` cambia el plazo. `--max-pages` reduce el presupuesto. La ejecución
guarda lo que leyó, responde `state: partial` y da el mismo comando en `next`. Ejecútalo otra vez para continuar.
`mail personal status` muestra cuánto lleva la sincronización.

Para mantener un perfil al día, pon su sync en un temporizador (systemd, launchd o el Programador de tareas):
`mail personal schedule command mail-personal --every 5m -- sync`. `mail personal schedule list` muestra cada programación y cómo fue su
última ejecución, y `doctor` avisa cuando una ejecución falla una y otra vez.

Yandex no da identificador de mensaje. Con un servidor así, `sync` lista solo el número, los indicadores, la fecha y el tamaño de
cada mensaje, y descarga cada mensaje nuevo una vez. Omite el correo guardado por ese número, así que una nueva ejecución no lee
nada dos veces. No detecta el correo borrado en el servidor ni los indicadores cambiados en el correo que omite. `--rescan` hace
ambas cosas. También mueve una respuesta guardada que está fuera de su hilo al hilo del primer correo al que responde,
hasta `--since-time`. `rethreaded` dice cuántas movió.

A veces el servidor no puede responder por un mensaje (Yandex responde `NO [UNAVAILABLE]` a algunos). `sync` lo pide otra vez al
final de la ejecución. Si sigue fallando, `sync` lo cuenta en `unreadable` y lo deja para la siguiente ejecución.

A veces el servidor cierra la conexión. `sync` espera 1, luego 3, luego 10 segundos, con una pequeña variación aleatoria para que
muchas ejecuciones no reintenten a la vez. Después se reconecta. Comprueba que el servidor sigue numerando el correo de la
carpeta igual, y continúa desde la petición fallida mientras lo permitan el presupuesto y el plazo. Si sigue fallando, la
respuesta conserva el código propio del error de red como `cause_code`, y `mail runs show` lo muestra.

## Revisión: qué hay de nuevo, qué debes y qué esperas

`review` lee el correo que guardó sync y no pregunta nada al servidor. Usa las palabras de tg:

```sh
mail personal review "date>2h"            # every email, yours too, in threads that changed in the last 2 hours
mail personal review --new                # what changed since the last `review --new`; 3 days back the first time
mail personal review --unanswered 1d      # threads whose newest email came to you (To or Cc) and has no answer for a day
mail personal review --waiting 7d         # threads where you wrote last and nobody answered for a week
mail personal review "bulk:false"         # leave out threads of mail sent to many, lists and envelopes
```

Se muestran todos los correos, también los enviados a muchos; el `email` de cada elemento indica `bulk`, `list_id` y
`rule_id` junto a la puntuación del remitente, para que tú o un agente podáis ordenarlos. El correo más reciente que la
última sincronización terminada espera a la siguiente revisión. `--new` guarda un punto por buzón y lector: el tuyo, el
de un agente por MCP y uno por cada ejecución programada, así que una programación nunca mueve el tuyo. Sin fecha,
`--unanswered` y `--waiting` miran los hilos activos en los últimos 30 días.
`wcat tasks agenda --source email:me@example.com` lista los mismos hilos que debes o que esperan respuesta.

Un agente o una cadena de proceso que trata tu correo guarda su propia marca de hasta dónde llegó, en el almacén
compartido y por el orden en que se guardó el correo, así que el correo guardado tarde, con una fecha antigua, no se
salta:

```sh
mail personal review --holder mail-triage --json        # what is stored past its mark; the answer gives a cursor
mail personal messages acknowledge --holder mail-triage --cursor 9123.1762090000000   # once processed: move the mark there
mail personal status                                    # how far each holder got, what it held and skipped
```

La marca solo avanza. El correo enviado a muchos, los sobres y los borradores se saltan y se cuentan; un correo que aún
se está leyendo entero (parcial) se retiene hasta que lo esté, como máximo 7 días. Un titular nuevo empieza por el correo
guardado ahora.

## Bandeja de entrada: el correo nuevo ordenado por un modelo de IA

`inbox` envía los hilos que cambiaron desde su última ejecución al modelo de IA que elegiste, y pone cada uno en
necesita respuesta, para leer o puede esperar, con un motivo de una línea. El correo va directo a ese modelo, sin ningún agente
en medio, así que también sirve un Ollama local. El modelo se elige una vez para todas las herramientas de WireCat, en WireCat Desktop
o con `wcat models ai set`.

```sh
mail personal inbox                       # sort what is new, then list every sorted thread, answer first
mail personal inbox --max-messages 20     # send at most 20 emails in this run; the rest wait for the next
mail personal inbox --offline --json      # list what is sorted and send nothing
mail personal schedule command mail-inbox --every 1h -- inbox --yes   # sort new mail every hour
```

De cada hilo envía el asunto, los remitentes y sus 3 correos más nuevos sin el correo citado ni la firma, como mucho
1500 caracteres cada uno. El correo enviado a muchos no se envía. Una ejecución envía como mucho 40 correos y unos
60000 tokens (`--max-messages`, `--max-tokens`). Si el modelo está fuera de este ordenador, los ajustes `local only` y `wcat models
chats` deciden si el correo puede ir a él. Cuando piden preguntar antes, una ejecución en una terminal te
pregunta, y una programada necesita `--yes`. A un agente se le rechaza: lee `review --new` y ordena el correo él mismo.
Un hilo que respondiste sale de la lista en la siguiente ejecución. `review` también muestra el veredicto, como
`email.inbox`.

## Buscar en tu correo

`mail` busca y lee el correo que sincronizó su perfil, en el almacén local, y pregunta al servidor de correo por lo que
`sync` aún no ha leído (`--backend archive` se queda en el almacén). Una búsqueda nunca escribe en el almacén:

```sh
mail personal search messages invoice                                  # best match first, any form of the word
mail personal search messages 'from:ann@example.com has:attachment date>30d'
mail personal search messages 'list:github.com is:unread' --newest     # a mailing list, newest first
mail personal messages show 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E' # the whole email and its attachments' text
mail personal conversations list emails_count>1                        # threads, newest first
mail personal conversations show 'chat:email/me%40example.com/thread-1' # one thread, oldest first
```

El lenguaje de consulta es el que usan todas las CLI de WireCat ([guía de búsqueda](https://wirecat.dev/en/docs/search)):
`from:`, `to:`, `cc:`, `subject:`, `mailbox:` o `label:`, `list:` (un List-Id o su dominio), `is:unread`,
`has:attachment`, `filename:`, `content:` (el texto de los adjuntos), `size>` y `date:`. Cada comando lee solo el buzón
de su perfil; [wcat](https://github.com/WireCatLabs/wirecat/blob/main/docs/mail.md) busca en todos los buzones junto con tus mensajes y notas
(`wcat search mail`, `wcat search all`). El almacén guarda texto, no el mensaje original, así que no hay código fuente
en bruto que mostrar.

`search messages` también pregunta al servidor de correo, así que se encuentra además el correo que sync aún no ha leído:
en Gmail con su propia búsqueda sobre All Mail, en otros servidores con IMAP SEARCH en INBOX, Sent y Archive (o las
`folders` del perfil). La misma consulta decide lo que encuentra el servidor, y nada de ello se guarda. Cada resultado
dice `found_in`: `archive`, `server` o `both`. Un resultado `server` está solo en el servidor (`found_in: "server"` en
`--json`, una marca `· server` en su línea en la terminal) y va primero; `messages show` lo lee cuando
`mail personal sync --query '<query>'` lo ha guardado, y el campo `next` de la respuesta da ese comando. `--backend archive` se queda en el almacén, `--backend server` responde solo lo que encontró el servidor, y `--server-time 20s` espera más que el valor por defecto: 5 segundos, 20 en Yandex, cuya búsqueda en un INBOX grande
tarda de 5 a 7 segundos. La espera siempre termina antes del plazo del propio comando, así que un servidor lento da una
respuesta parcial, no un timeout. Una búsqueda descarga solo los primeros 256 KiB de cada mensaje que encuentra el servidor,
y la respuesta dice cuándo uno era mayor (`search.server-partial`). `sync --query` guarda ese mensaje con su texto y sin
sus adjuntos, y el siguiente `sync` lo lee entero y dice cuántos en `partial_emails` (`completed`, `left`); uno que el servidor ya no entrega donde se guardó se
descarta tras tres intentos y se cuenta en `stuck`, y sigue legible sin sus adjuntos. El
servidor lee palabras, `from:`, `to:`, `cc:`, `subject:`, `body:`, `is:` y `date:`; el resto de la consulta se aplica a lo que
devuelve. IMAP SEARCH encuentra partes de palabras y ninguna otra forma de una palabra, así que un servidor puede perder un
resultado que el almacén, con todas las formas, encuentra tras sync. `permissions.messages.server-search=deny` en el perfil
desactiva la búsqueda en el servidor.

El correo de un remitente cuyo correo parece spam o estafa va después del resto de una página; `--plain-order` mantiene el
orden que dan las palabras. `messages show` da los primeros 4000 caracteres del texto de cada adjunto; `--full` da todo
y el cuerpo HTML. `--before-n` y `--after-n` añaden los correos de alrededor en su hilo.

## Exportar el correo

El almacén guarda texto, no el mensaje original, así que `messages export` vuelve a leer los originales del servidor.
Selecciona con la misma consulta que `search messages` y escribe una carpeta privada (modo 700, archivos 600):

```sh
mail personal messages export 'from:ann@example.com' --output-dir ~/mail-backup     # one mbox file per folder
mail personal messages export --folder INBOX --format maildir --output-dir ~/Maildir # Maildir++, for mu and notmuch
mail personal messages export 'date>30d' --max-messages 500 --output-dir ~/mail-backup --resume
mail personal stats messages top --by list --limit 10                          # which lists send the most
```

`stats messages show` cuenta el correo guardado que coincide con una consulta, recibido y enviado, por día natural, semana
(con el lunes como clave) o remitente, en `--timezone`. Solo recuentos, y no registra ninguna búsqueda:

```sh
mail personal stats messages show --by day --timezone Europe/Madrid -- 'date>=30d'
# {"item":{"by":"day","received":14,"sent":3,"rows":[{"key":"2026-11-01","name":null,"received":4,"sent":1}]}}
mail personal stats messages show --by sender --limit 10                       # by sender counts received mail only
```

- **Qué se escribe.** Cada mensaje tal como lo guarda el servidor, byte a byte, en cada carpeta en que está archivado
  (Gmail archiva un mensaje en All Mail e INBOX a la vez: pasa `--folder` para exportar una). Los archivos mbox son
  mboxrd: una línea del cuerpo que empieza por la palabra From recibe un `>` delante. Los nombres de archivo de Maildir
  llevan el estado de leído (`S`) y destacado (`F`).
- **Nunca sobre lo que hay.** Se rechaza una carpeta que ya tiene algo. `--resume` continúa una exportación empezada allí
  (un archivo de diario, `.mail-export.jsonl`, lista lo que está hecho y la longitud de cada archivo mbox después);
  `--replace` escribe en cualquier carpeta sobre archivos del mismo nombre y no borra nada.
- **Por partes.** Una ejecución se detiene en `--max-messages`, `--max-pages` o antes de su plazo y dice `state: "partial"`;
  ejecútala otra vez con `--resume`. El correo para el que el almacén no tiene UID (haz sync otra vez) o que el servidor
  ya no tiene se cuenta, no se escribe.

## Mirar antes de sincronizar y traer un archivo

`account inspect` lee del servidor las cabeceras del correo del buzón, no guarda nada y lo agrupa por lista de correo o
remitente, el grupo más grande primero, para que decidas qué conservar antes de un primer `sync` grande:

```sh
mail gm account inspect                                    # every email the profile's folders hold
mail gm account inspect --since-time 2025-01-01 --limit 20
mail gm account inspect --domain-age                       # also asks when each sender's domain was registered
mail gm messages import ~/Takeout/Mail/archive.mbox         # a Google Takeout file of the same Gmail account
```

- **Qué muestra un grupo.** Cuántos correos y MB, la parte sin leer y la enviada a muchos, los años, si respondiste, una
  sugerencia `skip` y una puntuación: cuánto se parece el remitente a spam, una estafa o un robot. Los tipos de correo que
  casaría una regla integrada cierran la lista; `rules add --kind <kind> --do envelope` convierte un tipo en regla.
- **Antigüedad del dominio del remitente.** Un dominio registrado pocos meses antes de que llegara su correo es señal de
  fraude. `--domain-age` pregunta al registro del dominio de cada grupo mostrado por RDAP, una pregunta por segundo, y
  guarda la respuesta para siempre en la carpeta de estado de `mail`. `sync` puntúa a cada remitente del correo guardado
  como mucho una vez al día, pregunta a los registros por los dominios de los que se supo en los últimos dos años y que
  aún no conoce, y deja de preguntar antes de su plazo; la búsqueda pone más abajo el correo de un remitente con señales
  de fraude. Nunca se pregunta por los grandes proveedores de buzón ni por los remitentes a quienes respondiste, y la
  mayoría de los dominios de país (.ru, .de, .es, .io) no tienen RDAP y quedan desconocidos.
- **Un archivo de Takeout.** `messages import` lee un archivo mbox de Gmail que Google Takeout escribió en el correo
  guardado de este perfil de Gmail. Takeout conserva los ids propios de Gmail, así que un correo que traen el archivo y
  `sync` se guarda una vez. Solo añade: Spam y Trash se dejan fuera, las reglas del perfil omiten lo que omiten, y el
  correo que falta en el archivo nunca se marca como borrado. Un archivo sin cambios leído hasta el final no se vuelve a
  leer; `--max-messages` y `--since-time` acotan una ejecución. Se rechaza un perfil que no es de Gmail, porque sus ids guardarían
  cada correo dos veces.

## Ordenar el buzón

Cada cambio va primero al servidor y luego al almacén, así que `search messages` lo muestra al instante. Los mensajes se
nombran con el `ref` que da una búsqueda, o se eligen con `--filter` con la misma consulta:

```sh
mail personal messages mark-read 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E'                               # also mark-unread, star, unstar
mail personal messages update 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E' --flag answered --unflag '$Junk'  # flags and keywords; --replace sets the whole set
mail personal messages move 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E' --folder archive                   # a folder by path, name or role
mail personal messages copy --filter 'list:github.com' --folder Lists --yes
mail personal messages delete --filter 'from:shop@example.com date<2025-01-01'   # a preview: nothing moves
mail personal messages delete --filter 'from:shop@example.com date<2025-01-01' --yes
mail personal messages restore --run 20261101T101500Z-messages-delete-1a2b3c --yes
mail personal folders create Receipts                                  # also folders rename, folders delete
```

- **Primero una vista previa.** Un borrado, un cambio elegido con `--filter` y un cambio de más de 20 mensajes responden
  con lo que cambiaría y el mismo comando con `--yes` en `next`; nada cambia hasta entonces. `--dry-run` siempre solo
  muestra la vista previa. La marca o el movimiento de un solo mensaje sigue adelante de inmediato. Por MCP
  basta el `--yes` de un agente, y no se pregunta a nadie ([Agentes](#agents)).
- **Deshacer.** Cada cambio responde con un `run_id`. Antes de preguntar al servidor, la ejecución registra el lugar,
  las marcas y las etiquetas de Gmail de cada mensaje; `messages restore --run <id>` devuelve lo que sigue donde la
  ejecución lo dejó: de la papelera a su carpeta, un movimiento deshecho, una copia eliminada, las marcas como estaban.
  Cada escritura de una ejecución en el servidor aparece en `writes` con su `operation_id`, y `--write <id>` deshace
  solo esa escritura. Las ejecuciones del antiguo comando de limpieza de memo también se restauran aquí. El correo con texto vuelve a la búsqueda
  con el siguiente `sync`; un sobre, al instante.
- **Gmail.** Todo el correo está en All Mail y una carpeta es una etiqueta: `move --folder Work` añade la etiqueta `Work`
  y quita `Inbox`, `copy` solo la añade, `--folder archive` solo quita `Inbox`, y `delete` mueve el correo de All Mail a
  la papelera con sus etiquetas guardadas en la ejecución, así que una restauración las devuelve.
- **Papelera.** `delete` nunca elimina definitivamente. Necesita una carpeta de papelera: la que el servidor marca
  `\Trash`, o si no los nombres propios del proveedor (Yandex: «Удалённые»). Un mensaje que ya está en la papelera se
  cuenta como `in_trash` y se deja.
- **Reglas.** `rules add --domain shop.example --do envelope` conserva solo el sobre de ese correo; `rules apply --yes`
  recorta el correo ya guardado. `messages delete --rules` mueve entonces el correo de sobre a la papelera, decidiendo de
  nuevo cada correo: se queda cuando coincide una regla de protección o de conservación, respondiste al remitente, está
  destacado, es importante, enviado o un borrador, lleva una etiqueta tuya o tiene menos de 30 días; las etiquetas y
  estrellas de Gmail se leen de nuevo justo antes del movimiento. Se niega hasta que la copia de seguridad del almacén
  tenga menos de 8 días, y una primera ejecución mueve como máximo 100.
- **Carpetas.** `folders delete` es una vista previa hasta `--yes`, y rechaza una carpeta que aún contiene correo, o cuyo
  recuento el servidor no da; `--allow-dangerous` la borra con su correo, para siempre (fuera de Gmail, el correo se
  pierde). Solo tú pasas `--allow-dangerous`, en una terminal: un agente por MCP nunca lo recibe. La bandeja de entrada
  y las carpetas especiales conservan su nombre.

## Borradores

Un borrador va a la carpeta Borradores del propio buzón, así que aparece en cualquier aplicación de correo. Lo escribe un
agente; tú lo lees y lo envías desde tu aplicación de correo, o con `drafts send`.

```sh
mail personal drafts create --to anna@example.com --subject 'Monday' 'Shall we meet at ten?'
mail personal drafts create --reply-to 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E' --reply-all 'Thanks, agreed.'   # in the thread, to everyone but you
mail personal drafts create --to anna@example.com --subject Notes - < notes.txt # - reads the text from stdin
mail personal drafts list                                                       # newest first, read from the server
mail personal drafts update 5b0e1c2a@example.com 'New text'                                   # only what you give changes
mail personal drafts delete 5b0e1c2a@example.com --allow-dangerous                             # the owner's; gone for good, a preview without it
```

- **El id** es el Message-ID del borrador, tal como lo muestra `drafts list`, con o sin `<>`. No cambia cuando cambia el
  borrador.
- **Una respuesta** lee el mensaje del servidor: va a su Reply-To o remitente (con `--reply-all` también a todos los demás
  a quienes fue, nunca a ti), con `Re:` y los `In-Reply-To` y `References` que lo mantienen en el hilo.
- **Un cambio** guarda primero la versión nueva y luego mueve la anterior a la papelera, así que un fallo en medio deja
  dos borradores, nunca ninguno, y el texto antiguo aún se puede encontrar. El texto, `--to`, `--cc`, `--bcc` y
  `--subject` que des sustituyen a los anteriores; lo demás, el hilo y los adjuntos se quedan. Necesita una carpeta de
  papelera.
- **Borrar** es para siempre, así que `drafts delete` admite `--allow-dangerous`, que solo pasa el propietario: `drafts delete` y `drafts send` eliminan el borrador con UID EXPUNGE, que necesita UIDPLUS
  en el servidor.
- **La carpeta** es la que el servidor marca `\Drafts`, o si no el nombre propio del proveedor (Gmail «[Gmail]/Drafts»,
  Yandex «Черновики»).
- Un borrador lleva las marcas `\Draft` y `\Seen`. `drafts.delete` pregunta antes; `drafts.create` y `drafts.update`
  siguen adelante, y `MAIL_READ_ONLY=1` rechaza los tres.

## Tus propias etiquetas

Las etiquetas propias van en el correo guardado y se quedan en este ordenador: el servidor nunca las ve. Son las mismas
etiquetas que lee wcat, y una búsqueda las encuentra.

```sh
mail personal tags add invoices --message 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E'     # one email; --chat 'chat:email/me%40example.com/thread-1' tags a whole conversation
mail personal search messages 'tag:invoices date>30d'
mail personal tags list tag:invoices                  # what is tagged; type:message or type:chat
mail personal tags remove invoices --message 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E'
```

Una etiqueta tiene de 1 a 32 letras a–z, dígitos y guiones; las mayúsculas se pasan a minúsculas. Lo que guarda el
servidor son las palabras clave (`messages update --flag '$Work'`) y, en Gmail, las etiquetas (`messages move|copy --folder Work`).

## Enviar, responder y reenviar

`mail` envía por el servidor SMTP del proveedor con la contraseña de aplicación del perfil; el servidor sale de la
[lista de proveedores](./providers.md), o de `smtp_host`, `smtp_port` y `smtp_security` en el perfil.

```sh
mail personal messages send --to ann@example.com --subject Lunch "See you at noon."
echo "The report." | mail personal messages send --to ann@example.com --subject Report --file ./report.pdf
mail personal messages send --reply-to 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E' "Paid today."                # Re:, In-Reply-To, References, the quote
mail personal messages send --reply-to 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E' --reply-all "Thanks, all."   # also to the original's To and Cc, not you
mail personal messages forward 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E' --to bob@example.com "FYI"           # the original attached whole
mail personal messages send --to ann@example.com --subject Hi "Hello" --dry-run   # build it, send nothing
mail personal messages send --to me@example.com --subject Digest --html < digest.html   # HTML, with a plain-text alternative made from it
mail personal drafts send 5b0e1c2a@example.com                                     # send a saved draft, then remove it
```

- **La pregunta.** El correo para cualquiera que no seas tú pregunta antes, y muestra remitente, to, cc, bcc, asunto, cada
  adjunto y las primeras líneas del texto; `--yes` la responde. Sin terminal responde `confirmation_required`.
  `config set permissions.messages.send.others allow` desactiva la pregunta. El correo solo para ti nunca pregunta.
- **Agentes.** Por MCP un agente puede escribir, responder, reenviar y enviar borradores solo a ti; el correo para
  cualquier otra persona responde `permission_error` hasta que fijes `messages.send.others` en la configuración.
- **Archivos.** `--file` toma una ruta tal como la nombras; `mail` nunca expande un patrón. Las carpetas de credenciales
  (`.ssh`, llaveros, perfiles de navegador) y las de WireCat se rechazan salvo con `--allow-any-file`, que solo tú pasas en
  una terminal: un agente por MCP nunca lo recibe. Un texto que dice «adjunto» sin archivo provoca una advertencia.
- **Enviados.** Gmail archiva en Sent el correo enviado por SMTP. En otros proveedores `mail` añade su copia, con la
  línea Bcc, salvo que Sent ya tenga ese Message-ID. Luego el mensaje se lee en el almacén, así que `search messages` lo
  encuentra al instante.
- **Una respuesta perdida.** Si la conexión se corta después de que el mensaje salió, la respuesta es `outcome_unknown`
  con un `operation_id`. Ejecuta el mismo comando con `--operation-id <id>`: cuando Sent tiene el mensaje, no se envía
  nada otra vez. En un proveedor que no archiva por sí mismo el correo enviado, el primer intento puede haber salido;
  mira en el correo del destinatario antes de reintentar.
- **Adjuntos.** `attachments list 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E'` numera los archivos de un correo; `attachments download 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E'
  --output-dir ./folder` los guarda, legibles solo por ti, con sus nombres sencillos; `attachments download 'msg:email/me%40example.com/thread-1/%3Cid%40example.com%3E' 2
  --output-dir ./folder` guarda solo el segundo. Los bytes vienen del
  servidor y nunca van al almacén. Un archivo existente se queda salvo con `--replace`.

## Agentes

`mail skill install` coloca la skill de la herramienta donde la buscan Claude Code, Codex, Gemini CLI y OpenClaw.
`mail skill install --for hermes` añade además esa carpeta a los ajustes propios de Hermes Agent, así que un `skill install` sin más
deja fuera a Hermes. `mail personal mcp serve` sirve los comandos del perfil por MCP, en stdin y stdout:

```sh
claude mcp add mail -- mail personal mcp serve
```

El servidor ofrece todos los comandos. `sync` escribe solo en el almacén local; las escrituras de `messages` y `folders`
cambian el buzón. Los permisos del perfil deciden qué se ejecuta; consulta [los ajustes](./configuration.md#permissions).

Por MCP nadie puede responder a una pregunta, así que un cambio en `ask` se ejecuta sin preguntarte. Un borrado o un
cambio de muchos correos sigue siendo primero una vista previa, y se ejecuta en cuanto el agente lo repite con `--yes`.
Para que un agente no borre correo, define `mail personal config set permissions.messages.delete deny` antes de
conectarlo, o `permissions.messages readonly` para detener cualquier cambio. El correo a cualquiera que no seas tú
sigue rechazado hasta que tú mismo abras `messages.send.others`.

Para ChatGPT y Claude en el navegador,
`mail personal mcp serve --http --public-url https://laptop.example.ts.net` sirve en `127.0.0.1` (puerto 8765, o
`--port`) tras tu propio túnel. Una aplicación de navegador inicia sesión con un código de un solo uso que imprime el comando;
`mail personal mcp revoke` termina todos los inicios de sesión. `mail personal mcp server start` ejecuta el mismo
servidor en segundo plano, `mcp server status` muestra su puerto, el código de inicio de sesión y las aplicaciones conectadas,
y `mcp server stop` lo termina.

## Salida para scripts

Todo comando salvo `mcp serve` en stdin y stdout acepta `--json`, e imprime un único valor JSON en stdout. Los errores son JSON en stderr, con un código por el que
bifurcar. La [referencia de comandos](./commands.md) lista los códigos.
