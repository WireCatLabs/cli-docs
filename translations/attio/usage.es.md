---
title: "Úsalo"
---

Mira qué negociaciones están atascadas en una etapa, qué ganaste esta semana o el correo de una persona, con comandos
que aceptan nombres de etapas y palabras normales tal como los muestra tu espacio de trabajo. Tu agente ejecuta los
mismos comandos cuando se lo pides con tus propias palabras.

Cada comando empieza con un perfil, el nombre que diste al inicio de sesión de un espacio de trabajo. `sync` copia tus
negociaciones, y las personas y empresas que aparecen en ellas, en el almacén local de WireCat, donde las leen los
comandos de negociaciones. Necesitas un perfil con sesión iniciada: [instala](./installation.md) prepara uno.

**En esta página:**

1. [Primero el perfil](#the-profile-comes-first)
2. [Sincroniza](#sync)
3. [Negociaciones](#deals)
4. [El embudo](#the-pipeline)
5. [Qué cambió](#what-changed)
6. [Personas, empresas y miembros](#people-companies-and-members)
7. [Tus atributos propios](#your-own-attributes)
8. [Busca en todo](#search-everything)
9. [La API de Attio](#the-attio-api)
10. [Salida para scripts](#output-for-scripts)
11. [Agentes](#agents)

## Primero el perfil

Un perfil es un nombre que eliges para un espacio de trabajo. Es la primera palabra de cada comando que usa una
cuenta:

```sh
attio work config show
```

`WCATTIO_PROFILE=work` hace lo mismo para una sesión de la terminal. Nunca se da un perfil por supuesto, ni siquiera
el único: un comando sin perfil se detiene con el código de salida 2 y muestra los perfiles de este ordenador. Dos
espacios de trabajo son dos perfiles, cada uno con su propio token.

## Sincroniza

Las negociaciones, el embudo y sus etapas se leen del almacén local de WireCat, el mismo en el que buscan todas las
herramientas de WireCat. `sync` lo pone al día:

```sh
attio work sync                # every deal and the people and companies it names, again
attio work sync --rescan       # start over, dropping a sync that stopped half way
attio work store status        # how far each kind is, and how many are stored
```

Attio no puede listar solo los registros que cambiaron desde un momento dado, así que cada sincronización vuelve a
leer cada negociación y luego las personas y empresas que nombran. Una sincronización se detiene antes de su plazo o
de `--max-pages`, y la siguiente sigue desde ahí. Los registros borrados en Attio salen de la copia. Cuando una
sincronización marcaría como borradas más de la mitad de las negociaciones a la vez, no marca ninguna y dice
cuántas son. Revisa los permisos del token en Attio y luego déjalas pasar tú en una terminal con
`attio work sync --allow-deletions 12`, el número que imprimió la sincronización.

Cada registro guarda solo sus valores actuales. Attio guarda el historial de cada atributo, y un valor que se
sustituyó no se copia.

## Negociaciones

```sh
attio work deals list status:open                 # open, won or lost
attio work deals list stage:"In Progress"
attio work deals list "created>=30d"              # made in the last 30 days
attio work deals show deal:12                     # by the ref a list prints
attio work deals list status:open --format csv > deals.csv
```

Una negociación responde con su `stage`, su `status`, su `amount` con su `currency`, su empresa, sus personas, su
responsable y un enlace a la negociación en Attio. `--offline` lee lo mismo, sin ninguna petición a Attio. Una lista
muestra primero las más nuevas: `--limit` y `--page` lo cambian. Los campos por los que una lista puede filtrar están
en su ayuda: `attio help deals list`.

Attio tiene un solo embudo de negociaciones. Sus etapas son los estados del atributo **Stage** de la negociación, en
el orden de Attio:

- **Ganada** es la etapa que Attio celebra cuando una negociación llega a ella, o una con la palabra "won" en su
  título.
- **Perdida** es una etapa con la palabra "lost" en su título, como en un espacio de trabajo nuevo de Attio.
- Cualquier otra etapa está abierta.

Si cambiaste el nombre de tu etapa de perdidas por otro, sus negociaciones cuentan como abiertas. Deja la palabra
"Lost" en su título.

### Notas y tareas de una negociación

Con `activities` activado, cada sincronización copia también las notas y tareas de tu espacio de trabajo que cuelgan
de las negociaciones, personas y empresas que guarda. `deals show` las muestra, primero las tareas abiertas, y
`search all` encuentra una negociación por las palabras de sus notas. La clave del ajuste nombra el espacio de trabajo
por su id. Pon el `id` de tu espacio de trabajo de `attio work session status --check --json` en lugar del ejemplo:

```sh
attio work config set crm.attio:0f3c1a2b-0000-4000-8000-000000000000.activities on
attio work sync
attio work deals show deal:12
```

Está desactivado hasta que lo activas, y solo tú puedes hacerlo: a un agente se le niega. Las notas y tareas guardan
lo que los clientes escribieron y dijeron. Attio no puede listar solo las notas cambiadas desde un momento, así que
cada sincronización las vuelve a leer todas, y una nota o tarea borrada en Attio sale de la copia. El token necesita
dos ámbitos más, `note:read` y `task:read`. Sin uno de ellos, la sincronización copia el resto, no quita nada y dice
qué lista no pudo leer.

El mismo ajuste copia tus reuniones de Attio, con lo que se dijo en sus llamadas grabadas, así que `search all`
encuentra una negociación por una palabra dicha en una llamada. Attio vincula una reunión a las personas y empresas
que participaron, y a una negociación solo cuando alguien la vincula, así que una reunión va también a las
negociaciones de esas personas y empresas. Esto necesita dos ámbitos más, `meeting:read` y `call_recording:read`. Un
token sin `meeting:read` no copia reuniones y sigue copiando el resto. Una llamada de más de unos 20 minutos se corta:
la copia guarda sus primeros 20.000 caracteres. Attio marca su API de reuniones como beta.

`activities list` las lista desde la copia, primero las tareas abiertas. `activities create` añade una nota o una
tarea a una negociación, una persona o una empresa, y `activities close` marca una tarea como hecha. Cada uno pregunta
antes, como todo cambio:

```sh
attio work activities list status:open
attio work activities create comment --subject deal:12 --text "Called, they want the offer by Friday"
attio work activities create task --subject deal:12 --title "Send the offer" --due 2026-12-04T10:00:00Z
attio work activities close task:3f6c0c2e-0000-4000-8000-000000000000
```

`--subject` acepta la referencia que da `deals show` (`deal:12`, `person:3`), o `person:crm:<id>` por el id de
Attio. Una nota de Attio está en un solo registro, así que una nota lleva un `--subject`, y una tarea puede llevar
varios. Una tarea sin `--owner` no está asignada a nadie. Attio guarda una tarea como un solo texto, así que `--text`
va debajo de su título. Para añadirlas, el token necesita dos ámbitos más, `note:read-write` y `task:read-write`.

## El embudo

```sh
attio work pipelines show                       # each stage: how many, their sum per currency, how many went on
attio work pipelines show --since-time 30d      # only the deals made in the last 30 days, with the win rate
attio work stages list                          # each stage with its outcome and how many are open in it
```

El embudo se llama `Deals`. Las sumas se llevan por moneda y nunca se convierten.

## Qué cambió

`changes list` muestra lo que las sincronizaciones vieron cambiar en la copia: negociaciones creadas, movidas,
ganadas, perdidas y pasadas a otro responsable, las más nuevas primero. Lee el último día salvo que `at:` diga otra
cosa.

```sh
attio work changes list "at>=1d"
attio work changes list change:won "at>=7d" --json
attio work changes list "at>=1d" --format report     # the window as a short morning digest
```

Un cambio solo lo ve una sincronización, así que ejecuta `sync` primero.

## Personas, empresas y miembros

Las personas, las empresas y los miembros del espacio de trabajo se leen de Attio cada vez, así que necesitan internet
y `--offline` los rechaza. Las palabras después de `list` buscan en Attio: personas por nombre o correo, empresas por
nombre.

```sh
attio work people list anna                       # people whose name or e-mail holds "anna"
attio work people show "Anna Example"             # one person by exact name or id, with e-mails and phones
attio work organizations list example             # companies whose name holds "example"
attio work organizations list --format csv > companies.csv
attio work users list                             # your workspace members, the owners of deals
```

Una lista en directo acepta solo palabras, no términos `field:value`. Sin palabras lista a todos, los más nuevos
primero. Una persona o una empresa da los atributos propios de tu espacio de trabajo en `provider_metadata`.

## Tus atributos propios

```sh
attio work fields list deals
attio work fields list people --json
```

`fields list` muestra los atributos que tu espacio de trabajo añadió a negociaciones, personas o empresas
(`organizations`), con su tipo, tal como los guardó la última `sync`. Las opciones de un atributo de selección no
se listan. Los atributos propios de Attio quedan fuera.

## Busca en todo

```sh
attio work search all "Example LLC"
attio work search all renewal --only crm
```

`search all` busca las negociaciones de la copia por las palabras de su título, su empresa y sus personas, y los
mensajes, notas, eventos del calendario y reuniones que otras herramientas de WireCat guardaron en este ordenador. El
mejor resultado sale primero.

Después de `attio work sync --embed`, también encuentra una negociación por el significado de sus notas y tareas, con
otras palabras o en otro idioma: «клиент жалуется на сроки» encuentra la negociación cuya nota dice que el
lanzamiento se retrasó. Los vectores se crean en este ordenador con un modelo ya descargado. Hasta entonces,
`search all` busca por palabras y lo dice. También encuentra un nombre latino escrito en cirílico: `феррара` encuentra
Ferrara.

## La API de Attio

`attio work api` ejecuta cualquier operación de la API de Attio, un comando por operación, con sus propias opciones y
su ayuda. Llega a lo que todavía no tiene un comando propio: listas, objetos personalizados, reuniones y más.

```sh
attio work api list                               # every operation, without calling Attio
attio work api show objects-records-query         # one operation's parameters
attio work api objects-list                       # the objects in your workspace
```

Cada operación tiene su propia clave de permiso, como `api.notes-create`. Las escrituras solo pasan hasta donde lo
permiten los ámbitos del token: con los tres ámbitos de lectura de [instala](./installation.md), Attio las rechaza.
Para dejar toda escritura fuera de alcance en este ordenador, pon `attio work config set permissions.api readonly`.
Mira los [permisos](./permissions.md).

## Salida para scripts

Todos los comandos salvo `mcp serve` por stdin y stdout aceptan `--json` e imprimen un solo valor JSON en stdout. Los
errores salen en JSON por stderr, con un código para decidir qué hacer. `--format csv` convierte una página de una
lista en una tabla. La [referencia de comandos](./commands.md#exit-codes) lista los códigos de salida.

## Agentes

`attio skill install` pone la skill de la herramienta donde la buscan Claude Code, Codex, Gemini CLI y OpenClaw.
`attio skill install --for hermes` añade además esa carpeta a los ajustes de Hermes Agent, así que un `skill install`
sin más deja fuera a Hermes.

Después, un agente con terminal ejecuta `attio` por sí mismo. Pregunta con palabras normales:

> *"Usa attio. ¿Qué negociaciones se movieron ayer, y cuáles siguen abiertas en Negotiation?"*
> *"Usa attio. Exporta nuestras negociaciones abiertas a un archivo CSV."*
> *"Usa attio. ¿Quién es nuestro contacto en Example LLC, y qué negociaciones tenemos con ellos?"*

Para Claude Desktop, Cursor, ChatGPT y otras aplicaciones que no pueden ejecutar comandos, `attio work mcp serve`
ofrece los mismos comandos por MCP. Bloquea antes las escrituras del grupo `api`: por MCP una escritura en `ask` sigue
adelante. Mira [MCP](./mcp.md).
