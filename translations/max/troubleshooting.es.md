---
title: "Solución de problemas"
---

<a id="comprobación-con-acceso-a-max" />
<a id="no-encuentra-max-tras-instalar" />
<a id="responde-pero-con-otro-perfil" />
<a id="un-comando-se-queda-esperando" />
<a id="lista-vacía-de-chats" />
<a id="límite-recordado" />
<a id="por-código-de-salida" />
<a id="el-comando-responde-pero-el-perfil-está-mal" />

Casi cualquier fallo de `max` se arregla con un solo comando: no hay inicio de sesión, falta el nombre del perfil, MAX pidió esperar o se agotó el límite de envíos por hora. Busca el texto del error entre los títulos: debajo de cada uno se explica qué pasó y qué comando ejecutar.

Empieza con `max personal doctor`: comprueba la instalación y no se conecta a MAX. El código de retorno es el número con el que termina un comando. Lo leen scripts y agentes de IA, y la [tabla de códigos](#коды-возврата) lleva de cada código a la sección correspondiente.

**En esta página:**

1. Qué suele haber pasado
2. Cómo arreglarlo, de lo más rápido a lo más lento
3. Primero, `max personal doctor`
4. Instalación
5. Inicio de sesión y perfiles
6. Configuraciones y valores de opciones
7. Búsqueda de chat
8. Límites y permisos
9. MAX y red
10. Después de enviar
11. Copia y búsqueda local
12. Servidor en segundo plano
13. Comprueba que todo funciona
14. Informar de un problema
15. Resultados parciales y acciones de recuperación
16. Códigos de retorno

## Qué suele haber pasado

- El inicio de sesión caducó o se cerró en la aplicación MAX del teléfono.
- El comando no lleva nombre de perfil, o una errata en el comando se leyó como nombre de perfil.
- MAX respondió «demasiadas solicitudes» y pidió esperar.
- Se activó el límite de envíos por hora o la lista de destinatarios permitidos del perfil.

## Cómo arreglarlo, de lo más rápido a lo más lento

1. Lee la pista debajo del error: suele nombrar el comando que lo arregla.
2. Ejecuta `max personal doctor`. No envía nada y no se conecta a MAX.
3. Busca el texto del error entre los títulos de la página y ejecuta el comando de esa sección.
4. Si la causa no está clara, repite el comando con `--trace`: muestra cada solicitud a MAX mientras se ejecuta, sin texto de mensajes ([diagnóstico](./diagnostics.md)).
5. Si no ayuda, crea un informe: `max personal doctor reports create` ([informar de un problema](#как-сообщить-о-проблеме)).

En la salida de `--json`, un error que termina el comando es una línea en stderr, `{"error":{"code":"…","message":"…"}}`, y el código de retorno dice lo mismo que `code`. Todos los códigos también se encuentran en [directorio de códigos de retorno](./commands.md#коды-возврата).

## Primero, `max personal doctor`

```sh
max personal doctor
```

No se conecta a ningún lado y muestra de qué depende cada comando: versión y entorno, archivo de configuración, token y entrada en el llavero (y si las variables `MAX_*_DIR` lo han movido), almacenamiento compartido, directorio de inicio y pausa de inicio de sesión, si corresponde. **Él responde incluso cuando todo lo demás está roto**; ahí es cuando lo lanzan. Un perfil sin sesión no es un error, sino una línea en la respuesta; el código de retorno sigue siendo `0`. El token nunca se imprime, sólo "es" y "de".

```sh
max personal doctor --online
```

`--online` también inicia sesión en MAX una vez e inicia el servidor MCP. No envía nada y no marca nada como leído. La entrada cuenta para el límite MAX de las entradas, por lo que si hay un error, no se repite ([como se muestra en `max personal doctor`](./diagnostics.md#проверить-установку-max-personal-doctor)).

## Instalación

### `max` no se encuentra después de la instalación

La instalación terminó, pero el terminal dice que no existe el comando `max`. Puedes averiguar el motivo sin utilizarlo:

```sh
npx @wirecat/max-cli personal doctor
```

Aquí `personal` es el nombre del perfil que elegiste al iniciar sesión; el tuyo puede ser otro. `max on PATH` indica si la encuentra; debajo aparece la solución.

**Windows.** npm instala en `%APPDATA%\npm`. Si falta en `PATH`, `max personal doctor` muestra dos órdenes PowerShell para la ventana actual y futuras. Comprueba:

```powershell
npm prefix -g
$env:Path -split ';'
```

El primer comando muestra la carpeta y el segundo lo que hay actualmente en `PATH`. Si la carpeta está en la lista pero `max` sigue sin encontrarse, cierra y vuelve a abrir el terminal: una ventana abierta antes de instalar Node no ve el nuevo `PATH`.

**PowerShell: «running scripts is disabled on this system».** npm crea `max.ps1` y `npx.ps1`, bloqueados por defecto. Usa `max.cmd`, `npx.cmd` (`npx.cmd @wirecat/max-cli personal doctor`) o permite scripts para tu usuario:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

**Linux y macOS.** La carpeta de comandos de npm es `$(npm prefix -g)/bin`. `max personal doctor` muestra una línea `export PATH=…`; añádela a `~/.zshrc` o `~/.bashrc`.

**Hay otro `max` en `PATH`.** Si otro programa con el mismo nombre aparece antes en `PATH`, `max personal doctor` muestra su ruta. Ejecuta nuestra herramienta con la ruta completa o coloca su carpeta antes.

### `npx @wirecat/max-cli` instala la versión incorrecta

`npx` conserva caché. Usa una versión explícita:

```sh
npx @wirecat/max-cli@latest --version
```

## Inicio de sesión y perfiles

### «no session for profile "personal"»

```json
{"error":{"code":"authentication_error","message":"no session for profile \"personal\" — run `max personal setup` in a local terminal; agents: read `max skill show`"}}
```

Código `4`: no hay token. No has entrado, usaste **otro perfil** o variables de directorios distintas.

```sh
max personal setup                  # первый запуск
max personal chats list    # или назвать профиль, в который входили
```

Si el primer inicio se interrumpe, repite `max personal setup`. Un token caducado requiere volver a iniciar sesión explícitamente: `max personal session start qr`. El agente debe leer primero `max skill show`.

⚠ Una causa habitual es `MAX_CONFIG_DIR` en una ventana y no otra. Cambia también el llavero. Comprueba `env | grep MAX_`.

### «profile "shop" is a bot»

```json
{"error":{"code":"authentication_error","message":"profile \"shop\" is a bot — its commands are `max shop bot …`; `max shop session start` would add a personal account to it"}}
```

Usaste una orden personal sobre un bot. Sus órdenes contienen `bot`:

```sh
max shop bot chats list
max shop bot messages list -100
```

No hace falta `max shop session start`, salvo que también quieras una cuenta personal con ese nombre. `max shop doctor` indica qué existe.

### «no token found for profile "personal", although it has logged in on this machine»

Código de retorno `4`; en `max serve` y en una ejecución programada es `12` con el motivo `credentials.unreachable`: lo vuelven a intentar más tarde. Ya se ha iniciado sesión en el perfil de esta computadora, pero el token no se puede leer. Casi siempre se trata de un almacenamiento de contraseñas bloqueado o al que `max` no ha llegado. Justo después de arrancar el equipo, el almacenamiento solo se abre cuando inicias sesión en el sistema, y una ejecución programada lo espera por sí sola. Desde cron, vía ssh o desde otro entorno sin `XDG_RUNTIME_DIR`, `max` no llega al almacenamiento. **No vuelvas a iniciar sesión**: esto agregará otro dispositivo a tu cuenta y la próxima vez desde el mismo entorno, el token no se volverá a leer. `max personal doctor` mostrará si ve el token; cómo configurar cron - en la sección [ejecutar según lo programado](./recipes.md#как-запускать-по-расписанию).

### «MAX refused this profile's last login for too many attempts»

Código `8`: demasiados accesos. `max` recuerda la negativa y espera, tanto comandos como `max personal session start` y servidor. Las negativas consecutivas aumentan el plazo: 1 minuto, 5, 30, una hora, 6 horas, un día. Un acceso correcto lo reinicia.

**Espera.** Reintentar antes cuenta y puede prolongar restricciones. Reduce frecuencia programada; `max personal doctor` muestra el final de la pausa.

Cómo se estructura el ritmo de las solicitudes, esperas y comandos paralelos - en [límites y esperas](./limits.md).

`max personal serve` y `max personal server start` se detienen ante rechazos de autenticación, aunque sí reconectan por fallos de red.

### Una errata en el comando se lee como nombre de perfil

Una primera palabra desconocida se interpreta como perfil; una errata puede cambiarlo:

```text
"chat" is not a command, so it was read as a profile name — and no command followed it.
```

Es `chats`, plural. `max commands` los enumera todos.

## Configuraciones y valores de opciones

### «is an unknown setting»

```json
{"error":{"code":"configuration_error","reason":"config.invalid","message":"…/config.json: profiles.personal.limitt is an unknown setting","retry":{"safe":false}}}
```

Código `3`. En un archivo de configuración, un campo que no está en el esquema casi siempre es un error tipográfico y el mensaje indica su ruta. Rechazado a propósito: un campo silenciosamente ignorado vale medio día de desconcierto. Todos los campos están en [referencia de configuración](./configuration-reference.md).

### «--limit takes a whole number from 1 upwards, not "abc"»

Código `2`; igual para `--page`. Sin validación, un valor no numérico vaciaría la lista silenciosamente.

### «query.invalid-date … use an ISO date, today, yesterday, 30m/2h/7d ago, or a quoted timestamp with offset»

Código `2`: la consulta no entendió la hora en `date<…` o `date>…`. Acepta una fecha ISO 8601, `today`, `yesterday`, tiempo relativo o una hora exacta entre comillas, con segundos y desfase:

```sh
max personal messages list 0 'date<"2026-09-20T01:00:00Z"'
max personal messages list 0 'date<2h'
```

Para ID utiliza `id<…`: contiene el tiempo sin necesitar lectura previa.

### «--at-time takes a time like 2026-09-25T09:00 or a delay like 30m, 2h, 1d»

Código `2`: `--at-time` acepta hora local o retraso en minutos, horas o días, no segundos. Entre un minuto y un año.

### «--timeout takes a duration with a unit — 500ms, 30s, 2m, 4h or 1d»

Código `2`: `--timeout` y `MAX_TIMEOUT` aceptan `ms`, `s`, `m`, `h` o `d`. Un número sin unidad se rechaza.

### «--all and --page ask for different things; use one or the other»

Código `2`: ambas opciones juntas. Rechaza en vez de elegir y mostrar un resultado engañoso.

## Búsqueda de chat

### «matches N chats»

```text
"Иван" matches 2 chats — name one by its id:
  123  Иван Петров
  456  Иван и друзья
```

Código `2`: varios chats coinciden. No adivina porque enviar al equivocado no se deshace. Concreta o usa ID.

### «no chat matches»

Código `6`: no existe ese nombre. Un chat personal usa el nombre de la persona; sin contacto conocido puede no tener título. Usa ID de `max personal chats list`.

## Límites y permisos

### «profile … has sent N messages in the hour …»

Código `8`: límite `sends_per_hour`, por defecto 30. El error indica cuándo repetir. Súbelo solo intencionadamente con `max personal config set sends_per_hour <n>`.

### «chat … is not on the recipient list of profile …»

Código `7`. El perfil tiene habilitada una lista de destinatarios, pero este chat no está en él. Si es posible chatear, agréguelo usted mismo: `max <профиль> recipients add <чат>`. El agente aquí debería detenerse y preguntarle ([protección contra misdirect](./security.md#защита-от-отправки-не-туда)).

### «profile … does not let … write» o «profile … denies …»

Código `5`, antes de que nada pasara a MAX. El perfil `permissions` fue rechazado: `deny` prohíbe la lectura, `readonly` prohíbe la modificación. El error dice cuál es la clave, dónde se especifica y qué comando la resolverá ([permisos](./configuration-reference.md#права-доступа)). El agente debería detenerse y preguntarle, no cambiar la configuración.

### «… asks before it acts»

Código `7`. El nivel de comando es `ask`, pero no hay nadie que responda: no hay terminal, o el comando se lanzó desde `--json` o `--jsonl`. El error nombra una bandera que responde "sí": `--allow-dangerous` para eliminación, `--yes` para cualquier otro cambio. Añádelo sólo si realmente lo deseas. El agente debería detenerse y preguntarle.

### Límite guardado

Si el servicio de mensajería indica cuánto debes esperar, `max` recuerda ese tiempo para la operación y el chat. Un reintento antes de que termine devuelve inmediatamente el código `8` sin contactar con el servicio de mensajería. Actualmente MAX no indica esos tiempos, por lo que no se registra un bloqueo para una cuenta personal de MAX ni se retienen los envíos. Una pausa de inicio de sesión de `max` protege frente a los inicios frecuentes; `max personal doctor` muestra su duración.

Las esperas recordadas y las retenciones de envíos aparecen en `max personal server status` (`flood`). `max personal flood
clear` las olvida sin cambiar nada en MAX. Ejecútalo solo cuando MAX ya no limite la cuenta. MCP no ofrece este comando: el agente no debe quitar un límite para reintentar.

## MAX y red

### «MAX answered with something we did not expect»

Aviso en stderr mientras **sigue funcionando**. MAX cambió una respuesta del protocolo no oficial.

Si aparecen campos vacíos, puede ser la causa. Envía la línea completa con ruta y tipo esperado, sin contenido.

### El comando se bloquea

Conecta pero no recibe respuesta. Al agotar espera devuelve `9`, `timeout`.

```sh
max personal chats list --trace
```

Si la línea `→` sin el par `←` es visible, la solicitud se fue y no regresó: esta es una red o MAX, no un programa ([cómo leer `--trace`](./diagnostics.md#показать---trace)).

Hay dos límites distintos:

```sh
max personal chats list --timeout 30s     # на команду целиком, включая вход
```

`timeout_ms` de [Configuración](./configuration.md) limita **una respuesta**; varias solicitudes multiplican el tiempo. `--timeout` limita todo y devuelve `9`, cerrando la conexión.

Si no hay líneas y no termina, informa del defecto con `--trace`. Imprimir un resultado sin terminar también es un fallo.

## Después de enviar

### `outcome_unknown` después de enviar

Código `14`: **pudo enviarse**. La solicitud salió y no llegó respuesta; no es éxito ni fallo confirmado.

Repite **solo con el mismo `--operation-id`** del error; MAX elimina duplicados:

```sh
max personal messages send 0 "текст" --operation-id 1789784741828
```

Sin `--operation-id` sería otro mensaje.

`max sales bot` no tiene `--operation-id`: antes de repetir el envío, comprueba en el chat si el mensaje se envió.

### Ctrl-C

Código `130`: se detiene y cierra conexión. Durante un envío pudo salir el mensaje; comprueba `max personal messages list <чат> --limit 3` antes de repetir.

Rechazar confirmación termina igual, sin cambios.

## Copia y búsqueda local

### «the message store was written by a newer version …»

Código `3`: `tg` o un `max` más reciente actualizó el almacén común. Ejecuta `max upgrade`; no se pierden datos.

### «two different copies of the store: … — nothing was moved or changed»

Código `3`, en la primera ejecución tras una actualización. La copia común se traslada una vez a la carpeta WireCat, pero tanto en la carpeta antigua como en la carpeta WireCat hay un `wirecat.db` con contenido distinto; normalmente porque un `max`, `tg` o `wcat` antiguo creó una copia nueva en el lugar antiguo después del traslado. No se ha cambiado nada. Conserva la copia que necesitas, quita la otra y vuelve a ejecutar el comando. Actualiza juntas todas las CLI que comparten la copia.

### «nothing recorded for profile … yet — run the command once without --offline»

Código `6`. `--offline` utiliza solo el archivo local y este perfil todavía no ha guardado nada en ella. Ejecuta primero un comando con conexión, por ejemplo `max personal chats list`.

### `search messages` no encuentra nada

La búsqueda en todos los chats lee el archivo local; sin `--discover`, la búsqueda de palabras en un chat concreto también consulta el servidor MAX. Una respuesta vacía no prueba que no haya mensaje. Consulte `coverage.next` en la respuesta de `--json`: ejecute el comando sugerido solo después de que el propietario esté de acuerdo, luego busque nuevamente. `max personal messages sync <чат>` descarga un chat; `max personal messages sync --all --background`, todos a la vez, y lo inicia el propio propietario ([historial de descargas](./archive.md#скачать-историю), [preparar archivo para buscar](./search.md#сначала-подготовьте-архив)).

### Lista de chat vacía

Comprueba si solo estás consultando la copia:

```sh
max personal chats list --trace     # видны ли запросы к MAX
max personal contacts sync         # заново получить полный список контактов
```

Si primero hubo chats y después ninguno, es un defecto: informa de él. El siguiente acceso puede recibir solo contactos modificados; el resto se obtiene de el archivo local compartida.

## Servidor en segundo plano

### «max serve is already running for profile …»

Código `2`: solo un `serve` por perfil. `max personal server status` muestra proceso/fecha; `max personal server stop` detiene el iniciado por `server start` o servicio.

### El servidor no se inicia en segundo plano.

El motivo lo mostrará `max personal server logs`. El motivo habitual del servicio es el llavero: el servicio comienza antes de que se abra el llavero, o sin `XDG_RUNTIME_DIR`. Mientras el llavero está bloqueado, `serve` sale con el código `12`, y systemd lo vuelve a iniciar a los 30 segundos. Si transfirió Node o `max`, ejecute `max personal server install` nuevamente: el servicio ejecuta las rutas con las que se instaló ([servidor en segundo plano](./archive.md#новые-сообщения-сразу-max-serve-и-max-watch)).

## Comprueba que todo funciona

```sh
max personal doctor
max personal account show
max personal chats list --limit 5
```

`doctor` responde sin errores en la línea de inicio de sesión, `account show` nombra tu cuenta y `chats list` muestra los últimos chats. Ninguno de estos comandos envía nada ni marca nada como leído.

## Informar de un problema

```sh
max personal doctor reports show          # что попадёт в отчёт и чего в нём не будет
max personal doctor reports create   # записать отчёт в файл и назвать, куда его приложить
```

`create` escribe el archivo `max-report-<время>.json` en el directorio actual (derechos `0600`). Contiene la versión, entorno y sistema, lo mismo que muestra `max personal doctor`, la última ejecución que terminó en error y las últimas 20 acciones de registro. No contiene mensajes de texto, nombres de chat, nombres, números de teléfono ni tokens. Los números de chat y mensaje se reemplazan con etiquetas: dentro de un informe, la etiqueta de un chat es la misma, pero en el siguiente informe es diferente. Cada ejecución, también la fallida, se guarda sola, incluso sin `--record` ([registro de ejecuciones](./diagnostics.md#каждый-запуск-сохраняется-сам)). Sobre otra ejecución: `--run <id>`, los números mostrados por `max personal runs list`.

Después, el comando imprime un enlace para abrir una incidencia en [github.com/WireCatLabs/max-cli/issues](https://github.com/WireCatLabs/max-cli/issues), con el título y un borrador del texto ya rellenados. Necesitas una cuenta de GitHub. Arrastral archivo del informe al campo de texto, describe qué hiciste y qué ocurrió y pulsa «Submit new issue».

Las incidencias de GitHub y los archivos adjuntos son públicos.

⚠ No adjuntes `~/.cache/max-cli/` ni `~/.local/share/WireCat/`: contienen mensajes.

## Resultados parciales y acciones de recuperación

Cada elemento fallido de un resultado parcial contiene `error` con código, mensaje y `retryable`: si se puede repetir ese elemento.
`retryable` nunca autoriza repetir una escritura automáticamente: ante `outcome_unknown`, comprueba primero si se realizó.
Los límites de API no aumentan con ajustes locales; reduce o divide los datos de entrada.

Un HTTP 429 al descargar un adjunto detiene los archivos nuevos del lote. HTTP 413 es un límite del proveedor y no cambia al aumentar un límite local.

El fallo de un archivo independiente o una página de historial devuelve un resultado parcial con código de salida `0`,
`complete: false` y `batch` o `issue`. Los archivos y las páginas anteriores permanecen guardados.
Si la pausa del proveedor impide terminar, `messages sync` de un solo chat incluye `issue.retry_after_ms` y un límite `resume`;
la consulta de todos los chats incluye sus respectivos `issue`, y las descargas usan checkpoints. No repitas las solicitudes antes de que termine la pausa.
Un trabajo parcial en segundo plano tiene estado `partial` y se reintenta con `max personal store jobs retry`. Comprueba la integridad del resultado además del código de salida.

## Códigos de retorno

|Código|Nombre|¿Qué suele significar?|Dónde|
|---|---|---|---|
| `1` | `internal_error` |un fallo en el propio `max`|[informe](#как-сообщить-о-проблеме)|
| `2` | `validation_error` |un valor o combinación de opciones que `max` no acepta; una errata en un comando o una opción; el nombre se adapta a varios chats|[errata](#опечатка-в-команде-читается-как-имя-профиля), [valores](#--limit-takes-a-whole-number-from-1-upwards-not-abc), [varios chats](#matches-n-chats)|
| `3` | `configuration_error` |error en `config.json`, o una versión más reciente registró el archivo local|[configuración](#is-an-unknown-setting), [archivo local](#the-message-store-was-written-by-a-newer-version-)|
| `4` | `authentication_error` |no hay inicio de sesión, la sesión finalizó o el llavero no está disponible|[sin sesión](#no-session-for-profile-personal), [token ilegible](#no-token-found-for-profile-personal-although-it-has-logged-in-on-this-machine)|
| `5` | `permission_error` |Acción prohibida del perfil `permissions`|[no permitido](#profile--does-not-let--write-или-profile--denies-)|
| `6` | `not_found` |no existe tal chat, mensaje o persona; el archivo local todavía está vacía|[sin chat](#no-chat-matches), [nada guardado](#nothing-recorded-for-profile--yet--run-the-command-once-without---offline)|
| `7` | `confirmation_required` |el chat no está en la lista de destinatarios, o la acción está esperando confirmación y no hay nadie para responder|[lista de destinatarios](#chat--is-not-on-the-recipient-list-of-profile-), [pregunta](#-asks-before-it-acts)|
| `8` | `rate_limited` |límite de perfil por hora, o MAX pide esperar|[límite de horas](#profile--has-sent-n-messages-in-the-hour-), [demasiadas entradas](#max-refused-this-profiles-last-login-for-too-many-attempts)|
| `9` | `timeout` |MAX no respondió a tiempo o `--timeout` detuvo el comando|[el comando se bloquea](#команда-висит)|
| `10` | `network_error` |MAX no está disponible desde aquí|[el comando se bloquea](#команда-висит)|
| `11` | `provider_error` |MAX rechazó la solicitud|[informe](#как-сообщить-о-проблеме)|
| `12` | `provider_unavailable` |fallo en el lado MAX|[informe](#как-сообщить-о-проблеме)|
| `13` | `invalid_response` |respuesta que `max` no pudo leer|[respuesta inesperada](#max-answered-with-something-we-did-not-expect)|
| `14` | `outcome_unknown` |la conexión se perdió después del envío, o la puerta de enlace `max sales bot` respondió con 502, 503 o 504 al cambio: el mensaje pudo haber sido enviado|[resultado desconocido](#outcome_unknown-после-отправки)|
| `130` | `cancelled` |presionó Ctrl-C o respondió “no” a una pregunta| [Ctrl-C](#ctrl-c) |
