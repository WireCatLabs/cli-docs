---
title: "Historial de cambios"
---

Cambios destacados de `@wirecat/github-cli`. Una sección por versión, la más reciente primero.

## 0.2.6 — 07.12.2026

### Añadido

- **Escrituras en pull requests, cada una desactivada hasta que la activas.** `pulls comments create` añade un
  comentario a la conversación de un pull request, `pulls comments reply` responde en un hilo de revisión, y
  `pulls update` cierra o reabre un pull request y añade o quita etiquetas y responsables. Cada una está en `deny` hasta
  que pones su propia clave (`pulls.comments.create`, `pulls.comments.reply`, `pulls.update`). Con `ask` confirmas cada
  escritura, y `--dry-run` no envía nada. `gthb` rechaza antes de cualquier petición lo que GitHub no puede hacer (un
  pull request fusionado, una etiqueta que el repositorio no tiene, una respuesta a una respuesta) y lo dice cuando
  GitHub descarta una etiqueta o un responsable sin avisar. Ningún comando fusiona ni escribe código.

### Corregido

- **Los comandos propios de gthb arrancan más rápido.** Los 598 comandos del grupo `api` se construyen solo para una
  línea de comandos que nombra `api`, y para la ayuda, `commands`, el autocompletado y MCP. `doctor`, `status` y
  `repos branches` usan entre 0,15 y 0,19 s menos de CPU y unos 20 MB menos de memoria. Una llamada en directo a
  `api graphql` usa 0,11 s menos. Las claves de permiso `api.*` de un perfil se aplican como antes, y ya no dependen de
  que el grupo esté construido ([cli-core#3734](https://github.com/WireCatLabs/cli-core/issues/3734)).
- gthb funciona sobre cli-core 3.16.3. Sus cambios están en el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

## 0.2.5 — 06.12.2026

### Corregido

- La entrada del MCP Registry vuelve a tener una descripción por debajo de su límite de 100 caracteres, así que las
  versiones se publican ahí.

## 0.2.4 — 06.12.2026

### Añadido

- **Escrituras en incidencias de GitHub, desactivadas hasta que activas cada una.** `issues comments create`,
  `issues update` (título, texto, `--status Closed`, `"Closed as not planned"` u `Open`, `--add-label`,
  `--remove-label`, `--assignee`) e `issues create` ahora llegan a GitHub. Cada una está en `deny` hasta que pones su
  propia clave, como `gthb work config set permissions.issues.comments.create ask`. Un `issues: allow` más amplio no
  activa ninguna. Con `ask`, una terminal pregunta antes de cada escritura y las demás ejecuciones necesitan `--yes`.
  Por MCP, `ask` sigue adelante, así que deja en `deny` lo que un agente no debe hacer. `--dry-run` muestra el cambio y
  no envía nada. La respuesta de GitHub se guarda al momento, se informa de una etiqueta o un responsable que GitHub
  descarta para un inicio de sesión sin acceso de push, y el 403 de un token de solo lectura dice que necesita Issues:
  Read and write. Ni fusión ni escritura de código.

## 0.2.3 — 06.12.2026

### Añadido

- **Los pull requests, los commits y las releases se listan desde la copia.** `pulls list` acepta `state:` (`open`,
  `closed`, `merged`), `author:`, `repo:`, `created:`, `updated:` y `merged:`
  (`gthb work pulls list state:open author:octocat`, `pulls list 'merged>=7d'`). `commits list` acepta `repo:`,
  `author:`, `date:` y `path:` (`commits list repo:app 'date>=2026-11-01'`). `releases list` acepta `repo:` y `date:`.
  Responden sin conexión, lo más reciente primero, por páginas con `--limit` y `--page`. El `ref` de un pull request o
  de una release se abre con `pulls show`. Hasta ahora estas preguntas iban al grupo `api` en directo, de 2 a 3 s y
  hasta 250 KB cada una (gthb#17). `owner/name` y las rutas van entre comillas: `'repo:"octo-org/app"'`.

### Corregido

- **El 422 de GitHub dice por qué.** Una llamada a `api` rechazada solo nombraba el estado. Ahora nombra el campo que
  GitHub rechazó y su palabra clave (`q invalid`), y una búsqueda de incidencias sin `is:issue` o `is:pr`, que GitHub
  rechaza para un inicio de sesión de una app o de un token fine-grained, dice que añadas uno y busques dos veces para
  tener los dos. El propio mensaje de GitHub no se repite, porque puede citar lo que se envió
  ([#21](https://github.com/WireCatLabs/github-cli/issues/21),
  [#39](https://github.com/WireCatLabs/github-cli/issues/39)).
- **`api … --all` lee desde la primera página sin `--page 1`.** GitHub numera sus páginas desde 1, y gthb ahora se lo
  dice al grupo `api` común ([#39](https://github.com/WireCatLabs/github-cli/issues/39)).
- **`requests_per_minute` marca el ritmo de gthb.** El ajuste (`gthb work config set requests_per_minute 120`, o
  `GTHB_REQUESTS_PER_MINUTE`) se aceptaba y se ignoraba: gthb siempre enviaba como mucho 60 peticiones por minuto. Con
  `0` envía sin ritmo. La línea de progreso del sync y el tiempo restante usan el mismo ritmo
  ([#35](https://github.com/WireCatLabs/github-cli/issues/35)).
- **`sync --json` da la parte de código en snake_case** (`backfill_done`, `given_up`), como el resto de la respuesta
  ([#34](https://github.com/WireCatLabs/github-cli/issues/34)).
- **`issues context` y `repos show` dicen cuándo se leyó la copia** (`meta.as_of`, `meta.stale`. En `repos show`,
  cuándo se leyeron por última vez los detalles de ese repositorio), como hace `issues show`, y `runs show` encuentra
  su `run_id`. Lo mismo vale para `repos list` y `repos remove`
  ([#34](https://github.com/WireCatLabs/github-cli/issues/34)).
- **La skill dice cuándo un agente puede elegir repositorios:** solo los que nombró el propietario. `repos add` también
  funciona por MCP ([#35](https://github.com/WireCatLabs/github-cli/issues/35)).
- **`issues list` acepta las palabras de GitHub.** `'repo:"octo-org/app"'` filtra a un repositorio y `milestone:v2.4`
  a un hito (`team:` y `sprint:` siguen funcionando), `is:open` e `is:closed` leen el estado, y `created`, `updated` y
  `closed` aceptan un día, un intervalo o `'updated>=7d'`. `--state`, `--label`, `--assignee`, `--since` y `--search`
  se rechazan con el término de consulta que hace lo mismo
  ([#20](https://github.com/WireCatLabs/github-cli/issues/20)).
- **Una incidencia se encuentra por lo que escribes para ella.** `issues show` e `issues context` aceptan `12`,
  `'#12'`, `app#12` o la dirección web de la incidencia además de `octo-org/app#12`, y rechazan un número que comparten
  dos repositorios con cada nombre completo. En `issues show`, la clave de un pull request nombra `pulls show`, y un
  repositorio que la copia no guarda se rechaza con los que sí guarda
  ([#22](https://github.com/WireCatLabs/github-cli/issues/22)).
- **Con `embedding_provider` en `openai`, cada `sync` envía a OpenAI el texto nuevo y cambiado**, ya que ahora cada
  sync crea vectores de lo que guardó. Antes solo lo hacía `sync --embed`.
- **Una página siguiente lee las mismas palabras**, `--brief` deja fuera los cuerpos en `issues list` e
  `issues search`, y `--compact` muestra las incidencias por clave y nombre de estado
  ([#23](https://github.com/WireCatLabs/github-cli/issues/23)).
- **Las filas de incidencias nombran al creador y las etiquetas** (`creator_name`, `labels_names`) junto a sus ids
  ([#24](https://github.com/WireCatLabs/github-cli/issues/24)).
- **gthb arranca más rápido.** Una lectura de `api` ya no carga los esquemas generados de GitHub salvo que se compruebe
  con uno una opción o un cuerpo, `node:http` se carga solo donde hace falta, y las fechas de los ejemplos de consulta
  se comprueban con un solo formateador por zona horaria.
- **El paquete pesa menos de la mitad.** Incluía todo `dist`, aunque el bin de `gthb` solo ejecuta `dist/bin` y
  `dist/bundle`: los archivos sin empaquetar y la descripción generada de la API junto al paquete eran 11 MB que ningún
  comando carga. Descomprimido pasa de 20,3 MB a 9,0 MB, y la descarga de 1,5 MB a 0,7 MB
  ([#36](https://github.com/WireCatLabs/github-cli/issues/36)). `dist/program.js` se sigue incluyendo: `upgrade`
  encuentra el paquete instalado a partir de su ruta.

## 0.2.2 — 06.12.2026

### Añadido

- **WireCat Desktop inicia sesión en gthb de las dos formas, con el propietario.** El manifiesto de Desktop nombra el
  inicio de sesión con WireCat App como un inicio de sesión con código de dispositivo que acepta `--owner` cuando lo
  das, y vuelve a mostrar el inicio de sesión con token fine-grained (`session start token`), con el propietario que
  Desktop pide junto al token. Necesita un WireCat Desktop posterior a 0.12.13.
- **Cuatro resúmenes responden en directo a preguntas habituales sobre repositorios, con una o dos peticiones cada
  uno** ([#32](https://github.com/WireCatLabs/github-cli/issues/32)). Antes, cada uno usaba una llamada REST por rama,
  push o pull request: de 10 a 62 llamadas donde `gh` usaba de 1 a 6.
  - `repos branches <owner/name>`: cada rama con su último commit, cuánto va por delante y por detrás de la rama por
    defecto, y si su trabajo llegó a ella, también con un squash merge. `--unmerged` y `--before-time 90d` dejan las
    ramas abandonadas.
  - `repos force-pushes <owner/name>`: cada force push desde `--since` y los commits que descartó.
  - `repos stats <owner/name>`: la antigüedad de los pull requests abiertos, el tiempo hasta la primera revisión y
    hasta la fusión, las revisiones por persona, el tiempo de cierre de las incidencias, la tasa de fallos de los checks
    en la rama por defecto y los intervalos entre releases, como medianas y percentiles 90.
  - `people activity <login>`: los pull requests que una persona abrió, fusionó y revisó, las incidencias que abrió y
    sus commits en los repositorios del propietario del perfil, con lo que el inicio de sesión no puede ver.
- **`api graphql '<query>'` envía una consulta GraphQL de solo lectura.** Rechaza una mutación o una suscripción,
  cualquier campo que sirva código, un diff o una credencial, y una consulta de más de 10.000 nodos, antes de enviar
  nada. Su clave de permiso es `api.graphql`.
- **Un sync largo dice qué lee y cuánto falta.** Un primer sync grande de un repositorio dice una vez al principio por
  qué tarda minutos (gthb envía como mucho 60 peticiones por minuto), y la línea de cada 10 segundos ahora dice
  `code octo-org/app: pull requests 150/260, commits 40/150, 85 reads queued, about 3 min left` en lugar de
  `sync: 29 saved so far, still reading`. Antes, la línea también podía decir `27 of 1 saved`.
- **`status` muestra la parte de código del sync, mientras se ejecuta y después.** En `code`, cada repositorio tiene
  sus pull requests guardados frente al total de GitHub, sus commits y las lecturas que siguen en cola, con una `line`
  y un `state`.

## 0.2.1 — 06.12.2026

### Añadido

- `pulls search <words>` encuentra por sus palabras, sin conexión, los pull requests sincronizados, sus revisiones,
  su conversación y sus comentarios de línea, y las releases, y `pulls show <owner/name#n | ref>` abre uno con sus
  revisiones y comentarios (sin diff). Antes, ninguna búsqueda local encontraba un pull request, y en un repositorio
  sin incidencias la copia no respondía nada. Con un `wcat` construido sobre cli-core 3.15.0 o posterior,
  `wcat search all` también los encuentra ([#17](https://github.com/WireCatLabs/github-cli/issues/17)).

## 0.2.0 — 06.12.2026

### Añadido

- **`session start` inicia sesión a través de WireCat App con un código en la página de GitHub**, como hace
  `gh auth login` ([#38](https://github.com/WireCatLabs/github-cli/issues/38)). Instala la app en tu cuenta u
  organización en <https://github.com/apps/wirecat-app/installations/new> y elige sus repositorios, ejecuta
  `session start` e introduce el código que muestra en <https://github.com/login/device>. No hay que crear ningún token
  a mano, y `--owner` solo hace falta cuando la app está instalada en varios propietarios. El inicio de sesión dura 8
  horas y se renueva solo hasta 6 meses.
- **`session status --check` dice cómo inició sesión el perfil** (`method`: `app` o `token`), qué propietario lee,
  cuántos repositorios lee ahí la app y cuándo termina el inicio de sesión (`refresh_expires_at`).
- **Un rechazo claro cuando la app no puede leer algo.** `github.app-not-installed` lleva el enlace de instalación,
  `github.owner-choice` muestra los propietarios entre los que elegir, y `repos add` responde
  `github.repo-not-granted` con la página que da el repositorio a la app.
- **WireCat Desktop inicia sesión en gthb a través de la app.** Muestra el código y abre la página de GitHub. No hace
  falta ningún campo `--owner` cuando la app está en un solo propietario.
- `doctor` informa de la GitHub App que usa un inicio de sesión (`oauth_client`). `GTHB_GITHUB_CLIENT_ID` o
  `--client-id` eligen tu propia GitHub App en lugar de WireCat App.
- Antes del primer sync de código de un repositorio, `sync` cuenta sus pull requests. Cuando leerlos todos no cabría
  en una ejecución, una terminal pregunta si leerlos todos o los actualizados en los últimos 90 días. A un script, a
  `--json` y a un agente nunca se les pregunta: los leen todos, y la respuesta dice cuántos y cuánto tiempo en
  `documents.code.estimates` y en una línea en stderr. `repos add <repo> --pull-requests all` o `recent` responde antes
  de la pregunta. Más tarde, `all` lee los más antiguos de un repositorio que leyó los recientes
  ([#18](https://github.com/WireCatLabs/github-cli/issues/18)).

### Cambios que pueden romper scripts

- **Un token fine-grained ahora inicia sesión con `session start token --owner <name>`.** `session start --owner <name>`
  con un token en stdin inicia en su lugar el inicio de sesión de la app. Los scripts que pasan un token por stdin
  añaden la palabra `token`. `GTHB_TOKEN` con `GTHB_TOKEN_OWNER` funciona como antes, y también un perfil que ya inició
  sesión con un token.
- **`session end` responde `ended: true` o `false`, y los sitios de los que borró en `removed`.** Antes respondía la
  lista de sitios en `ended`. Además olvida los dos tipos de inicio de sesión y nombra la página que revoca la app.
- **`session list` y `session status` añaden `method`.** Iniciar sesión en un perfil de una forma olvida en este
  ordenador el inicio de sesión de la otra forma.
- **La guía del token pide cinco permisos de solo lectura**: Metadata, Contents, Issues, Pull requests y Actions, los
  mismos que lee WireCat App. Un token creado con cuatro sigue funcionando para `sync`. Actions es para el grupo `api`.

### Corregido

- Un `sync` cuya parte de código se detuvo en su presupuesto de peticiones ahora dice cuántas lecturas quedan en qué
  repositorio y ofrece el mismo `sync` otra vez, con su `--max-pages` y su `--timeout`, en `next` y en la línea en
  stderr. Antes, solo `complete: false` decía que quedaba algo
  ([#18](https://github.com/WireCatLabs/github-cli/issues/18)).
- Un `sync` sin nada nuevo casi no gasta límite de peticiones. El registro del repositorio se lee una vez por
  ejecución en lugar de cuatro, y las listas de etiquetas, hitos, responsables, ramas, tags y releases, un feed de
  incidencias o comentarios sin nada nuevo y el pull request más reciente se piden con su último ETag, al que GitHub
  responde con un 304 gratuito. La página GraphQL de pull requests se lee solo cuando uno cambió. En el doble de
  pruebas, un sync de dos repositorios sin nada nuevo pasó de 25 peticiones contadas a 1
  ([#33](https://github.com/WireCatLabs/github-cli/issues/33)).

## 0.1.2 — 05.12.2026

### Corregido

- `sync` lee los pull requests de 25 en 25 por petición a través de la API GraphQL de GitHub, con sus archivos,
  commits, revisiones y comentarios en la misma petición. Antes, cada pull request costaba cinco peticiones REST y
  cada commit una más, y el primer sync de un repositorio con 100 pull requests tardaba horas
  ([#18](https://github.com/WireCatLabs/github-cli/issues/18)). Una parte más larga que una página GraphQL, y una
  página que GitHub no responde a tiempo, siguen llegando por REST.
- La lista de archivos de un commit se lee solo para los commits que ningún pull request sincronizado contiene ni
  fusionó como tal. Los archivos de un pull request ya cubren sus commits, y GitHub cobra una petición por commit.
- Un `sync` de texto que dura más de 10 segundos dice cada 10 segundos cuánto ha guardado.

## 0.1.1 — 05.12.2026

### Corregido

- Un repositorio sin README ya no deja cada `sync` en `complete: false`. No tener README es el estado normal de un
  repositorio, y `repos show` lo sigue nombrando en `missing`.
- Cuando la política de tokens de una organización rechaza el token porque es válido demasiado tiempo, gthb ahora lo
  dice y enlaza la página del token en GitHub. Antes solo imprimía que GitHub había denegado la petición.
- `session start` y `doctor --online` ahora leen una página de los repositorios del propietario, así que un token que
  el propietario rechaza falla al iniciar sesión con el motivo, no en la primera sincronización.
- Un límite de peticiones ahora dice cuándo volver a intentarlo (`retry_after_ms`), para el límite por hora de GitHub
  y para un límite secundario más largo de lo que gthb espera.
- `sync --allow-deletions` ahora llega también a los pull requests, las ramas y las releases, no solo a las
  incidencias. Una sincronización fallida del README ya no las salta.
- `repos list` con un perfil que no existe responde `profile.unknown` con los perfiles de este ordenador, como los
  demás comandos, en lugar de una lista vacía. Una lista vacía dice cómo añadir un repositorio.
- Un token clásico se rechaza con la página que crea uno fine-grained y los cuatro permisos de solo lectura que hay
  que darle. `session end --help` enlaza la página donde se borra el token.
- La habilidad del agente lleva las búsquedas difusas o en lenguaje natural sobre incidencias a la búsqueda por
  significado de GitHub (`--search-type semantic`), dice que los pull requests vuelven a la búsqueda por palabras,
  nombra la lista de actividad de force-push para commits perdidos, dice que la búsqueda local solo lee lo que copió
  `sync` y muestra cómo buscar una palabra que empieza por guiones.

### Seguridad

- 0.1.0 salió con `@wirecat/cli-core` 3.13.0 y `@wirecat/cli-base` 3.2.8, no con 3.12.0 y 3.2.5 como dicen sus notas.
  cli-base 3.2.8 corrige el aviso de cross-spawn
  [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f).

## 0.1.0 — 01.12.2026

### Añadido

- La primera versión, a partir de `@wirecat/cli-template` 0.41.0. Tres nombres de comando: `gthb`, `wcat-gthb` y
  `wcat-github`.
- `session start --owner <name>` acepta un token fine-grained de GitHub de solo lectura y lo comprueba con
  `GET /user`, y antes muestra cómo crearlo. La cuenta es el host, el id de usuario y el propietario (el usuario u
  organización cuyos repositorios lee el token). `GTHB_TOKEN` toma `GTHB_TOKEN_OWNER` a su lado. Un perfil que nunca
  inició sesión responde `not_found` con el motivo `profile.unknown`.
- `repos add|list|show|remove` elige los repositorios que copia un perfil. Un perfil lee un solo propietario.
  `repos show` responde desde este ordenador: la descripción, los temas, la rama predeterminada y la ruta, la ref y el
  sha del README. `repos remove` saca un repositorio de la selección: sus incidencias se quedan en la copia, salen de
  las listas y de la búsqueda, y vuelven cuando `repos add` lo elige otra vez.
- `sync`, `issues list|show|search`, `milestones list` y las listas de usuarios, estados y etiquetas, de los comandos
  de gestor de incidencias de cli-core: incidencias, comentarios, etiquetas, hitos y responsables de los repositorios
  elegidos, con cuatro estados por repositorio (abierta, cerrada como completada, como no planificada, como
  duplicada). Cada repositorio tiene su propio cursor y su pasada de borrados, así que un repositorio que GitHub
  rechaza no marca nada como borrado y aparece en `scopes.refused`. Un repositorio renombrado o movido es un hueco
  marcado como movido, que se arregla con `repos add` y el nombre nuevo. Los demás se siguen sincronizando.
- El README de cada repositorio elegido es un documento: `sync` lo copia junto a las incidencias y pregunta a GitHub con
  el último ETag, así que un README sin cambios no gasta límite de peticiones. Lo leen `documents`, `search`,
  `catalog`, las notas, las etiquetas, los recuerdos y los hechos. `status` muestra el estado de la sincronización del
  README.
- Después de las incidencias y los README, `sync` copia el código de los repositorios elegidos en el dominio de código
  del almacén: pull requests con sus archivos, commits, revisiones, comentarios de línea y de conversación, ramas y
  tags, commits recorridos desde cada punta (nombres de archivo y número de líneas, nunca contenido ni diffs) y
  releases. La primera sincronización recorre los commits de los últimos 30 días, y las siguientes lo amplían en pasos
  de 30 días hasta 90 días. Los pull requests se leen completos desde la primera sincronización. El informe está en
  `documents.code`.
- `issues context` reúne una incidencia desde la copia: la ficha con los nombres de campo de `issues show`, los
  comentarios más recientes, el hito, las etiquetas y el responsable, y lo que esta versión no copia. Encuentra una
  incidencia por id, clave o referencia `tracker:`, también una referencia que imprimió otro perfil.
- El grupo `api` a partir de la descripción REST de GitHub: solo operaciones de lectura, sin las que devuelven
  contenido de archivos, archivos comprimidos, gists, registros, webhooks, variables de Actions, búsqueda de código, el
  README y la LICENSE, anotaciones de check runs, errores de CODEOWNERS, recursos de Copilot Space o los registros
  privados de una organización. Las operaciones cuyo parámetro de ruta se llama `version` lo aceptan como
  `--version-name`.
- **Los comandos de `api` vienen en los grupos propios de GitHub**, con los nombres de los ids de operación de GitHub:
  `gthb <profile> api issues
  list-for-repo`, `api pulls get`, `api repos list-releases`. `api list` imprime cada uno como las palabras que hay
  que escribir.
- **Se espera al límite secundario de peticiones de GitHub**, hasta dos minutos: una respuesta 403 o 429 con
  `retry-after` se envía otra vez después de la espera, en `sync` y en el grupo `api`.
- **Los errores nombran su causa**: un repositorio movido o renombrado responde con el motivo `repo.moved`, un
  repositorio que GitHub bloquea (410, 451) con `repo.unavailable`, un límite de peticiones agotado con
  `provider.rate-limited`, y un archivo de lista de repositorios que no se puede leer con `config.unreadable`.
- **WireCat Desktop inicia el servidor MCP de gthb en el puerto 8750.**
- **La pantalla de inicio de sesión dice qué guarda `sync` de los commits**: los nombres y las direcciones de correo de
  autores y committers, y las rutas de los archivos que cambió cada commit.
- `issues comments list` muestra los comentarios de una incidencia desde la copia local, primero el cambio más
  reciente.

### Corregido

- **Las horas se muestran en tu zona horaria.** Con cli-core 3.9.0, la salida de texto imprime las horas en la zona del
  ordenador con su desfase (`2026-06-10 14:33 +02:00`) y los días como `2026-06-10`. `--json` conserva los campos en
  UTC y añade un `<field>_local` junto a cada uno, además de `meta.timezone`.
- **Ayuda y referencias de la skill más cortas.** cli-core 3.9.0 da una primera pantalla de `--help` más corta.
  cli-base 3.2.1 divide las referencias grandes de la skill para `api` en partes numeradas (`api-repos-1.md` y
  siguientes), así que un agente carga un archivo más pequeño.
- **La descripción de la skill envía cada lectura y búsqueda a `wcat search all`**, aunque la pregunta nombre GitHub.
  La búsqueda y las lecturas propias de `gthb` son la alternativa cuando wcat no está instalado. En una prueba, un
  agente eligió una skill por su descripción y nunca probó wcat.
- **Una skill para agentes más corta.** `skill show` imprime lo básico, el flujo típico y los errores comunes. Dice que
  se busque primero con `wcat search all` y que se use la búsqueda propia de `gthb` cuando wcat no está instalado. Ya
  no dice que los campos de `issues list` aceptan solo ids: aceptan también un nombre, como dice `issues list --help`.
- **`gthb --help` muestra lo que puedes hacer** con gthb, en siete líneas.
- **gthb lee y escribe el almacén que ahora usan las demás herramientas de WireCat.** cli-core 3.12.0 lleva el
  almacén a la versión 89 (notificaciones), y una CLI con un cli-core anterior no puede leer un almacén que uno más
  nuevo ya migró. Un sync iniciado desde WireCat Desktop imprime líneas de progreso que Desktop muestra. Hecho sobre
  @wirecat/cli-core 3.12.0 y @wirecat/cli-base 3.2.5 (antes 3.9.0 y 3.2.1).

### Seguridad

- gthb acepta solo un fine-grained personal access token (`github_pat_`): `session start` y cada petición rechazan un
  token clásico o de OAuth, también en `GTHB_TOKEN`, antes de enviar nada. Esos tokens pueden escribir en todos los
  repositorios a los que el usuario tiene acceso.
- El grupo `api` quita de cada respuesta los diffs, el texto y el resumen del informe de un check run, los secretos,
  los enlaces de descarga, el `temp_clone_token` de un repositorio (una credencial de Git) y cualquier `payload`.
- La descripción, la skill y la documentación dicen qué guarda `sync` de las personas: los autores de incidencias,
  comentarios, pull requests y revisiones, y los nombres y direcciones de correo de los commits.
