---
title: "Historial de cambios"
---

Cambios destacados de `@wirecat/github-cli`. Una sección por versión, la más reciente primero.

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
