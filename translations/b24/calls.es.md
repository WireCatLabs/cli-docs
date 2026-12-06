---
title: "Llamadas"
---

Guarda en tu ordenador las llamadas de los teléfonos de Bitrix24, con lo que se dijo como texto, en el mismo almacén
local que las negociaciones, los mensajes y el correo del cliente. El portal guarda sus llamadas en el historial de
llamadas (Telephony → Call history), y `b24` las copia de ahí.

Luego un agente te dice cuándo llamó un cliente por última vez, cómo terminó la llamada y qué se dijo en ella. Las
llamadas de otra centralita también pueden llegar al contacto del cliente en Bitrix24, para que el CRM las muestre.

`meetings sync` copia las llamadas al almacén local de WireCat, y cada `sync` también lo hace. `meetings transcribe`
convierte las grabaciones en texto con un modelo de voz que funciona en este ordenador, o con el servicio de
transcripción que elegiste para todas las herramientas de WireCat (`wcat models speech show`). `calls export` escribe en
Bitrix24 las llamadas de otras centralitas. Necesitas el permiso `telephony` del webhook.

**En esta página:**

1. [Antes de la primera sincronización](#before-the-first-sync)
2. [Copiar las llamadas](#copy-the-calls)
3. [El cliente y el empleado](#the-client-and-the-employee)
4. [Grabaciones](#recordings)
5. [Convertir las llamadas en texto](#turn-calls-into-text)
6. [Permisos](#permissions)
7. [Escribir en Bitrix24 las llamadas de otras centralitas](#write-other-phone-systems-calls-into-bitrix24)

## Antes de la primera sincronización

El webhook necesita el permiso `telephony`, además de `crm`, `user_basic` y `department`. Edita el webhook en
Developer resources → Integrations, marca Telephony y guarda. Una aplicación local necesita el mismo permiso en su
ficha. El empleado que creó el webhook también necesita el permiso del portal para ver las estadísticas de llamadas.

Copiar las llamadas solo lee. Ningún comando hace una llamada ni cambia una línea. Solo `calls export`, desactivado
hasta que lo actives, escribe en el portal. Consulta
[Escribir en Bitrix24 las llamadas de otras centralitas](#write-other-phone-systems-calls-into-bitrix24).

## Copiar las llamadas

`b24 work sync` copia las llamadas después del CRM y dice cuántas en su respuesta. Si no puede copiarlas, por ejemplo
porque al webhook le falta el permiso de telefonía, dice por qué en una nota y la sincronización del CRM termina bien
igualmente. Para dejar las llamadas fuera de `sync`: `b24 work config set sync_calls false`. `meetings sync` copia
solo las llamadas:

```sh
b24 work meetings sync                                   # calls since the last sync, the first reads 30 days
b24 work meetings sync --since-time 2026-11-01T00:00:00Z # calls from a date on
b24 work meetings list                                   # newest first: stored calls and the portal's, never stored
b24 work meetings list --backend archive                 # the store only, offline too
b24 work meetings show 12                                # one call: who, when, how it ended
```

Cada llamada es una reunión de tipo llamada. Su título es "Incoming call" o "Outgoing call": el número del cliente no
está en el título ni en la descripción, así que no llega a un modelo con cada prompt. La llamada guarda su dirección,
el número del cliente (`call.client_phone`), el empleado y su nombre, cuánto hablaron y cómo terminó: contestada, no
contestada, ocupado o fallida. También guarda el contacto, la
empresa o el prospecto del CRM al que el portal vinculó la llamada, y la actividad del CRM de la llamada, como números
para buscar.

### Encontrar la llamada de un compañero

`meetings sync` copia solo las llamadas de los usuarios que cubre la sincronización del CRM. Para encontrar la llamada
de un compañero en el portal, búscala con `meetings list --backend server` y el lenguaje de consulta común. Lee el
portal y no guarda nada; el `provider_id` de cada fila es el `CALL_ID` de la llamada. El portal muestra al usuario del
webhook las llamadas que permite su derecho "Estadísticas de llamadas — Ver", así que un usuario que solo puede ver sus
propias llamadas encuentra solo esas.

```sh
b24 work users list                                       # the employees and their ids
b24 work meetings list --backend server 'manager:10365 started_at>=2026-11-20'
b24 work meetings list --backend server 'manager:10365 started_at:[2026-11-20 TO 2026-11-25] duration_ms>20000'
b24 work meetings sync --meeting <CALL_ID>                # copy that one call, with its recording
```

`manager:` es el id de usuario del empleado, `started_at` la hora de inicio, `duration_ms` la duración de la llamada
en milisegundos, `provider_id` el `CALL_ID`; el portal recibe estos cuatro y la consulta del almacén hace el resto. Las
llamadas más nuevas van primero, como mucho unas pocas páginas por búsqueda: acota `started_at` cuando la respuesta
diga que puede estar incompleta. Todavía no hay filtro por grabación. La búsqueda no necesita el permiso `api`. Usa
`meetings sync --meeting` para copiar una llamada que encontraste: `meetings sync --query` también las copia, pero
sin el nombre del empleado.

En una línea con mucho uso, una primera sincronización lee muchas páginas antes de guardar nada. Si se detiene por su
límite de tiempo, dale un periodo más corto o más tiempo: `meetings sync --since-time 7d` o `--timeout 5m`.

Cada sincronización vuelve a leer las tres horas anteriores a la última, así que una llamada que seguía en curso
aparece la vez siguiente. Un temporizador que ejecuta `sync` también mantiene las llamadas al día.

### De quién son las llamadas

La misma regla que para las negociaciones: una copia nunca es todo el portal. `meetings sync` copia las llamadas del
usuario que inició sesión, o de los usuarios que elegiste en `crm.bitrix24:<portal>.unassigned`
(consulta [De quién son las negociaciones y los prospectos](./usage.md#whose-deals-and-leads)).
Su respuesta dice de quién leyó las llamadas en `calls_of` (el alcance, los ids de usuario y el ajuste que los eligió).
Una sincronización que no encontró ninguna llamada añade un aviso con el comando que copia también las llamadas de los
compañeros, y el de una sola llamada.

Una llamada que nombras por su id se copia la haya atendido quien sea, con sus personas y, con `download_recordings`
activado, su grabación:

```sh
b24 work meetings sync --meeting externalCall.1234   # the call's CALL_ID
b24 work meetings show externalCall.1234             # reads it from the portal and stores nothing
```

## El cliente y el empleado

El empleado de una llamada es la misma persona que el usuario del portal en tu copia: sus llamadas aparecen en esa
persona.

El cliente se encuentra por su número. Un número que el portal escribe con `+` se lee tal cual. Un número sin `+`,
como `79000000001`, necesita su país:

```sh
b24 work config set phone_region ru        # or several: ru,kz
b24 work meetings sync --rescan            # read the calls again with it; each keeps one client
```

Sin `phone_region`, o cuando dos de sus países leen un número de forma distinta, el número se guarda tal como está
escrito y no se une a nadie. Con él, una llamada desde un móvil se une al contacto, a la cuenta de WhatsApp o
Telegram, o a las llamadas de otra centralita que tienen el mismo número. Un fijo no se une a nadie por sí solo: una
línea de oficina es de todos los que trabajan allí.

El número solo encuentra un contacto o prospecto que tenga tu copia, que `sync` toma de los usuarios que elegiste en
`unassigned`, si no de ti. Un prospecto sin contacto es un cliente propio, con el nombre que da el prospecto, así que
una llamada desde su móvil se une a él; varios prospectos con un mismo número son un solo cliente. Los prospectos
copiados por un b24 más antiguo aún no tienen teléfono: `b24 work sync --rescan` los vuelve a leer.
Una llamada de un compañero copiada con `--meeting` encuentra a su cliente solo cuando ese compañero está en
`unassigned` (el webhook de un administrador puede elegir a cualquier empleado) y `b24 work sync` se ha ejecutado. El
vínculo propio del portal entre una llamada y un registro del CRM se muestra en los metadatos de la llamada, pero nunca
se usa para unir: un contacto copiado solo por él saldría de la copia en la siguiente sincronización, que guarda solo
los clientes de los usuarios elegidos.

```sh
wcat context person:12        # the client's history: messages, mail and calls, newest first
```

## Grabaciones

Las grabaciones se quedan en el portal salvo que las pidas:

```sh
b24 work config set download_recordings true
b24 work meetings sync         # downloads the recording of each new call
```

Cada grabación se guarda en la carpeta de estado de b24, en `recordings/<profile>/`, y solo tú puedes leerla.
`meetings show` da su ruta como `local_path`, y WireCat Desktop la reproduce. Una grabación puede ocupar unos
megabytes por llamada: comprueba el espacio antes de activarlo en una línea con mucho uso.

El enlace que da el portal para una grabación lleva un token de acceso. b24 lo sigue justo después de leerlo, sin
redirecciones, y nunca lo guarda ni lo imprime. Cuando tu proveedor de telefonía guarda las grabaciones él mismo, como
hace una centralita en la nube de Beeline, el enlace lleva al servidor del proveedor. b24 solo sigue un enlace así por
https y solo a una dirección de internet pública, nunca a este ordenador ni a tu red local, y no envía con él nada de
tu inicio de sesión en Bitrix24.

## Convertir las llamadas en texto

El texto se hace en este ordenador con un modelo de voz local: ninguna grabación sale de él, salvo que hayas elegido
un servicio de transcripción para todas las herramientas de WireCat con `wcat models speech set openai`. Entonces la
voz va a ese servicio, y la ejecución lo dice en stderr antes de enviar la primera llamada;
`wcat models speech set local` vuelve al modelo local. Con `--offline` nada sale de este ordenador: un servicio elegido se rechaza, y solo se
transcriben las llamadas cuyas grabaciones guardó `download_recordings`; las demás aparecen como fallidas con
`offline.refused`.

```sh
b24 models download gigaam-v3        # once, a few hundred megabytes
b24 work meetings transcribe         # calls of five seconds or more with no text yet, newest first
b24 work meetings transcript 12      # one call's text
```

En una terminal, una ejecución tiene 15 minutos salvo que indiques `--timeout`; la de un agente por MCP tiene 45
segundos. Cerca de ese límite se detiene sola y guarda cada transcripción terminada. Su respuesta nombra las llamadas
que terminó y el comando que transcribe el resto.

Una grabación guardada por `download_recordings` se lee de este ordenador. Cualquier otra se descarga para la
transcripción, y se guarda solo cuando `download_recordings` está activado. Bitrix24 no dice qué lado de una
grabación estéreo es el empleado, y no siempre es el mismo canal. Así que cada llamada se lee por separado, como una
suposición: quien habla primero contestó al teléfono. En una llamada entrante es el empleado, en una saliente el
cliente. El texto los nombra "Manager (nombre del empleado)" y "Client". Un menú de voz, o una palabra que el modelo
oyó en el silencio, puede hacer que la suposición falle. Una devolución de llamada o una llamada informativa, un canal
sin voz o una grabación sin dos canales mantienen "Channel 1" y "Channel 2". También una llamada cuyos dos lados
hablan por primera vez con más de 10 segundos de diferencia: esa grabación seguramente empezó a mitad de la
conversación, y la primera voz no es la de quien contestó. Una espera larga antes de contestar también mantiene los
números. Una llamada de más
de una hora se omite.

## Permisos

Cada comando tiene su propia clave: `meetings.sync`, `meetings.transcribe`, `meetings.list` y otras. Para que los
agentes no copien llamadas:

```sh
b24 work config set permissions.meetings.sync deny
```

`api call voximplant.statistic.get` sigue denegado: su respuesta lleva los enlaces de las grabaciones con sus tokens.
Consulta [Permisos](./permissions.md).

## Escribir en Bitrix24 las llamadas de otras centralitas

Las llamadas de otra centralita, como pbx, pueden llegar al contacto del cliente en Bitrix24, para que el CRM las
muestre junto a las llamadas del propio portal. Está desactivado hasta que lo actives, y escribe cada llamada una vez.

Bitrix24 solo deja escribir una llamada a una aplicación, no a un webhook. Primero inicia la sesión del perfil como
aplicación local ([con una aplicación local](./installation.md#with-a-local-application)), con el host de tu portal y tu
Application ID en lugar de estos ejemplos:

```sh
b24 work session start --portal example.bitrix24.ru --client-id local.0123abcd.45678901
```

Luego actívalo y permite sus dos métodos:

```sh
b24 work config set export_calls true
b24 work config set permissions.api.telephony.externalcall.register allow
b24 work config set permissions.api.telephony.externalcall.finish allow
b24 work calls export --since-time 7d --dry-run   # each call, the fields it would send, where it would land
b24 work calls export --since-time 7d
```

Una llamada llega solo cuando su cliente está vinculado a exactamente un contacto de este portal, y su empleado a un
usuario del portal (`wcat people link` los vincula). Cualquier otra llamada aparece como omitida, con el motivo. Las
llamadas del propio portal se omiten: ya están en Bitrix24.

Cada llamada se registra y se termina con `telephony.externalCall.register` y `telephony.externalCall.finish`, sin un
registro nuevo en el CRM, sin ficha de llamada y sin mensaje en el chat. b24 guarda las llamadas que escribió en su
carpeta de estado, en `calls-export/<portal>.json`, así que una segunda ejecución nunca vuelve a escribir una llamada.
Bitrix24 por sí solo solo detecta una repetición dentro de 30 minutos.

Para pararlo: `b24 work config set export_calls false`. Nada de lo escrito en el portal se deshace.
