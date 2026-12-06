---
title: "Datos de negocio"
---

wcat guarda la parte económica de un negocio pequeño junto a tus mensajes y notas: lo que vendes o compras, los contratos
y las suscripciones que hay detrás, tus cuentas bancarias y lo que se movió en ellas. Las facturas, los pagos y los pedidos están en
[Uso](./usage.md#keep-track-of-money), y las negociaciones y los leads en [Uso](./usage.md#track-deals-and-leads).

Cada lista de esta página se filtra con palabras como `status:active`, nunca con opciones. Las opciones de cada comando están en la
[referencia de comandos](./commands.md).

**En esta página:**

1. Importes y monedas
2. Productos
3. Contratos
4. Suscripciones
5. Carteras y movimientos
6. Traer datos de otro sistema
7. Encontrarlo de nuevo

## Importes y monedas

Un importe es un decimal con, como mucho, tantos decimales como tiene su moneda: `50000.00` RUB, `1200` JPY (ninguno),
`1.250` BHD (tres). wcat lo guarda como un número entero de la unidad más pequeña de la moneda, así que el redondeo no
pierde nada. Rechaza un importe con más decimales o una moneda que no conoce. Nunca convierte una moneda en otra: cada
total va por moneda.

Lo pagado de una factura es neto: sus pagos confirmados menos sus devoluciones confirmadas. Una devolución es un pago en el
sentido contrario, y nunca supera el pago que devuelve:

```sh
wcat payments add 5000.00 RUB --kind out --organization organization:3 --refund-of payment:9
wcat invoices show invoice:4
```

Una factura devuelta por completo vuelve a estar `issued`, y se sigue debiendo, hasta que la anulas.

## Productos

Un producto es un bien o un servicio que vendes o compras, con su precio. Cualquiera lo escribe al instante, sin revisión.

```sh
wcat products add 'Bike rental, month' 10000.00 RUB --kind service --unit month
wcat products list kind:service
wcat orders lines add order:3 12 --product product:4
```

Una línea creada a partir de un producto copia su nombre y su precio, así que un cambio de precio posterior deja la línea como estaba.

## Contratos

Un contrato guarda sus fechas, si se renueva y los días de preaviso que necesita. `contracts show` da el último día
para avisar.

```sh
wcat contracts add 'Rental agreement' --kind service --start-date 2026-11-01 --end-date 2027-10-31 --auto-renew on --notice-days 30 --amount 120000.00 --currency RUB
wcat contracts list expires:2026-12-31
```

Uno que añade tu agente con un importe espera tu decisión en `wcat review list kind:contract`.

## Suscripciones

Una suscripción es algo que facturas o pagas una y otra vez: quién lo suministra, quién paga, con qué frecuencia y cada precio
que tuvo. Un precio nuevo es una fila propia desde el día en que empieza, nunca un cambio del anterior.

```sh
wcat subscriptions add Hosting 990.00 RUB --kind payable --supplier organization:3 --period 1-month --start-date 2026-11-01
wcat subscriptions prices add subscription:5 1190.00 RUB --start-date 2027-01-01
wcat subscriptions show subscription:5
```

Las suscripciones y los precios de tu agente esperan tu decisión en `wcat review`.

## Carteras y movimientos

Una cartera es una cuenta bancaria, una tarjeta o efectivo, en una moneda. Un movimiento es lo que el banco dice que se movió. Un pago
es lo que ese movimiento salda. Solo se unen cuando los vinculas.

```sh
wcat wallets add 'Main card' RUB --kind card --institution 'Bank One'
wcat wallets update wallet:2 --opening-balance 15000.00 --opening-date 2026-01-01
wcat transactions add wallet:2 500.00 --kind out --occurred-time 2026-11-14 --description 'Coffee shop'
wcat transactions update transaction:12 --payment payment:9
wcat transactions splits add transaction:12 300.00 Rent --project HRB
wcat wallets show wallet:2
```

`wallets show` suma el saldo inicial y los movimientos confirmados y contabilizados. Lo pendiente o propuesto se
muestra junto al saldo, nunca dentro de él. Solo tú fijas el saldo inicial: por MCP, `wallets update` se rechaza salvo que
lo permitas.

## Traer datos de otro sistema

Un CRM, un programa de contabilidad o una exportación del banco entra como un archivo de registros (JSON, o JSONL con una línea de
cabecera). Compruébalo primero y luego impórtalo:

```sh
wcat records check erp.jsonl --account example-erp:demo
wcat records import erp.jsonl --account example-erp:demo
wcat review list kind:invoice,payment,order,contract
```

También sirve una hoja de cálculo, un tipo por hoja. `wcat records templates list` lista los tipos y sus columnas.
`wcat records templates show invoice --locale ru` escribe la fila de encabezados para rellenar con `;` entre celdas,
como espera Excel en ruso o en español, y `--format json` escribe en su lugar un sobre de ejemplo. La hoja se comprueba
y se importa con su tipo:

```sh
wcat records templates show invoice --locale ru > invoices.csv
wcat records check invoices.csv --type invoice --account sheet:rentals
wcat records import invoices.csv --type invoice --account sheet:rentals
```

Un rol toma el id externo del destino (`wallet` = `W-1`), o `organization:C-1` donde puede ser una persona o una
organización. Una fila que repite el `external_id` de una factura le añade una línea más. `10 000,50` y `09.11.2026` se
leen como los escribe Excel. Cada rechazo nombra la línea y la columna de la hoja.

Un archivo JSON con una lista de filas, cada una un objeto con los nombres de columna de la plantilla como claves, funciona
como una hoja: `wcat records import people.json --type person --account import:crm`. Una lista en una celda es una lista de valores.

Una carpeta de tablas es una sola importación. El nombre de cada archivo `.csv` o `.json` da su tipo: `people.csv` o
`contacts.csv` para personas, `companies.csv` u `orgs.csv` para organizaciones, `messages.csv`, `events.csv` o
`meetings.csv`, y cualquier otro tipo por su nombre (`deals.csv`, `invoices.csv`). Una relación de un archivo a otro se
resuelve en la misma ejecución:

```sh
wcat records check ./crm-export --account import:crm
wcat records import ./crm-export --account import:crm
```

Un archivo cuyo nombre no nombra ninguna tabla, o cualquier otro archivo como un `README.txt`, hace que se rechace la
carpeta entera antes de escribir nada: sácalo antes. `--type` no sirve para una carpeta.
Cada rechazo nombra el archivo, su línea y su columna, como `people.csv:14 email`. Los archivos ocultos se omiten, y
las subcarpetas no se leen.

Los mensajes y los eventos también tienen plantillas: un mensaje de LinkedIn, un chat o un correo (`kind`, `thread`,
`sender`, `recipients`), una reunión con sus `attendees`. Nombran a las personas por el id externo de una fila de persona
de la misma importación, nunca por el nombre, y van a una cuenta `import:<name>`, no a la de un servicio de mensajería.

### Exportaciones de otras aplicaciones

Una exportación que escribió otra aplicación entra tal cual, sin columnas que asignar. La importación reconoce el tipo
por los nombres y la forma de los archivos, sin enviarlos a ningún sitio, y `--format` lo indica cuando no puede. Cada
exportación va a una cuenta de importación propia, que nombras tú: `--account import:<name>`.

| Exportación | Ejemplo | Qué entra |
| --- | --- | --- |
| Archivo de LinkedIn, el zip o su carpeta | `wcat records import Basic_LinkedInDataExport.zip --account import:linkedin` | tus contactos con su empresa y su cargo, tus mensajes e invitaciones; cualquier otra tabla, como un documento que lee la búsqueda |
| CSV de Google Contacts | `wcat records import contacts.csv --account import:google --region es` | personas, sus empresas y cargos; las notas de un contacto, como un documento |
| vCard (`.vcf`) | `wcat records import contacts.vcf --account import:contacts` | personas, como en [Importar los contactos de un teléfono](./people.md#bring-in-a-phones-contacts) |
| Calendario (`.ics`, un archivo o una carpeta o un zip de ellos) | `wcat records import calendar.ics --account import:calendar` | eventos con sus asistentes y su organizador; un evento que se repite, una vez, con su regla guardada |
| Chat de WhatsApp (`.txt` o su zip) | `wcat records import 'WhatsApp Chat with Lena.txt' --account import:whatsapp --me 'Noor Haddad'` | un hilo por chat, sus mensajes y sus remitentes |
| Registro de llamadas del teléfono: el `calls-….xml` de SMS Backup & Restore, o un CSV de registro de llamadas | `wcat records import calls-20261130.xml --account import:phone --region gb` | una llamada por cada una, entrante, saliente o perdida, con su número, nombre, hora y duración; `wcat events list event_type:call` las lista |
| Extracto bancario: OFX, QFX, QBO o el CSV del banco | `wcat records import statement.ofx --account import:bank` | la cuenta (solo los cuatro últimos dígitos de su número) y sus movimientos, que te esperan en `wcat review` |

`wcat records check` lee la exportación de la misma forma y no escribe nada. El recibo nombra lo que contenía la
exportación pero la importación dejó fuera o leyó de otra forma, un `notice <file>:<line>: …` por cada cosa, como un
evento cancelado o los avisos de un chat.

- **WhatsApp.** `--me` es tu nombre tal como lo escribe el chat: tus mensajes pasan a ser salientes. Sin él todos los
  mensajes son entrantes, y un aviso lo dice. Si va primero el día o el mes se deduce de las fechas; un chat cuyas
  fechas no lo aclaran se rechaza hasta que pases `--date-order dmy` o `--date-order mdy`. La exportación no indica
  zona horaria: sus horas se leen en la de este equipo, o en `--timezone Europe/Madrid`, y el recibo dice cuál.
- **Registro de llamadas.** El XML guarda el momento de cada llamada sin zona horaria que adivinar. La fecha y la hora
  de un CSV se leen en la zona de este equipo, o en `--timezone`; el orden de día y mes, como en un chat de WhatsApp,
  con `--date-order` cuando las fechas no lo aclaran. Un buzón de voz, una llamada rechazada o una bloqueada es una
  llamada perdida con esa palabra en su descripción. Una llamada desde un número oculto no tiene número por el que
  guardarla: se deja fuera, y el recibo la cuenta.
- **Extractos bancarios.** OFX nombra sus cuentas, su moneda y un id por movimiento, así que una descarga que se solapa
  con la anterior no añade nada. Un CSV no nombra ninguna cuenta: es una sola cuenta con el nombre de `--account`, así
  que importa cada tarjeta o cuenta en la suya (`import:current`, `import:card`). Su moneda sale de una columna de
  moneda, o de `--currency GBP`; sin ninguna de las dos, el archivo se rechaza. Los importes con coma decimal y `;`
  entre columnas se leen como los escriben los bancos españoles y alemanes. El beneficiario sale solo de una columna
  de beneficiario o contraparte, nunca se adivina por la descripción; los saldos no se guardan.
- **LinkedIn desde el 2026-12-20.** El `Connections.csv` de LinkedIn ya no contiene dirección, empresa ni cargo.
  Importado en la cuenta de una exportación anterior, quita a esas personas sus empresas; impórtalo en una cuenta
  aparte, como `import:linkedin-2026-12`, y el recibo lo dice.
- **Stdin.** Un CSV de Google Contacts o un calendario `.ics` pueden llegar por stdin con `--format`:
  `wcat records import - --format ics --account import:calendar < calendar.ics`. Un chat de WhatsApp llega desde su
  archivo o su zip, cuyo nombre nombra el chat.

El mismo archivo dos veces no cambia nada. Las personas y organizaciones que nombra se emparejan por un correo, un teléfono u
otro identificador exacto, o se crean. Nunca por el nombre. Sus facturas, pagos, pedidos, contratos con importe, suscripciones y
movimientos esperan tu decisión en `wcat review`.

Para ver de dónde salió una entrada, ábrela. `wcat show` y el `show` de cada entrada listan sus `sources`: los registros del
archivo del que se creó, y los registros que la nombran, como una propuesta hecha para una negociación:

```sh
wcat show contract:1 deal:1
wcat deals show deal:1 --json
wcat records show custom:quote:Q-7 --account example-erp:demo
```

Una importación de prueba, o una enviada a la cuenta equivocada, se va entera con
`wcat records clear --account n8n:test --yes`: sus registros, los leads, las oportunidades y los embudos hechos a partir
de ellos, y las personas que solo ella creó. Una persona a la que pusiste una etiqueta o una tarea, o que conoce otra
fuente, se queda. Sin `--yes` solo dice cuántos registros eliminaría. La cuenta de una herramienta de WireCat, como
`tg` o un CRM, no es una importación y la elimina esa herramienta.

## Encontrarlo de nuevo

`wcat search all` encuentra facturas, pagos, pedidos, contratos, suscripciones, productos y carteras por las palabras de
sus números y nombres, junto a tus mensajes, correo y notas. `--only business` busca solo en ellos:

```sh
wcat search all 'Rental agreement' --only business
```

Los movimientos bancarios se encuentran igual, por su descripción. `wcat transactions list` los filtra por cartera,
estado, categoría o proyecto. Una palabra de búsqueda con un operador, como `budg*`, deja fuera los datos de negocio y dice por qué.

Por MCP, la búsqueda de un agente lee los datos de negocio salvo que lo prohíbas: pon la clave `business.list` de
[`permissions`](./configuration.md#permissions) en `deny`, y `search all` los deja fuera y lo indica.
