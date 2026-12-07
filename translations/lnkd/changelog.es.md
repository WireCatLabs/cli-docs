---
title: "Historial de cambios"
---

Cambios destacados de `@wirecat/linkedin-cli`. Una sección por versión, la más reciente primero.

## 0.1.0 — 05.12.2026

### Añadido

- La primera versión, en beta, a partir de `@wirecat/cli-template` 0.41.0. Tres nombres de comando: `lnkd`,
  `wcat-lnkd` y `wcat-linkedin`. La lectura y la sincronización de tus datos, las publicaciones de texto y las de vídeo
  se han probado en una cuenta real. Las publicaciones con enlace y con foto siguen la documentación de LinkedIn y
  todavía no se han probado.
- `lnkd <profile> session start|status|end` inicia sesión con un token de acceso de tu propia app de LinkedIn (Member
  Data Portability API (Member), scope `r_dma_portability_self_serve`). LinkedIn ofrece esta API solo bajo la Ley de
  Mercados Digitales de la UE, a miembros del Espacio Económico Europeo (EEE) y Suiza, y `session start` lo dice antes
  de los pasos de configuración. Comprueba el token con `memberAuthorizations` y guarda el id del miembro como la
  cuenta. `session end` y la página de seguridad dicen dónde terminar el token en LinkedIn: quita tu app en
  [Permitted Services](https://www.linkedin.com/psettings/permitted-services).
- `lnkd <profile> api member-authorizations|member-snapshot-data|member-change-logs`: las tres llamadas de solo lectura
  de LinkedIn, con `api list` y `api show`. `api member-snapshot-data --domain` acepta `login`, el nombre en minúsculas
  que usa la instantánea de LinkedIn para la tabla de inicios de sesión. El `LOGIN` documentado responde 400.
- `lnkd <profile> sync` copia toda la instantánea de LinkedIn de tus datos en el almacén común de WireCat como el
  proveedor `linkedin`: mensajes, contactos, invitaciones y perfil como registros, y cada otra tabla como un documento,
  que se puede buscar con `wcat search all`. Primero comprueba que el token es del miembro con el que inició sesión el
  perfil.
  - Una ejecución se detiene antes de su límite de tiempo o de `--max-pages`, conserva las páginas que leyó y responde
    `state: "partial"` con el mismo comando en `next`. La siguiente ejecución sigue desde ahí, y `--rescan` empieza de
    nuevo. Las páginas se convierten en registros cuando llega la última, así que la copia nunca tiene media
    instantánea. Mientras se ejecuta una ronda, sus páginas sin procesar esperan en la carpeta de estado del propio
    perfil, legibles solo por ti.
  - Lee la instantánea hasta que LinkedIn responde "No data found for this memberId", como dice la documentación de
    LinkedIn, y no solo hasta `paging.total`. Cuando los dos no coinciden, los registros se importan igualmente y la
    respuesta dice que la copia puede no estar completa (`snapshot.unsteady`). Una ronda reanudada lee otra vez su
    última página. Cuando LinkedIn rehízo su instantánea entretanto, la ronda empieza de nuevo en la misma ejecución y
    dice `restarted: true`.
  - Lee primero el registro de cambios de miembro (Member Changelog) de LinkedIn, como mucho una vez por hora, así que
    un mensaje nuevo llega a la copia en una hora más o menos. La copia del mismo mensaje en la instantánea lo sustituye
    después, así que un mensaje sigue siendo un registro. Un remitente que el registro de cambios nombra solo por id
    aparece como "LinkedIn member #1", "#2" hasta que una ronda de la instantánea lo nombra. Una ronda nueva de la
    instantánea empieza como mucho una vez al día, y `--rescan` empieza una ahora.
  - Borra de la copia lo que LinkedIn ya no incluye, cuando dos rondas completas seguidas de la instantánea no lo
    tienen. La respuesta muestra la limpieza por tabla y por qué una ronda no borró nada (`deletions.held`). `--allow-deletions
    <count>` deja que una tabla que el almacén retiene borre ese número de registros.
  - La respuesta tiene las mismas claves en todos los estados (`provider`, `complete`, `round_started_at`, `stopped`,
    `synced`, `receipt`), con el recibo completo de la importación. Dice `complete: false` con problemas cuando el
    almacén rechazó filas. La misma instantánea dos veces no cambia nada. Una tabla de LinkedIn muy grande se guarda
    recortada al tamaño del almacén.
- `lnkd <profile> chats list|show`, `messages list|show|context` y `search messages <query>` leen los mensajes de
  LinkedIn de la copia local, con las mismas palabras y filtros que las demás herramientas de mensajería de WireCat
  (`from:me`, `-from:me`, `chat:`, `date:>=7d`). Nunca llaman a LinkedIn.
- `lnkd <profile> status` muestra cuánto lleva la sincronización, en páginas, la última sincronización completa con
  sus filas por tabla, la última lectura del registro de cambios y los mensajes recientes que esperan a la
  instantánea, sin llamar a LinkedIn. Un perfil que nunca sincronizó dice "not started".
- `lnkd <profile> account remove` cierra la sesión del perfil y lo olvida. `--delete-data` también borra su archivo
  del id de miembro y sus registros en el almacén, como piden las condiciones de LinkedIn cuando un miembro lo
  solicita.
- `lnkd <profile> posts create` publica una publicación en LinkedIn con Share on LinkedIn: el texto de `--text` o
  `--text-file`, `--visibility connections|public` (obligatorio), y un `--link` con `--title`, una `--photo` con
  `--photo-alt`, o un `--video`. Pregunta antes de publicar, y `--dry-run` no envía nada. Una publicación con vídeo
  espera a que LinkedIn procese el vídeo, hasta dos minutos, y no publica nada si no está listo
  (`posts.video-processing`, `posts.video-failed`). Una publicación cuya respuesta se pierde queda en
  `outcome_unknown` y nunca se envía otra vez. Una foto o un vídeo va solo a `www.linkedin.com`: una dirección de
  subida en cualquier otro host se rechaza antes de que salga un byte o el token.
- `lnkd <profile> posts delete <post> --allow-delete` borra una publicación para siempre. `posts list` y `posts show`
  leen desde la copia local las publicaciones que hizo este perfil, con su texto completo. `posts search` las encuentra
  por las palabras de su título y su texto, y por su significado cuando `wcat sync` ya creó sus vectores. `--exact`
  busca las palabras tal como están escritas, y cada resultado dice cómo se encontró (`found_by`).
- Publicar es un segundo perfil con un token de una segunda app de LinkedIn (Share on LinkedIn y OpenID Connect).
  `session start` distingue los dos tokens y guarda como cuenta al autor del token de publicación. `sync` y `api` en
  un perfil de publicación se niegan con `session.posting-only`, y `posts create` en un perfil de portabilidad de
  datos con `session.not-posting`. Los comandos de publicación nunca son herramientas MCP, y la skill enseña a los
  agentes a escribir el texto y dar el comando al propietario. El README recoge las condiciones de la API de LinkedIn
  sobre publicar (secciones 2.2 y 3.1).
- Una clave de permiso `messages`: `config set permissions.messages deny` detiene `chats`, `messages`,
  `search messages`, `sync`, `api member-snapshot-data` y `api member-change-logs`.
- Las horas se muestran en la zona horaria de tu ordenador, con su desfase (`2026-01-15 00:30 +01:00`). `--json`
  conserva los campos en UTC y añade un `<field>_local` junto a cada uno, además de `meta.timezone`.
- `lnkd skill show` da a los agentes la skill: qué lee lnkd, dónde encaja `wcat search all`, la regla del perfil, el
  flujo típico y los límites. `lnkd --help` muestra lo que puedes hacer, con la línea para agentes primero.
- Motivos de error con los que un agente puede actuar, cada uno con el comando que hay que ejecutar con tu perfil:
  `session.expired`, `session.token-refused`, `session.no-member`, `snapshot.not-enabled`, `snapshot.empty`,
  `snapshot.incomplete`, `snapshot.no-data`, `snapshot.no-owner`, `snapshot.unreadable`, `snapshot.restarting`,
  `sync.other-member`, `sync.no-progress`, `changes.not-enabled`, `changes.unreadable`, `changes.stuck`,
  `changes.failed` y `linkedin.version-refused`.
