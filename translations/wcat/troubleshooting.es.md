---
title: "Solución de problemas"
---

Una búsqueda no encuentra nada, falta una nota o un comando se niega. Casi todo esto se arregla en un minuto. Busca
en la lista lo que ves en la pantalla y sigue sus pasos. Si nada ayuda, dale a tu agente el mensaje completo que mostró
wcat.

**En esta página:**

1. `wcat: command not found`
2. Una nota o un archivo no aparece en la búsqueda
3. Aparece "Searched by words only"
4. Aparece "nobody by that name yet"
5. La importación rechaza una carpeta
6. Una importación no borró nada y mostró un aviso
7. Aparece "no mail account"
8. Aparece "wcat sync no longer imports mail"
9. Un comando `memo mail` de una guía antigua
10. El agente de correo no añade reglas de sobre
11. Añadir una fuente
12. Leer una fuente para sacar hechos
13. Se rechaza la edición de una nota
14. El contexto de una persona está vacío o le falta algo
15. Aparece "give --account", "give --source" o "names 2 accounts; give one"
16. Faltan datos de una versión anterior
17. La ayuda muestra todos los comandos
18. Si sigues sin solución

## `wcat: command not found`

wcat no está instalado, o la terminal se abrió antes de instalarlo. Cierra la terminal, abre una nueva
y ejecuta `wcat --help`. Con pnpm, `wcat` aparece tras el primer arranque de una herramienta de WireCat: ejecuta
`wcat-wirecat --help` una vez. Si sigue fallando, instala wcat de nuevo: `pnpm add -g @wirecat/wirecat`
([instalación](./installation.md)).

## Una nota o un archivo no aparece en la búsqueda

1. Ejecuta `wcat sync --only notes` y lee el informe. Muestra los archivos que no pudo leer y por qué.
2. Comprueba que la carpeta del archivo está en `files folders list` y que `notes.ignore` no omite el
   archivo en el [archivo de configuración](./configuration.md#notes).
3. Busca una palabra que sepas que está en el archivo. Una búsqueda encuentra resultados que contienen
   **todas** las palabras, así que una frase larga a menudo no encuentra nada; usa dos o tres palabras
   clave.
4. Los PDF escaneados no tienen texto que leer, y los archivos antiguos `.xls` no se pueden leer: el informe
   los muestra en "not read".

## Aparece "Searched by words only"

El modelo de búsqueda para la búsqueda por significado no está en tu ordenador. wcat sigue encontrando
todas las notas que contienen tus palabras. Para buscar también por significado, descarga el modelo
una vez y luego importa. tg, max y las demás herramientas de WireCat lo comparten:

```sh
wcat models download embeddinggemma
wcat sync
```

## Aparece "nobody by that name yet"

Una nota enlaza a un nombre, como `[[Kai Sample]]`, pero en el almacén local todavía no hay nadie con
ese nombre. El enlace empieza a funcionar cuando se descargan los chats de esa persona con tg, max o wa.
Si dos personas tienen el mismo nombre, enlaza a la correcta con una referencia como `[Kai](person:7)`.

## La importación rechaza una carpeta

Cada carpeta necesita un ID del almacén local. Añádela con `files folders add /path/to/folder`. Si la
carpeta se añadió en otro ordenador, conéctala en su lugar: `files folders list` muestra su ID y
`files folders update ID /path/to/folder` la conecta ([detalles](https://wirecat.dev/en/docs/files)).

## Una importación no borró nada y mostró un aviso

La importación detectó que faltaba de golpe la mayor parte de una carpeta y se detuvo
para proteger tus datos. Comprueba que la carpeta o el disco están ahí y luego importa de nuevo.

## Aparece "no mail account"

`no mail account` significa que el almacén no tiene correo de esa dirección. wcat no importa correo: lo hace el CLI
[mail](./mail.md#bring-mail-in-with-mail), con `mail <profile> sync`, y después `wcat search mail` lo encuentra.
`--source email:<address>` recibe la dirección del buzón. Si es incorrecta, wcat enumera las que tiene el almacén.

## Aparece "wcat sync no longer imports mail"

La configuración aún tiene los antiguos ajustes `mail` de wcat, que nada lee. `wcat doctor` nombra los buzones que enumeran:
sincroniza cada uno con `mail <profile> session start --address <address>` y después `mail <profile> sync`. El correo que
importó wcat se queda en el almacén. `wcat config unset mail` elimina los ajustes antiguos y el mensaje.

<a id="commands-that-moved-to-mail" />

## Un comando `memo mail` de una guía antigua

Memo, el nombre anterior de wcat, leía antes los buzones por sí mismo. wcat ya no lo hace, y sus comandos de buzón son
ahora comandos del programa independiente [mail](./mail.md#bring-mail-in-with-mail). `personal` representa tu perfil de
`mail`, el nombre que diste al buzón; `mail session list` los enumera.

| Comando antiguo | Ejecuta en su lugar |
|---|---|
| `memo mail add …` | `mail personal session start --address me@example.com` y después `mail personal sync` |
| `memo mail check …` | `mail personal account check` |
| `memo mail inspect …` | `mail personal account inspect`, con las mismas opciones, sin cuenta |
| `memo mail rules list\|add\|remove\|apply\|export\|import …` | `mail personal rules list\|add\|remove\|apply\|export\|import …`, con las mismas opciones, sin cuenta |
| `memo mail delete …` | `mail personal messages delete --rules` (una vista previa; `--yes` mueve el correo) |
| `memo mail restore …` | `mail personal messages restore --run 12`; ahí sirven los ids de ejecución antiguos |
| `memo mail runs list …` | `mail doctor`, que nombra las ejecuciones que se detuvieron a medias o cuya papelera de Gmail se vacía pronto; cada ejecución es un archivo en la carpeta de estado de wcat, en `mail-trash/personal/` |

## El agente de correo no añade reglas de sobre

Una programación de clasificación de correo guardada por una versión anterior deja al agente ejecutar solo `wcat`, así
que no puede añadir reglas de sobre (`mail personal rules add`). Vuelve a ejecutar la línea `wcat schedule agent mail-triage …`
de [el agente de correo](./mail.md#an-agent-that-reads-new-mail-and-proposes-tasks) para sustituirla.

## Añadir una fuente

`files sources add` se niega con un motivo en `--json` (`error.reason`) y dice qué hacer después. Cuando se niega, no
se guarda nada.

| Motivo | Qué pasó | Qué hacer |
|---|---|---|
| `source.unsupported` | Ningún lector acepta este tipo de archivo o página | Guárdalo como PDF, Word o texto plano y añade ese archivo |
| `source.no-text` | El archivo, la página o el texto pegado no tienen texto | Añade un archivo con texto o pega el texto con `files sources add -` |
| `source.unreadable` | El lector no pudo leerlo, está dañado o bloqueado | Ábrelo, guárdalo de nuevo o como PDF o texto plano y añade ese |
| `source.engine-missing` | El lector de este tipo de archivo no está instalado | Reinstala wcat: `pnpm add -g @wirecat/wirecat` |
| `source.too-large` | Pasa de 10 GiB (`MESSAGING_ATTACHMENT_MAX_MIB`), o de lo que lee su lector | Añade una parte más pequeña o guarda solo su texto y añádelo |
| `source.url-refused` | No es una dirección `http` o `https` de internet público. Por ejemplo `localhost`, una dirección de la red de casa, un enlace `file:`, un enlace con usuario o contraseña o una redirección de `https` a `http` sin cifrar | Da la dirección de una página pública |
| `source.url-status` | El sitio respondió con un error, como 404 | Comprueba la dirección en un navegador. Si solo se abre para ti, guarda la página como archivo y añádelo |
| `source.url-timeout` | La página no llegó en 30 segundos | Inténtalo más tarde o guarda la página como archivo y añádelo |
| `source.url-redirects` | El sitio reenvió la petición más de 5 veces | Abre la dirección en un navegador y añade la dirección en la que termina |
| `source.url-unreachable` | No se pudo encontrar ni alcanzar el sitio | Comprueba la dirección y la conexión, o guarda la página como archivo |
| `source.needs-sign-in` | La página pide iniciar sesión, como un Google Doc privado | Añádela con tu cuenta de Google con la sesión iniciada: `drive documents add <url> --profiles <names\|all>` (o `drive <profile> documents add <url>`) |

Un PDF escaneado o una imagen no se rechazan. Se guardan por su título y sus temas, con `read: "no-text"`.

## Leer una fuente para sacar hechos

`files sources suggest` y `files sources readers set` se niegan con estos motivos. Cuando se niegan, no se añade nada.

| Motivo | Qué pasó | Qué hacer |
|---|---|---|
| `reader.none-chosen` | No hay lector elegido. La negativa los lista | `files sources readers set <reader>` |
| `reader.unknown` | wcat no conoce ese lector | Da uno de los que lista `files sources readers list` |
| `reader.owner-picks` | Un agente nombró un lector o un modelo, o intentó elegir uno | Solo tú eliges. El agente lee con tu lector |
| `reader.model-missing` | Ollama o un lector de API no tienen modelo, o Ollama no tiene ese | `files sources readers set <reader> --model <model>`, y para Ollama `ollama pull <model>` |
| `reader.unavailable` | Claude Code o Codex no están instalados | Instálalo o elige otro lector |
| `reader.failed` | El lector falló. Sin sesión iniciada, versión antigua, clave rechazada o cuenta sin saldo | `files sources readers list` nombra el problema. Inicia sesión, actualiza o ejecuta `wcat models keys set <provider>` |
| `reader.no-key` | No hay clave guardada para el lector de API, o para el modelo de IA con el que lee `ai-model` | `wcat models keys set <provider>`. Para `ai-model`, `wcat models ai set <provider> --model <m> --secret-stdin` |
| `reader.ai-not-set` | `ai-model` está elegido, pero no hay ningún modelo de IA | `wcat models ai set <provider> --model <m>` |
| `reader.not-running` | Ollama no se está ejecutando en este ordenador | `ollama serve` y vuelve a intentarlo |
| `reader.limit` | Se alcanzó el límite del proveedor | Inténtalo más tarde |
| `reader.timeout` | El lector no respondió en 10 minutos | Vuelve a intentarlo o añade una parte más pequeña de la fuente |
| `reader.unusable-answer` | La respuesta no era el JSON que pidió wcat | Vuelve a intentarlo con `--rescan` o con otro modelo |

Un lote sin hechos significa que se descartaron todos los hechos propuestos. `dropped` dice por qué en cada uno.

## Se rechaza la edición de una nota

La revisión que indicaste no es la actual: la nota cambió después de que la leyeras. Ejecuta
`files notes show note:ID --json`, toma la `revision` actual y edita de nuevo.

## El contexto de una persona está vacío o le falta algo

- Los chats de la persona todavía no están descargados. Descárgalos con tg, max o wa.
- Las cuentas no están vinculadas. Vincúlalas con `wcat people link` ([detalles](./people.md#link-a-persons-accounts)).
- Si tienes varias cuentas en un servicio de mensajería, añade `--source`, como `--source telegram:1`.
- Una nota que solo menciona el nombre en su texto no se incluye; enlázala en su lugar.

## Aparece "give --account", "give --source" o "names 2 accounts; give one"

El comando trabaja en una sola cuenta y wcat no elige una por ti. Un comando que cambia algo
acepta `--account` con el proveedor y el ID de la cuenta, como `--account telegram:1`; uno que lee
acepta `--source` con la misma forma. El error enumera las cuentas que hay en el almacén.

## Faltan datos de una versión anterior

Las versiones anteriores de wcat guardaban los datos en un archivo llamado `messages.db`. La versión
actual usa el almacén local compartido, `wirecat.db`, y no lee el archivo antiguo. Añade de nuevo cada
carpeta con `files folders add` y luego ejecuta `wcat sync --only notes`. Para recuperar el correo, sincroniza cada
buzón con la CLI `mail` ([trae el correo](./mail.md#bring-mail-in-with-mail)).

## La ayuda muestra todos los comandos

Una ruta en un solo argumento, como `"projects add"`, se rechaza indicando las palabras correctas. Un bucle puede pasarla así: en zsh, `for c in "projects add"; do wcat $c --help; done` conserva `$c` entero. Usa `wcat ${=c} --help` en zsh o recorre las palabras.

## Si sigues sin solución

Antes de informar de un error, compara `wcat --version` con `npm view @wirecat/wirecat version`. Si tu versión es anterior, actualiza y prueba de nuevo: el fallo puede estar corregido.

Ejecuta de nuevo el comando que falla con `--json` y da la respuesta completa a tu agente, o
[abre una incidencia](https://github.com/WireCatLabs/wirecat/issues) con el comando y el mensaje. No
incluyas notas privadas, direcciones de correo ni mensajes.
