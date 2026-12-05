---
title: "Personas y proyectos"
---

Antes de contestar a alguien o de reunirte con esa persona, ve todo lo que sabes de ella en una sola respuesta: sus
mensajes y su correo recientes, tus notas sobre ella y las tareas que siguen abiertas entre vosotros. Cada cosa llega con
su fuente, para que puedas abrirla y comprobarla.

Pregunta a tu agente qué sigue abierto con un cliente y recibe una respuesta de todas sus cuentas a la vez: un chat de
Telegram, un buzón y un contacto del CRM por igual. También puedes llevar el control de las empresas, los equipos y los
proyectos a los que pertenecen las personas.

Los mensajes vienen de las herramientas de mensajería, como `tg` y `max`, y el correo de [mail](./mail.md); wcat lee lo
que guardaron en tu ordenador. Las cuentas de una persona se unen cuando comparten una dirección de correo o un número de
teléfono, nunca porque los nombres coincidan, y una coincidencia dudosa te espera.

**En esta página:**

1. Todo sobre una persona
2. Buscar a una persona por su nombre
3. Enlazar las cuentas de una persona
4. Las personas que conoces
5. Bots
6. Importar los contactos de un teléfono
7. Organizaciones y proyectos
8. Tú y tus empresas
9. Documentos clave de un proyecto
10. Quién pertenece a dónde
11. Reuniones en un proyecto
12. Otros nombres para proyectos y etiquetas
13. Tipos de personas y sus campos

## Todo sobre una persona

**Lo más fácil: pídeselo a tu agente.**

```text prompt
Use wcat CLI to show what I know about Kai Sample on Telegram: recent messages, mail and my notes.
Tell me what is still open between us, with the source of each point.
```

**O ejecútalo tú:**

```sh
wcat context telegram:'Kai Sample'
wcat context email:kai@example.com
wcat context max:'Kai Sample' --limit 50
wcat context person:7
```

Nombra a la persona por su cuenta: `telegram:` o `max:` con un nombre o un ID, o `email:` con una
dirección, o como `person:<id>` (lo da [Buscar a una persona por su nombre](#find-a-person-by-name)). `person:<id>` lee cada cuenta que la vio, también un
contacto del CRM o un nombre que solo añadiste tú (`wcat people add`), y `coverage` nombra cada cuenta que leyó y cada
fuente que no leyó, con el motivo. La respuesta reúne:

- todas las cuentas que enlazaste a la persona;
- el último mensaje en cada sentido, los mensajes recientes en chats directos y grupos, y los chats
  que compartís;
- su correo, en cuanto la dirección está enlazada a ella;
- los eventos de calendario a los que está invitada, los próximos y los últimos pasados, de cada calendario que gcal
  guardó. La respuesta nombra los calendarios que leyó. El título y el lugar de un evento los escribe quien envió la
  invitación, y `--json` lista esos campos bajo `untrusted`;
- `meetings`: las llamadas y reuniones grabadas en las que participó, de la más reciente a la más antigua, cada una con
  su cuenta. `meetings show` de la herramienta dueña de la cuenta abre una;
- la nota sobre ella, las notas que enlazan a ella y las notas que escribiste sobre ella en wcat;
- las tareas abiertas que tratan sobre ella o que tiene asignadas.
- los archivos y páginas de Google Drive, Notion u otra fuente de documentos que posee o que editó por última vez, tal
  como los indica esa fuente. No has revisado estos vínculos: vienen del propio registro de la fuente, no de una
  suposición.
- `business`: las organizaciones a las que pertenece con su rol y su cargo, a quién reporta y quién le reporta, las
  oportunidades y los leads en los que está, sus proyectos y categorías como `client`. Cada relación tiene un
  `standing`: `confirmed` (tuya), `reported` (lo dice una cuenta del CRM, que queda nombrada, y nadie lo confirmó),
  `proposed` (te espera en `wcat review`) o `ended`.

Una nota que solo menciona el nombre en su texto no se incluye; solo cuentan los enlaces
([por qué](./how-it-works.md#links-between-notes-and-people)). Si una parte no dio nada, la respuesta
dice por qué. `--limit` muestra más de 20 elementos de cada tipo, y `--json` da la respuesta a un
agente.

Si tienes varias cuentas en el mismo servicio de mensajería, añade `--source` a una referencia `<messenger>:<name>`,
por ejemplo `wcat context telegram:101 --source telegram:1`. Para `person:<id>`, `--source` solo limita las cuentas
que se leen.

## Buscar a una persona por su nombre

```sh
wcat search people kai
wcat search people 'Kai Sample' --source telegram --json
```

Lee todas las cuentas del almacén, salvo que `--source` nombre algunas, y dice cuáles leyó. Una persona coincide
cuando su nombre, su usuario o el alias que le diste contiene todas las palabras; no importan las mayúsculas ni los
acentos. Cada resultado muestra el `person:<id>` de la persona, que acepta `wcat projects evidence --contact`, y las
cuentas que tiene detrás.

## Enlazar las cuentas de una persona

Una persona puede tener una cuenta de Telegram, una cuenta de MAX, un contacto del CRM y una dirección de correo.
wcat las trata como una sola persona cuando:

- tienen la **misma dirección de correo**, en cualquier cuenta, de trabajo o personal, y ninguna tercera persona la
  tiene. Un buzón compartido (una dirección de rol como `info@` o `support@`, o la dirección de una empresa) solo
  sugiere un vínculo.
- tienen el **mismo número de teléfono**, nadie más lo tiene, y una de ellas lo tiene en Telegram, MAX o WhatsApp;
- tienen el **mismo nombre y apellido**, en una fuente o en dos, en cualquier alfabeto y orden de palabras, con una
  forma corta leída como el nombre completo («Света Орлова» es «Светлана Орлова», y Svetlana es Светлана). Los
  tocayos también se unen: una unión que falta te cuesta más que una equivocada, que deshaces. Un nombre de pila
  solo, o una forma corta de dos nombres como «Саша» o «Женя», nunca une, y tampoco un bot o una empresa.

Las une `wcat sync`, y también `wcat people scan`. `wcat people show` y `wcat context` marcan una unión hecha solo
por el nombre (`joined by name only`, y `one of several people with this name` para tocayos) e imprimen el
`wcat people unmerge merge:<to>-<from>` que la deshace. Un usuario o un dominio de correo que coinciden nunca
bastan, y una dirección sin respuesta como `noreply@` no une ni sugiere a nadie. Un par que rechazaste nunca se une.
Una prueba nueva, como la misma dirección de correo después de rechazar una coincidencia por teléfono, lo vuelve a
sugerir. La prueba que rechazaste nunca lo hace.

Algunas señales solo sugieren un vínculo. Por ejemplo, un número de teléfono que solo comparten contactos del CRM o
tarjetas, un número de teléfono o una dirección que comparten tres o más personas, una dirección que un invitado a una reunión escribió para sí mismo o una suposición de un agente. Estas esperan como
coincidencias.

Un `wcat people link … --reason` de un agente une a dos personas al momento solo con una prueba fuerte que wcat
encuentra por sí mismo, nunca por la palabra del agente. Es un número de móvil o una dirección personal que nadie más
tiene, o que cada uno de sus titulares tiene desde una fuente distinta, como la ficha del CRM de un cliente, WhatsApp y
una llamada, se llamen como se llamen. Tiene que venir de dos fuentes distintas, y para un teléfono al menos una debe
ser un mensajero o una llamada. Un fijo, un número o una dirección que comparten dos registros de una misma fuente, la
línea de una empresa, una dirección de rol, un nombre, lo que dice un CRM o una frase de un chat no es una prueba
fuerte, y el vínculo te espera. wcat guarda qué agente unió, en qué ejecución, por qué y con qué prueba.
`wcat people review --kind merged` lista las uniones de agentes que siguen vigentes, y `wcat people unmerge <merge>`
deshace una. Pon `agent_merges` en `propose` [en el archivo de configuración](./configuration.md#agent_merges) y cada vínculo de un agente te
esperará.

```sh
wcat people review
wcat people review --full
wcat people review --kind merged
wcat people confirm 17090
wcat people reject 17091 --reason "two people"
```

Cada coincidencia en `people review` dice qué comparten las dos personas y por qué no basta (`strength`), y muestra
cada lado: identidades por fuente, los últimos mensajes o llamadas con fechas, empresas y oportunidades. `--full` añade
teléfonos, direcciones, cuentas y más texto, y `--brief` deja fuera los lados.

`wcat people confirm` y `wcat people reject` toman ids y rangos (`17090-17095`) tal como los lista `people review`, o
`all`: todo lo que `people review` lista con el mismo `--kind` (`link`, `split` o `all`) y `--limit`. `all` muestra lo
que haría y no cambia nada hasta que añades `--yes`. Cada propuesta se decide por separado, así que una que cambió
desde entonces se rechaza y las demás se deciden igualmente. `wcat review` lista y decide las mismas propuestas entre
todo lo demás.

`people review` lista primero el `score` más alto, y después las coincidencias sin puntuación y las separaciones, las
más nuevas primero. Una coincidencia por un buzón compartido muestra `shared` (`role` para una dirección como `info@`,
`line` para la de una empresa) y la dirección como `mailbox`. Su puntuación es 0.1 solo por el buzón y sube cuando las
dos personas también tienen un nombre, un teléfono u otra dirección que solo ellas tienen, o un chat o un dominio de
empresa. Cuando el buzón es de una empresa y no de ninguna de las dos, dilo:

```sh
wcat people resolve 17092 company                    # the company that has the address or its domain, else a new one
wcat people resolve 17092 company organization:12    # this organization
wcat people resolve 17092 company --name "Shop Ltd"  # a company of this name; needed for a free mailbox such as gmail.com
wcat people resolve 17092 company --all              # and every other match waiting on that mailbox
```

La dirección pasa a la organización, las dos personas no se unen, y ese par no se vuelve a sugerir por esa dirección.
Con `--all`, cada coincidencia que espera por el mismo buzón se cierra en esa misma respuesta, y `closed` las lista.
Cada coincidencia lleva `mailbox` y, cuando tres o más personas lo comparten, todas ellas en `candidates`. Solo tú la
respondes, como con `confirm` y `reject`.

Cuando las dos «personas» de una coincidencia son buzones de la empresa (dos contactos con el nombre de la empresa, en
su dominio), dáselos todos a ella:

```sh
wcat people resolve 17094 organization                    # the company with an address or the domain, else a new one
wcat people resolve 17094 organization organization:12    # this organization
wcat people resolve 17094 organization --name "Shop Ltd"  # a company of this name; needed for free mail (gmail.com)
```

Cada dirección de la coincidencia pasa a esa organización. Sin nombre, una nueva recibe el nombre compartido de las
personas, si no el dominio. Una persona que solo es esas direcciones pasa a ser de la empresa y sale de la lista de
personas (`people list kind:organization` las muestra). Una que también tiene una cuenta de Telegram o un teléfono los
conserva y sigue siendo una persona, y solo la dirección la deja. Nadie se une, la coincidencia se cierra, `--all`
cierra cada coincidencia que espera por esas direcciones, y la respuesta lista `mailboxes`, `people` (quién pasó a ser
de la empresa) y `closed`.

Enlaza tú mismo dos cuentas o mira a una persona:

```sh
wcat people link max:Kai telegram:Kai
wcat people show telegram:Kai
```

`wcat people show` lista las identidades de la persona por fuente, las cuentas que vieron cada una, las fusiones que
las unieron (`merge:12-34`, con cómo, quién y cuándo) y las coincidencias que esperan. `wcat people show person:me`
te muestra a ti. `wcat context` para cualquiera de las cuentas muestra todo lo de todas ellas.

### Personas que parecen incorrectas

```sh
wcat people links check
wcat people links check --page 2 --json
```

`wcat people links check` lista las personas de todo el almacén que pueden estar mal, tú primero, con el porqué y el
comando que corregiría cada una:

- **owner-other-name**: tu propia persona tiene una identidad con otro nombre, como el buzón de tu pareja o el
  mensajero de tu cónyuge que lees. La ortografía y el alfabeto no cuentan: «Алексей Иванов» es Aleksei Ivanov.
- **test-data**: las personas de una prueba, o una dirección en un dominio reservado como `.test` o `example.com`.
- **shared-address**: una identidad unida por una dirección que tiene una persona de otro nombre, como un buzón
  compartido o de empresa.
- **mixed-names**: una persona con nombres distintos y ningún teléfono ni dirección en común.

Quedan fuera lo que vinculaste tú, las identidades que una persona ya tenía cuando le vinculaste otra, y las
identidades que mantuviste juntas al rechazar una separación.

Cuando una duda es errónea (un apodo junto a un nombre completo, por ejemplo), dile a wcat que la persona está bien
como está:

```sh
wcat people links resolve person:42 keep
```

Las identidades en duda dejan de listarse hasta que una de ellas pase a otra persona. Una identidad que se une a la
persona más tarde se comprueba de nuevo, y una separación de las mantenidas hecha por un agente se rechaza. Solo lo
ejecutas tú, en un terminal o en WireCat Desktop.

### Deshacer un vínculo

- `wcat people unmerge merge:12-34` devuelve las identidades de una fusión a la persona de la que venían.
- `wcat people unlink telegram:12345 --from person:me` vuelve a dar a una identidad tuya una persona propia.
- `wcat people unlink email:kai@example.com max:6789 --from person:42` mueve varias identidades de una persona a una
  sola persona nueva.

`unlink` toma cada identidad por su id exacto, tal como lo lista `wcat people show`, nunca por un nombre. `--from`
nombra la persona que dejan, como `person:<uid>` o `person:me`, y es obligatorio. Cuando una identidad está en otra
persona, nada cambia: el rechazo (`identity.held-elsewhere`) nombra a la persona que la tiene, para que lo compruebes
antes de ejecutarlo de nuevo con esa persona.

Lo tuyo se aplica al momento, en un terminal o en WireCat Desktop. Después, ninguna coincidencia automática vuelve a
unir a esas personas. Un `unlink` o `unmerge` de un agente necesita `--reason` y solo propone la separación: espera en
`wcat people review` con el motivo, y solo tu `wcat people confirm` la lleva a cabo. Una separación que rechazas no se
vuelve a proponer mientras esas identidades sigan en esa persona, y `people links check` deja de listarlas. Un
`wcat people link … --reason` de un agente espera igual, salvo que wcat encuentre una prueba fuerte, como explica
[Enlazar las cuentas de una persona](#link-a-persons-accounts).

### Eliminar a una persona

`wcat people delete person:42` muestra lo que se iría y no cambia nada. `--yes` elimina:

- la persona y sus identidades;
- las personas unidas antes a ella, para que sus nombres y alias no vuelvan como una persona nueva (`merged` en
  `--json`);
- tus notas sobre ella;
- las etiquetas, los vínculos, los alias y las menciones que la nombran.

Un hecho, una tarea o un registro importado que la nombra se queda y pierde el nombre. Una nota que solo enlaza a ella
se queda y pierde el enlace. Los mensajes, el correo
y las reuniones pertenecen a su fuente: se quedan, y la próxima sincronización vuelve a hacer de su remitente una
persona. Una factura, un pedido o una suscripción que nombra a la persona se cambia primero: hasta entonces la
eliminación se rechaza y los nombra. A ti mismo (`person:me`) no te puedes eliminar. Solo tú lo haces, en un terminal o en WireCat
Desktop.

Para elegir la nota principal sobre la persona, consulta [la nota sobre una persona](https://wirecat.dev/en/docs/files).

## Las personas que conoces

```sh
wcat people list                          # people, the ones who write to you most first
wcat people list kind:organization        # companies, shops, airlines
wcat people list kind:all --sort recent --page 2
wcat people list name:ivan --json
wcat people check ivan petrov             # before adding a person: who already has this name
```

`people list` muestra un tipo cada vez, personas por defecto, primero las que más te escriben. Cómo se decide cada tipo
y qué contiene cada fila está en [Tipos de personas y sus campos](#kinds-of-people-and-their-fields).

`people check` lista las personas cuyos nombres empiezan como las palabras que escribes, en cualquier orden y en
alfabeto latino o cirílico, primero el mismo nombre (`same_name`): «Светлана» encuentra también Svetlana. Las búsquedas
`name:` también encuentran un nombre en cualquiera de los dos alfabetos. wcat une personas por nombre y apellido, nunca solo por el nombre de pila:
[vincúlalas](#link-a-persons-accounts) tú.

wcat nunca une a nadie contigo por su cuenta. Una cuenta que conectas a nombre de otra persona, como el buzón de tu
pareja o el mensajero de tu cónyuge que lees, espera en `people review` como coincidencia con la señal `account`, igual
que cualquiera cuyo teléfono o dirección también es tuyo. El teléfono de una empresa y el número de un bot no unen ni
proponen a nadie. Un buzón compartido como `info@` no une a nadie, pero sugiere cada par de sus personas
([Enlazar las cuentas de una persona](#link-a-persons-accounts)).

## Bots

Un bot es un programa que te escribe: una dirección no-reply o de avisos, el correo de un servicio, el bot de un
mensajero. Se guarda aparte de las personas. Tiene un nombre, sus identidades y, si hace falta, una organización, y no
tiene vínculos, tareas ni revisión de uniones. Su referencia es `bot:<id>` (`sender-bot:<id>` antes de wcat sobre cli-core 2.0, que se sigue leyendo). Los
agentes son otra cosa: `agent:<id>`, y los muestra `wcat agents list`.

```sh
wcat bots list                            # every bot, by name
wcat bots list name:shop                  # a part of a name, address or username, 3 characters or more
wcat bots list 'organization:"organization:3"' --page 2
wcat bots list type:receipts              # bots that send orders, bills or shipping notices
wcat bots show bot:3                      # its identities and every move to or from it
```

`type:` es lo que envía un bot, un tipo cada vez: `alerts` (códigos de seguridad, avisos de inicio de sesión y del
sistema, avisos de la cuenta), `receipts` (pedidos, facturas, envíos), `newsletters`, `marketing` (promociones) o
`messenger` (un bot en un mensajero). Lee el tipo de cada correo, así que la primera lista de este tipo tras llegar
correo nuevo puede tardar unos segundos.


Cada bot tiene `name`, `display_name`, `organization`, `author` (`rules`, u `owner` cuando lo moviste tú), `reason`,
`identities`, `messages_from` (los mensajes y el correo que envió), `last_contact`, `reach` (`direct`, `group` o
`broadcast`) y `signals`. Las reglas deciden que algo es un bot por lo que llevan sus mensajes. Puedes corregirlas:

```sh
wcat bots move noreply@shop.example --kind bot                # this address is a program
wcat bots move bot:3 --kind person                     # this bot is a person after all
wcat bots move telegram:12345 --kind bot --into bot:3  # this account is the same program as bot:3
```

Mover un remitente se lleva toda su historia, pasada y futura. Sus mensajes y su correo se quedan donde están y cuentan
para el bot o para la persona, y ninguna regla lo vuelve a mover. `bots show` lista cada movimiento. Moverlo en sentido
contrario lo deshace, y una persona que vuelve conserva su `person:<uid>`. Solo tú puedes mover un remitente: un
`bots move` de un agente se rechaza. `<who>` se escribe exactamente: `bot:<id>`, `person:<uid>`, una dirección o
`<messenger>:<id>` tal como lo muestra `wcat people show`, nunca un nombre.

Los comandos de bots cuentan sobre todas las cuentas, así que no se ejecutan en un grupo de cuentas.

## Importar los contactos de un teléfono

Exporta los contactos de tu teléfono como un archivo vCard (`.vcf`) e impórtalos con el nombre del teléfono:

```sh
wcat records check contacts.vcf --account phone:pixel --region ru
wcat records import contacts.vcf --account phone:pixel --region ru
```

Un archivo vCard de otro sitio, como una libreta de direcciones o un CRM, va en cambio a la cuenta de una importación:
`wcat records import contacts.vcf --account import:contacts`. La nota de una tarjeta se conserva, y la búsqueda encuentra
sus palabras.

Un contacto se vincula a la persona que ya tiene una de sus direcciones de e-mail o números de teléfono, o se crea
como persona nueva. Un número escrito sin `+`, como `8 900 000-00-02`, se lee en el país que nombra `--region` (`ru`,
`gb`, `de`, etc., en mayúsculas o minúsculas). Sin `--region`, ese número se guarda pero no se busca, así que el
contacto puede convertirse en una segunda entrada de alguien que ya tienes. La importación dice qué tarjetas son.

`wcat search people <name>` encuentra a una persona que creó una importación, por su nombre o por su dirección de
e-mail. Una tabla de personas, o una carpeta de tablas con sus empresas, mensajes y reuniones, entra de la misma forma:
consulta [Traer datos de otro sistema](./business.md#bring-data-in-from-another-system). Igual entran las exportaciones de
LinkedIn, Google Contacts, un calendario y WhatsApp: consulta [Exportaciones de otras aplicaciones](./business.md#exports-of-other-apps).

## Organizaciones y proyectos

Las organizaciones y los proyectos son tuyos, no están ligados a una cuenta de un servicio de
mensajería.

- Una **organización** es una empresa, un equipo, una familia o una comunidad.
- Un **proyecto** tiene un nombre, una clave corta como `HRB` (3 o 4 letras y dígitos), un tipo y, si
  quieres, la organización a la que pertenece.

```sh
wcat organizations add 'Synthetic Studio' --kind company
wcat organizations list 'name:*studio*'
wcat organizations show organization:1
wcat organizations rename organization:1 'Synthetic Studio Ltd'
wcat organizations update organization:1 --own on
wcat organizations list own:true
wcat projects add 'Harbour' --key HRB --scope work --organization organization:1
wcat projects list
wcat projects context HRB
```

`--scope` es `personal` o `work`. `name:` no distingue mayúsculas y toma `*` como cualquier texto, así que `name:*studio*` encuentra todos los nombres
que contienen la palabra. `organizations add` y `organizations rename` de un agente se escriben al instante, como los tuyos.
Los ajustes `permissions` de wcat son los que los limitan. `wcat organizations delete organization:1` muestra lo que
supone eliminarla y no cambia nada. `--yes` la elimina con tus notas sobre ella y las etiquetas, los vínculos y las
menciones que la nombran. Sus oportunidades, leads, proyectos y las notas que solo enlazan a ella se quedan sin ella. Solo tú eliminas una, y nunca una de tus propias
empresas. `projects context` recibe una clave, un número, `project:<id>`, el nombre exacto o un alias.
`projects context` muestra las personas enlazadas al proyecto, las notas que tratan sobre él o que enlazan a él, y sus
etiquetas. `organizations update --own on` marca una de tus empresas, y `--own off` dice que no lo es, diga lo que
diga un CRM: la marca de empresa propia de un CRM nunca deshace tu palabra. Solo tú lo decides: un agente por MCP y una
ejecución sin nadie en la terminal se rechazan, la terminal de un agente con `proposal.owner-only` salvo que
`--as-owner` reciba un sí en la terminal, y WireCat Desktop pasa `--from-app`. El campo `own` de cada organización dice
si es una de las tuyas y `own_by` quién lo dijo (`owner` o `crm`). `own:true` lista las tuyas. Una sincronización de
CRM convierte a sus usuarios en empleados, y a sus empresas, según su tipo, en clientes, proveedores o socios, de cada
una de tus empresas. `organizations context` muestra las personas de la organización por rol, sus clientes, proveedores y socios,
sus proyectos, las oportunidades y los leads abiertos, las facturas, los pagos y los pedidos tal como están guardados
(totales por estado y moneda, solo filas confirmadas), cuánto te escribieron sus personas, las tareas abiertas de sus
proyectos, sus categorías, las notas sobre ella y sus etiquetas. Cada relación indica su estado, y `coverage` lo que
no se leyó. `wcat organizations list category:client` lista las organizaciones que son clientes de una de las tuyas, y
`supplier`, `partner` y `employer` funcionan igual. Una categoría se lee de las relaciones cada vez y nunca se guarda.
Para un proyecto, la vista también agrupa los documentos clave, las relaciones, los hechos y los seguimientos de reuniones pendientes
bajo `review`, separados de las tareas numeradas abiertas que ya existen. No confirma nada. La vista de texto muestra
las referencias de las propuestas; `--json` incluye la evidencia, el alcance de las fuentes y los comandos de continuación. Las vistas previas
de hechos y tareas contienen 20 registros cada una. Las vistas previas de reuniones leen como máximo cinco lotes propuestos por cada cuenta
de reuniones enlazada, en ocho cuentas. Lee un lote completo antes de revisarlo, porque puede abarcar varios proyectos.

La clave
de un proyecto también se usa para sus tareas, como `HRB-1` ([tareas](./tasks.md#tasks-in-a-project)).

## Tú y tus empresas

Cuenta una vez a los agentes quién eres y a qué se dedican tus empresas, y cada agente que conectes lo leerá antes de
escribir una propuesta, responder a un cliente o preparar una reunión por ti. Se queda en este ordenador.

```sh
wcat owner show
wcat owner update --name 'Noor Test' --text-file bio.md
wcat owner organizations add Northwind --domain northwind.example --role founder --position CEO
wcat owner organizations update organization:12 --text-file company.md --domain northwind.example
wcat owner organizations update organization:12 --remove-domain old-northwind.example
wcat owner organizations list
wcat owner organizations remove organization:12
```

`owner show` da, en una sola lectura: tu nombre y tus cuentas, el texto sobre ti, los archivos y carpetas sobre ti, y
cada una de tus empresas por id con sus dominios web, tu rol y tu cargo en ella, el texto sobre ella, sus archivos y
sus carpetas. Un texto de más de 20 000 caracteres se corta, con `truncated: true`, y `next` indica `wcat show <note>`
para leerlo entero. `next` también indica el `organizations context` de cada empresa y una búsqueda en la carpeta de
cada una.

- **`organizations add <name>` busca antes de crear.** Primero la organización que tiene uno de los valores de
  `--domain`, como dominio o como una dirección en él, después la que tiene exactamente ese nombre. Una coincidencia
  pasa a ser tuya, ninguna crea una empresa nueva, y más de una se rechaza con `organization.ambiguous` y los
  candidatos, para que pases `organization:<id>`. `organizations add organization:12` marca esa, como hace
  `organizations update --own on`.
- **Un dominio** se rechaza si es de correo gratuito (`organization.domain-free-mail`) o si otra organización lo tiene
  (`organization.domain-held`, que nombra esa organización).
- **`--remove-domain`** quita un dominio a la empresa, y uno que no tiene se omite. Las direcciones de ese dominio que
  el correo vinculó a la empresa se quedan, así que a otra organización se le sigue rechazando.
- **`--text` y `--text-file`** sustituyen el texto sobre ti o sobre la empresa y guardan el anterior como revisión.
  `--text-file -` lee stdin, para WireCat Desktop (`--from-app`). En tu propia terminal, una ejecución cuyo stdin no es
  la terminal cuenta como desatendida y se rechaza, así que indica la ruta del archivo. `--revision` es la revisión que
  leíste: si alguien editó después, se rechaza y no se escribe nada del comando.
- **`--role`** (`owner`, `founder`, `employee` y los demás roles en una organización) y **`--position`** cambian tu
  única relación con la empresa, nunca añaden una segunda.
- **`organizations remove`** dice que una de tus empresas ya no es tuya, diga lo que diga un CRM. La organización, sus notas
  y sus vínculos se quedan. Para renombrar una empresa, usa `wcat organizations rename`.
- **Los archivos y las carpetas** vienen del files CLI: `files sources add <file> --subject person:<id>` o
  `--subject organization:<id>` añade un archivo, y una carpeta de documentos que el files CLI importa sobre ti o sobre
  una empresa aparece con su ruta, el número de documentos y la última lectura. `owner show` muestra ambos.
- **Solo tú lo escribes.** Un agente por MCP y una ejecución sin nadie en la terminal se rechazan, la terminal de un
  agente con `proposal.owner-only` salvo que `--as-owner` reciba un sí en la terminal, y WireCat Desktop pasa
  `--from-app`. Un agente que descubre algo sobre ti propone un hecho en su lugar. `show` y `organizations list` son
  lecturas.
- **Con `WCAT_GROUP_LOCK`** los textos y las empresas se muestran a todos los grupos, igual que tus propias notas. Los
  archivos y las carpetas solo se muestran cuando el grupo tiene su cuenta: pon la carpeta de una empresa en tu grupo
  `work` (`wcat groups add work import:<name>`).

## Documentos clave de un proyecto

Un **documento clave** es una nota, archivo o mensaje guardado que conviene leer primero sobre un proyecto, con un motivo breve. La marca pertenece a un proyecto: el mismo archivo puede ser clave para uno y no para otro.

```sh
wcat projects key-documents add HRB document:3 --reason 'the plan everyone follows'
wcat projects key-documents add HRB msg:telegram/1/77/42 --reason 'the agreed budget'
wcat projects key-documents list HRB
wcat projects key-documents remove HRB document:3
```

`projects context` empieza por ellos: título, ruta y motivo. Si el archivo o mensaje desaparece del almacén, la marca permanece con `available: false` hasta que la elimines. `wcat search all` y `wcat search notes` con `--project HRB` ponen primero los documentos clave sin excluir los demás; `search notes` los marca `key`. Una marca añadida por un agente espera confirmación e identifica al agente, como un vínculo.

**Empieza a trabajar en un proyecto con `wcat projects context <key>`**, personalmente o mediante tu agente.

Una etiqueta global como `key` (`wcat tags add key --note document:3`) no identifica un proyecto. Conviértela en documento clave con `wcat projects key-documents add` y retira la etiqueta con `wcat tags remove key`.

## Quién pertenece a dónde

Una **relación** indica que una persona pertenece a una organización o trabaja en un proyecto, que reporta a
alguien, o que una organización es cliente o socia de otra:

```sh
wcat relationships add person:PERSON_UID organization:1 --role employee --position CTO --start-date 2026-01-01
wcat relationships add person:PERSON_UID project:1 --role contributor
wcat relationships add person:PERSON_UID person:OTHER_UID --kind reports-to
wcat relationships add organization:2 organization:1 --kind customer-of
wcat relationships list 'about:"project:1"'
wcat relationships list kind:reports-to 'to:"person:5"'
wcat relationships list standing:reported include:ended --limit 50
wcat relationships end 4 --end-date 2026-09-30
wcat relationships remove 4
```

`--position` guarda el cargo aparte del rol, y `--start-date` y `--end-date` (el último día) dicen cuándo estuvo
vigente. `wcat relationships end <id> --end-date <date>` dice que ya no está vigente. La relación se queda, como
`ended`.

Tipos: `member-of`, `reports-to`, `customer-of` (leído al revés, proveedor de), `partner-of` y `related-to`. Un rol
sale de una lista. En una organización `employee`, `contractor`, `founder`, `owner`, `manager`, `adviser`, `contact`.
En un proyecto `owner`, `manager`, `contributor`, `client-contact`, `approver`. En una oportunidad o un lead `owner`,
`contact`, `decision-maker`, `influencer`. Entre personas y organizaciones (`related-to`) se ofrecen `colleague`,
`adviser`, `investor`, `mentor`, `family`, `friend` (otra palabra se guarda, como `custom`). Un cargo no es un rol, indícalo con `--position`.
`wcat relationships roles list` muestra las listas. `wcat relationships roles add organization board-member --label 'Board member'`
añade un rol tuyo, y `remove` lo quita mientras ninguna relación lo use. Solo tú cambias las listas. Un rol guardado
antes de estas listas se queda como estaba escrito, y `relationships list` lo marca como `custom`. `role_list` en cada
fila nombra la lista de la que viene su rol. Una fila con un documento en un extremo lleva `from_document` o
`to_document`: título, ruta de la carpeta, el enlace que lo abre y cuándo cambió por última vez.

`relationships list` filtra por `kind:`, `role:`, `standing:`, `from:`, `to:` y `at:<day>` (vigente ese día), y pagina
con `--limit` y `--page`. `at:<day>` significa vigente al inicio de ese día UTC. Deja fuera las que terminaron salvo
que añadas `include:ended`, y lista las propuestas que te esperan con `standing:proposed`. Con `about:<ref>` cada fila
indica su `direction` (`outgoing` o `incoming`) y, si es entrante, su `inverse`, como `manages` para `reports-to` leído
al revés. Cada fila muestra su estado y, si viene de un CRM, la cuenta que la informó.

Lo que significa el rol aquí va al lado, con tus palabras, en `--role-note`. Un rol de texto libre de antes de las
listas se sigue leyendo. Para cambiarlo, pon un rol de la lista y guarda las palabras antiguas como nota:
`wcat relationships update 4 --role client-contact --role-note '<the old words>'`.

Una persona en un proyecto también tiene un **nivel de implicación**: cuánto tratas tú con ella, no cuánta actividad
tiene. Es `none`, `low`, `medium` o `high`, y sin él es desconocido. Alguien que escribe en el grupo del cliente pero
a quien rara vez respondes sigue siendo miembro, con `low`:

```sh
wcat relationships update 4 --engagement low
wcat relationships update 4 --role approver --role-note 'signs the acts'
wcat relationships update 4 --engagement ''    # back to unknown
```

`wcat projects context` y `wcat relationships list` ordenan a las personas del proyecto así: high, medium, unknown,
low, none.

Un chat también puede ser de un proyecto, así `wcat projects evidence` lo lee entero, no solo los mensajes que nombran
el proyecto. La referencia nombra la cuenta del chat, así que no se adivina ninguna cuenta:

```sh
wcat relationships add chat:telegram/1/123 project:1
```

Para un chat solo se permite `member-of` un proyecto.

Las relaciones son afirmaciones tuyas. No unen dos cuentas en una persona. Una que añade un agente en su terminal
es una propuesta para ti, con el nombre del agente, no una relación. `--as-owner` la hace tuya
después de que respondas «y» en el terminal.

wcat puede proponer los chats, hilos de correo y personas que parecen de un proyecto: su nombre o sus alias en títulos de chats
y en mensajes, grupos y diálogos de sus miembros confirmados, personas que escriben en sus chats confirmados. Sin proyecto,
propone personas que te escriben desde el mismo dominio de empresa.

```sh
wcat relationships scan HRB --source all        # lists them, writes nothing
wcat relationships scan HRB --source all --yes  # proposes them for review
wcat review list kind:relationship
```

Una persona propuesta porque escribe en un grupo del proyecto dice qué grupo y cuánto: "wrote 40 messages in
«Sales» (25 people)". Cuando un análisis propone dos o más remitentes de un grupo, muestra el comando que los lista
juntos, para que decidas sobre las personas de ese grupo de una vez, aparte de las personas con las que trabajas directamente:

```sh
wcat review list via:chat:max/1/-100                # that group's senders; next names the confirm command
wcat review confirm 17070-17074                     # all of them
wcat review reject 17070-17074 --reason "not this project"
```

Las propuestas esperan hasta que las confirmes en `wcat review`, y antes de eso no aparecen en el contexto de una persona. Un
par que rechazaste nunca se vuelve a proponer. Las personas se identifican por la cuenta que escribió, nunca por un nombre en un texto.
Los dominios de correo gratuito habituales, como Gmail, nunca se usan para propuestas.

## Reuniones en un proyecto

Si tus reuniones están guardadas en el almacén local, puedes enlazar una reunión a un proyecto:

```sh
wcat projects meetings link HRB 5 --account zoom:ACCOUNT
wcat projects meetings list HRB --source zoom:ACCOUNT
```

Nombra exactamente la cuenta de la reunión. `confirmed:false` muestra los enlaces que propuso un agente;
para confirmar uno, repite `link` con el valor `--fingerprint` que aparece en esa lista.

## Otros nombres para proyectos y etiquetas

La gente llama al mismo proyecto de formas distintas. Puedes dar otros nombres a un proyecto o a una
etiqueta, para que una búsqueda o un agente los encuentre por cualquiera de ellos:

```sh
wcat vocabulary list kind:project
wcat vocabulary show 'Harbor' --kind project
wcat vocabulary aliases add project:1 'Harbor' --fingerprint VALUE
```

`vocabulary list` muestra cada proyecto, etiqueta y tema con sus otros nombres y un valor de
comprobación. Pasa ese valor a `--fingerprint` cuando añadas o quites un nombre; si la lista cambió
mientras tanto, wcat se niega y vuelves a mirar. `wcat vocabulary check 'on-boarding'` muestra
etiquetas parecidas que ya existen antes de que crees una nueva, para que no acabes con `onboarding`
y `on-boarding`.

## Tipos de personas y sus campos

`people list` muestra un tipo cada vez. Lo decide la primera regla que se cumple, y `kind_signals` dice cuál:

1. **person**: tú, las personas que añadiste a mano y cualquiera con una tarea asignada, siempre.
2. **automated**: una persona cuyo correo está casi todo en la bandeja de envíos masivos o a cuyo correo nunca
   respondes, o un nombre como «Notifications» o «Рассылка». Los bots no son personas, así que `people list` nunca los
   muestra: consulta [Bots](#bots).
3. **organization**: una cuenta que posee una organización, una dirección compartida como `info@`, o una forma
   jurídica o una palabra de empresa en el nombre (ООО, LLC, Airlines, Hotel, Team…).
4. **person**: un nombre legible y un lazo contigo: un chat uno a uno en el que escribiste al menos una vez (o uno sin
   ningún mensaje suyo todavía), un grupo de 10 personas como máximo en el que está o escribió, correo que le
   escribiste, una reunión, una oportunidad o un lead del CRM cuyo propietario es tu usuario del CRM (vincula ese
   usuario contigo con `wcat people link`), los propios usuarios de un CRM, la agenda de tu teléfono, o un alias o una
   nota privada que le pusiste.
5. **stranger**: un nombre legible y ningún lazo, como autores que solo se ven en grupos grandes, contactos del CRM
   sin ninguna oportunidad tuya y alguien que te escribe en un chat privado al que nunca respondiste. Tu primera
   respuesta ahí lo convierte en persona.
6. **unsorted**: ningún nombre legible.

`kind:person` es el predeterminado, y `kind:all` lista todos los tipos. En la respuesta, el paso `next` llamado `people.kinds`
dice cuántas hay en cada uno de los otros tipos. Cada persona tiene `display_name` (el nombre sin comillas ni espacios
alrededor. Un marcador como «Без имени» cede su lugar al usuario, el teléfono o el correo, y `name` queda como está
guardado), `contact` (el teléfono, si no el correo, si no el usuario. `username_source` nombra el servicio de mensajería
al que pertenece el usuario), `messages_from` (los mensajes y correos que envió), `last_contact` y `ties`. `--sort` es
`interactions` (el predeterminado), `recent`, `name` o `tasks`. Ejecuta `contacts sync` una vez en cada servicio de
mensajería, o nadie tendrá el lazo de la agenda.

Siguiente: [escribe una nota sobre una de ellas](https://wirecat.dev/en/docs/files).
