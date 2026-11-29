---
title: "Cómo funciona wcat"
---

Entiende por qué wcat responde como responde antes de dirigirlo a algo privado. Tus notas, tu correo y tus
mensajes están en un archivo de tu ordenador, una importación nunca cambia los originales, y un agente propone
mientras tú decides.

Cada parte cubre una regla: dónde se guarda el texto, qué hace una importación, cómo funcionan los enlaces, las
personas y las referencias, y qué puede hacer un agente.

**En esta página:**

1. El almacén local
2. Qué hace una importación
3. Carpetas en más de un ordenador
4. Enlaces entre notas y personas
5. Una persona, varias cuentas
6. Referencias
7. Búsqueda por palabras y por significado
8. Autoría del agente y revisión
9. Qué puede salir de tu ordenador

## El almacén local

wcat guarda todo en un archivo de tu ordenador, el **almacén local** (`wirecat.db`). tg, max y wa
guardan tus mensajes de Telegram, MAX y WhatsApp en el mismo archivo, así que wcat puede responder sobre
mensajes, correo y notas a la vez.

| De dónde viene | Quién lo pone en el almacén local |
|---|---|
| Mensajes de Telegram, MAX y WhatsApp | tg, max y wa, cuando descargan tus chats |
| Correo | La CLI [mail](https://github.com/WireCatLabs/mail-cli), con `mail <profile> sync` |
| Archivos de tus carpetas de notas | `wcat sync --only notes` o `wcat sync` |
| Tus propias notas, etiquetas, tareas, recuerdos y hechos | wcat, cuando tú o tu agente los añadís |

La importación deja los originales intactos: los archivos no cambian. El almacén local conserva una copia del texto.
wcat nunca abre un buzón: leerlo y limpiarlo son comandos del programa independiente `mail`.

## Qué hace una importación

Una importación lee tus carpetas de notas y pone al día el almacén local.

- **Solo se lee lo que ha cambiado.** Un archivo con el mismo tamaño y la misma hora de cambio que la
  última vez se omite. Una segunda importación es rápida.
- **Las ediciones conservan el historial.** Cuando editas un archivo de notas, el almacén local
  guarda el texto antiguo como una versión anterior.
- **Los traslados lo conservan todo.** Un archivo que mueves dentro de su carpeta conserva sus
  enlaces y sus etiquetas.
- **Se respetan los borrados.** Cuando borras un archivo, su texto sale del almacén local en la siguiente importación. Un
  correo borrado sale en el siguiente `mail <profile> sync`.
- **Una parada de seguridad.** Si una importación descubre que de repente falta la mayor parte de una
  carpeta (por ejemplo, un disco que no está conectado), no borra nada y te avisa.
- **Se prepara la búsqueda por significado.** Si el modelo de búsqueda está en tu ordenador, la
  importación también prepara el texto nuevo para la búsqueda por significado, incluido el correo que guardó `mail`. `--no-embed` se salta
  este paso.

Dos importaciones de wcat nunca se ejecutan a la vez, y una fuente que falla no detiene las demás.

Una importación se puede detener en cualquier momento con Ctrl-C o `kill <pid>` (SIGTERM). Se detiene en la siguiente
carpeta, conserva lo que leyó y el siguiente `wcat sync` continúa desde ahí. `--timeout 10m`
la detiene del mismo modo a los diez minutos; sin `--timeout` no tiene límite de tiempo.

## Carpetas en más de un ordenador

Cuando añades una carpeta, wcat le da un ID (un número corto) en el almacén local. Las notas y los
enlaces usan ese ID, no la ruta de la carpeta. Si usas las mismas notas en otro ordenador,
`files folders update` conecta el ID con la ruta de la carpeta en ese ordenador. Como el ID no cambia,
las notas conservan sus enlaces y sus etiquetas.

## Enlaces entre notas y personas

Cuando wcat importa una nota, también lee los enlaces que contiene:

- Un enlace a otra nota de la carpeta se convierte en un enlace a esa nota.
- Un enlace a un nombre, como `[[Kai Sample]]` en Obsidian, se convierte en un enlace a esa persona
  en cuanto hay en el almacén local alguien con ese nombre, apodo o nombre de usuario. Si dos personas
  tienen el mismo nombre, el enlace espera hasta que tú elijas.
- Un enlace escrito como referencia, como `[Kai](person:7)` o `msg:telegram/1/77/42`, enlaza
  directamente con esa persona o ese mensaje.

Un nombre en texto normal **no** es un enlace. wcat no adivina de quién trata una nota a partir de
las palabras que contiene.

## Una persona, varias cuentas

La misma persona puede tener una cuenta de Telegram, una cuenta de MAX y una dirección de correo. wcat las trata
como una sola persona cuando comparten exactamente la misma dirección de correo y ninguna tercera persona la tiene,
o un número de teléfono que nadie más tiene y que una de ellas tiene en Telegram, MAX o WhatsApp, o después de que
tú las enlaces con `wcat people link`, `tg personal contacts link` o `max personal contacts link`. Un nombre, un
usuario o un dominio de correo que coinciden nunca bastan. El vínculo de un agente une al momento solo con una prueba
fuerte que wcat encuentra por sí mismo: el mismo número de móvil o la misma dirección personal desde dos fuentes. Una señal más débil, o una suposición de un agente, te
espera como coincidencia en `wcat people review`. Toda fusión se puede deshacer ([cómo](./people.md#undo-a-link)).

## Referencias

Cada resultado nombra su fuente con una referencia. Puedes copiar una referencia en otro comando
para etiquetarla, escribir una nota sobre ella o usarla como evidencia.

| Referencia | A qué apunta |
|---|---|
| `note:12` | Una nota que escribiste en wcat |
| `document:3` | Un archivo de una de tus carpetas de notas |
| `msg:telegram/1/77/42` | Un mensaje: el servicio de mensajería, la cuenta, el chat y el mensaje |
| `chat:…`, `contact:…` | Un chat o un contacto en una cuenta |
| `person:…` | Una persona cuyas cuentas enlazaste |
| `organization:…`, `project:…`, `task:…` | Tus organizaciones, proyectos y tareas |
| `memory:…`, `fact:…` | Un recuerdo o un hecho |
| `meeting:…` | Una reunión guardada en el almacén local |

Una referencia de mensaje incluye la cuenta, así que el mismo número de mensaje en otra cuenta es un
mensaje distinto.

## Búsqueda por palabras y por significado

wcat siempre busca por palabras: encuentra notas, correos y mensajes que contienen todas las palabras
que escribiste, incluidas otras formas de cada palabra. Con el modelo de búsqueda en tu ordenador,
también busca por significado, así que `holiday` puede encontrar una nota sobre unas vacaciones. El
modelo se ejecuta en tu ordenador; tu texto no se envía a ningún sitio para esto. Cada resultado
indica cómo se encontró.

Un resultado vacío solo significa que el almacén local no tiene nada que coincida. No demuestra que
algo nunca ocurrió: puede que el chat no esté descargado o que la carpeta no esté importada.

<a id="agents-suggest-you-decide"></a>
<a id="los-agentes-sugieren-tú-decides"></a>

## Autoría del agente y revisión

Tu agente puede añadir tres tipos de registros:

- un **recuerdo**: algo que se ha concluido, como una preferencia;
- un **hecho**: algo que ocurrió, como una decisión;
- una **acción propuesta**: algo que hacer, como una respuesta. Siempre espera hasta que la apruebes o
  la rechaces. Aprobarla la convierte en una tarea para ti. wcat nunca envía un mensaje ni un correo.

Los recuerdos y los hechos registrados directamente mediante el [servidor MCP](./mcp.md) empiezan como **propuestos**. Las herramientas de comandos MCP pueden confirmar recuerdos, aceptar hechos y aprobar acciones si lo permiten los permisos guardados. Cada comando que llega al ejecutor de wcat se escribe en el registro de agentes (`wcat agents list`), sin los detalles enviados.

Las propuestas de proyecto tienen un flujo aparte. Por defecto solo las decides tú. Leer y proponer siguen disponibles.
Configura [`agent_decisions: true`](./configuration.md#agent_decisions) para que un agente las decida con un motivo
registrado. Así puede crear hechos aceptados y tareas numeradas o confirmar un documento clave. Un agente decide los hallazgos de reuniones
solo cuando pones [`meetings.actions.confirm`](./configuration.md#permissions) en `ask` o `allow`.

Lo que escribe un agente, un hecho, un recuerdo o un vínculo, empieza como propuesto. Lo tuyo se confirma o se
acepta al instante. Las acciones propuestas siempre esperan aprobación. El comando `wcat` sabe quién lo ejecuta:

- Una llamada por [MCP](./mcp.md) es del agente.
- Una ejecución en el terminal de un agente es del agente. wcat lo reconoce por `AI_AGENT` o `CLAUDECODE`, las
  variables que establecen agentes como Claude Code.
- Sin ninguno de los dos, la ejecución es tuya solo cuando su entrada y su salida son un terminal. Una ejecución sin
  terminal y sin agente nombrado se registra como el bot desatendido `unattended`, que propone y nunca decide.

Dos opciones hacen tuya una ejecución. En el terminal de un agente, `--as-owner` lo hace solo después de que respondas
y en el terminal. Con `--json` o sin terminal nunca pregunta y rechaza el comando con el código de salida 7. WireCat
Desktop pasa `--from-app` en cada decisión que tomas en la aplicación, y entonces la ejecución es tuya sin pregunta.
wcat cree a la aplicación y no comprueba nada (consulta [Seguridad](./security.md)).

Cada vía para confirmar, rechazar o quitar, por CLI y por MCP, comprueba quién decide. Un agente solo decide con
`--reason`, nunca sobre una propuesta de su propio bot, nunca sobre la de una regla o la de un vínculo sin confirmar, y solo cuando
[`agent_decisions`](./configuration.md#agent_decisions) es `true`. La pregunta y/N es un freno, no un
bloqueo: un agente que maneja su propio terminal puede responderla.

## Qué puede salir de tu ordenador

El envío de fuentes a un proveedor de IA requiere tu autorización. Por defecto, `wcat answers create` prepara fuentes para tu agente. Envía texto a un proveedor de IA solo cuando configuras uno y añades `--analyze`, y a uno remoto solo con `--allow-remote` además. Lo que tu agente hace con el texto depende de él. La comprobación diaria de actualizaciones también puede hacer una petición de red. [Seguridad](./security.md) explica qué envía y cómo desactivarla.
