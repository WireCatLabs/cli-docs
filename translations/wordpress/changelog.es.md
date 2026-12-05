---
title: "Historial de cambios"
---

Cambios destacados en `@wirecat/wordpress-cli`. Una sección por versión, la más nueva primero.

## 0.8.2 — 03.12.2026

### Corregido

- **Basado en @wirecat/cli-core 3.12.0 y @wirecat/cli-base 3.2.5** (antes 3.9.0 y 3.2.4). Una sincronización que
  lanza WireCat Desktop muestra allí su progreso, y este CLI lee el almacén después de que las herramientas más nuevas
  de WireCat lo hayan pasado a la versión 89, así que sigue funcionando junto a ellas.

## 0.8.1 — 03.12.2026

### Corregido

- **Las horas se muestran en la zona del ordenador con su desfase**, como `2026-01-15 00:30 +01:00`. `--json`
  conserva los campos en UTC y añade un `<field>_local` al lado de cada uno, más `meta.timezone`.
- **Basado en @wirecat/cli-core 3.9.0 y @wirecat/cli-base 3.2.1** (antes 3.6.3 y 3.1.4).
- **`wordpress --help` nombra `wcat search all`** para buscar en todos tus datos de WireCat, y `wcat --help` para las
  demás herramientas, en lugar de la lista de todas las herramientas de WireCat.
- **Los grupos grandes de la skill de la API enumeran sus comandos** bajo un encabezado `## Contents` al principio de
  cada grupo.
- **La descripción de la skill manda toda lectura y búsqueda a `wcat search all`**, incluso cuando la pregunta nombra
  WordPress; la búsqueda y las lecturas propias de `wordpress` son la alternativa cuando wcat no está instalado. En una
  prueba, un agente eligió una skill por su descripción y nunca probó wcat.
- **Una skill para agentes más corta.** `skill show` imprime lo esencial, el flujo habitual y los errores comunes en
  3,5 KB (antes 5,7 KB); escribir y publicar están en `wordpress skill show writing`. Dice que se busque primero con
  `wcat search all` y que se use la búsqueda propia de `wordpress` cuando wcat no está instalado.
- **`wordpress --help` enumera lo que puedes hacer** con wordpress, en siete líneas.

## 0.8.0 — 30.11.2026

### Añadido

- **`wordpress store migrate`, `wordpress store info` y `wordpress store recover`.** Una búsqueda que encuentra el
  almacén local por detrás de esta versión pide ejecutar `wordpress store migrate`, y este CLI no tenía ese comando. Un
  almacén dañado ahora nombra `wordpress store recover`.

### Corregido

- **Basado en @wirecat/cli-core 3.6.3 y @wirecat/cli-base 3.1.4** (antes 3.2.0 y 2.1.1).
- **Una búsqueda nunca escribe en el almacén local**, así que también se busca en un almacén en el que este CLI no puede
  escribir. Un comando que escribe indexa lo que guardó al cerrar el almacén.
- **`session end` después de `session start --credential-storage file` borra `credentials.json`** cuando tenía el
  último inicio de sesión. Antes se quedaba como `{}`. Un archivo que aún tiene el inicio de sesión de otro perfil se
  conserva.
- **Las comprobaciones de publicación siguen pasando después del 2026-12-11.** La auditoría de cli-base 2.x señalaba
  diferencias compartidas con fecha límite del 2026-11-27, que cli-base 3.1.4 ya ha revisado.
- **Una apertura de solo lectura ya no construye índices**, así que la primera búsqueda tras una actualización lee el
  almacén tal como está.

## 0.7.0 — 29.11.2026

### Cambios — pueden romper scripts

- **cli-core 3.2.0.** `wordpress_tools_search` da como mucho 5 coincidencias, con los argumentos completos de las 2
  primeras y sin el esquema `output` (lo da `schema: true` con un nombre exacto). Una coincidencia muestra
  `availability` solo cuando el comando se rechaza o pregunta antes. Una lista sin palabras reúne los comandos de
  mantenimiento (configuración, inicio de sesión, el almacén, doctor y similares) en un solo grupo `service`.

## 0.6.0 — 28.11.2026

### Añadido

- **WireCat Desktop lee el puerto MCP del propio wordpress.** El manifiesto (`wordpress --wcat-describe`) ahora nombra
  el puerto MCP fijo 8756. Desktop lo lee de la herramienta y guarda su propia lista solo como respaldo. Basado en
  cli-base 1.2.0.

### Corregido

- El paquete de wordpress es más pequeño: ya no lleva su propia copia de cli-core. Basado en @wirecat/cli-core 3.0.0 y
  @wirecat/cli-base 2.1.1. Necesario para la versión 79 del almacén de WireCat (memo pasó a ser wcat).

## 0.5.0 — 27.11.2026

### Cambios — pueden romper scripts

- **cli-core 2.0.0 (versión 78 del almacén).** Todos los CLI de WireCat pasan a cli-core 2.0 el mismo día, porque
  comparten un almacén. En cuanto una versión con 2.0 abre el almacén, una versión 1.x de cualquier CLI de WireCat lo
  rechaza, así que actualízalos todos a la vez. En la salida JSON un agente es ahora `"agent"` (`agent:<id>`) donde
  era `"bot"`, y un bot remitente es `bot:<id>` donde era `sender-bot:<id>`. Antes de la actualización se hace una
  copia del almacén.

### Corregido

- **`session status` y `session list` son ahora comandos propios de cli-core**, así que la instantánea de MCP
  `contracts/mcp-catalogue.json` ya no los lista como propios de este CLI. La primera pantalla de ayuda apunta a
  `wordpress session list`.

## 0.4.0 — 26.11.2026

### Cambios — pueden romper scripts

- **`sync --rescan` ya no deja que una sincronización marque como borrada la mayor parte de la copia.** Solo vuelve a
  listarlo todo; una sincronización que marcaría como borradas la mayoría de las entradas sigue retenida. La única
  forma de pasar es la nueva opción solo para el propietario `sync --allow-deletions
  <count>`, con el número que da el mensaje de retención. A un cliente MCP no se le ofrece la opción. Mira
  [úsalo](./usage.md#sync).
- **Basado en cli-core 1.0.0 y cli-base 1.0.0.** Los archivos de API generados leen sus tipos de
  `@wirecat/cli-base/codegen/runtime`, y `scripts/spec-model.ts` usa `ModelOverride`. La versión 73 del almacén llega
  con cli-core 1.0: cuando una herramienta 1.0 abre el almacén, una herramienta 0.x lo rechaza, así que actualiza todos
  los CLI de WireCat a la vez.

## 0.3.0 — 21.11.2026

### Añadido

- **WireCat Desktop inicia sesión en WordPress en su propia ventana, también para una herramienta añadida desde su
  descripción.** `--wcat-describe` ahora lista el inicio de sesión con contraseña de aplicación con sus opciones
  `--site` y `--login`, así que Desktop pide el sitio, el nombre de usuario y la contraseña, y envía la contraseña por
  stdin.

### Corregido

- **`posts publish` y `posts unpublish` hacen una sola pregunta**, no preguntan `posts.update` una segunda vez.
- **`--help` nombra el inicio de sesión y la especificación propios de WordPress**: el grupo `session` dice contraseña
  de aplicación, y `api` dice su índice en `/wp-json`.

## 0.2.0 — 21.11.2026

### Añadido

- **`posts create --type page` y cualquier escritura en una página.** Una página se escribe ahora por las rutas de
  páginas de WordPress: crear, cambiar, publicar, programar, volver a borrador, papelera y borrar para siempre. Una página no
  tiene etiquetas, así que `--tags` en una página se detiene con `content.write-unsupported`. `--dry-run` nombra las
  claves de páginas que comprueba una escritura en una página.

### Cambios — pueden romper scripts

- **cli-core 0.716.0 y cli-base 0.125.3.** cli-base marca ahora como secreta una contraseña de aplicación nueva en
  una respuesta, así que el grupo `api` ya no ofrece ninguna llamada cuya respuesta pueda contenerla:
  `users-application-passwords-create`, `-list`, `-get`, `-update` e `-introspect-list`. La exclusión escrita a mano
  de esa ruta desaparece, y vuelve `api users-application-passwords-delete-all`, que pregunta antes como todo borrado.
- **`posts.delete: deny` también detiene `api pages-delete`.** La ruta de borrado de una página solo comprobaba
  `pages.delete`, así que la clave de contenido no llegaba a ella, como ya llegaba a la ruta de entradas y a crear y
  cambiar una página.

### Corregido

- **La guía de instalación dice qué obtiene un Autor o un Colaborador.** Sus propias entradas y ninguna página, como
  en los [límites](./index.md#limits). Aún decía que la sincronización de sus entradas queda parcial, algo que
  0.1.2 corrigió.
- **Un Editor o un Autor obtiene los autores.** WordPress da los usuarios con su correo solo a un Administrador, y para
  cualquier otro rol la sincronización no obtenía ningún autor. Ahora los lee como WordPress responde a cada rol: los
  autores con entradas publicadas, por su nombre, sin correo. La sincronización lo nombra como un hueco.
- **La sincronización de un Autor o un Colaborador lee solo los cambios y ve una entrada borrada para siempre.** Cada
  sincronización volvía a leer todas las entradas, y una entrada borrada para siempre se quedaba en la copia. Ahora las
  sincronizaciones siguientes leen solo lo que cambió. Una vez al día la sincronización vuelve a leer cada entrada que
  salió de la lista: una que el sitio borró para siempre se marca como borrada, y una que el rol ya no puede leer se
  queda como estaba.
- **El texto de una entrada conserva su marcador de lista `-`** en vez de convertir `- one` en `* one`.
- **`posts publish --at-time` con una hora pasada nombra `--at-time`** en su error, no `--at`.

## 0.1.2 — 19.11.2026

### Corregido

- **Un inicio de sesión de Autor o Colaborador vuelve a sincronizar sus propias entradas.** WordPress niega a los dos
  roles la lista de páginas, y esa negativa detenía toda la sincronización de entradas: después de la primera
  ejecución, los cambios en el sitio ya no llegaban a la copia. Ahora, para un rol sin permiso para editar páginas, la
  sincronización omite las páginas, lo dice en sus huecos y copia las entradas.

## 0.1.1 — 19.11.2026

### Corregido

- **`posts delete --dry-run` también nombra `api.posts-delete`.** El borrado se envía con el delete del grupo `api`,
  cuya propia clave comprueba la ejecución. Con `posts.delete` en `allow`, la vista previa decía `allow` y la
  ejecución seguía preguntando.
- **La cabecera de la skill del agente vuelve a ser YAML válido.** `skills/wordpress-cli/SKILL.md` tenía `site: posts`
  en su `description` sin comillas, que un lector de YAML toma por una clave nueva y rechaza. Ahora los agentes y
  wirecat.dev pueden leer la cabecera de la skill.

## 0.1.0 — 19.11.2026

### Añadido

- Creado a partir de `@wirecat/cli-template` 0.32.0.
- Construido desde un solo archivo, `wirecat.config.ts`, sin hooks, más un nombre de comando y la forma de la clave
  de permiso en `scripts/generate.ts`.
- **`wordpress <profile> session start --site <address> --login <user>` inicia sesión con una contraseña de
  aplicación** desde stdin, la comprueba con `GET /wp/v2/users/me` y la guarda con su sitio. Va solo a ese sitio.
- **`wordpress <profile> sync` copia tus entradas y páginas en el almacén local de WireCat**, con cualquier estado y
  también la papelera, con sus etiquetas, categorías y autores. El texto se guarda en Markdown. Las siguientes
  sincronizaciones leen solo lo que cambió.
- **`wordpress <profile> posts list|show|search|stats`, `tags list`, `users list` y `channels list` leen la
  copia**, también sin conexión.
- **`wordpress <profile> posts create|update|publish|unpublish|delete` escriben en el sitio.** Una entrada nueva es
  un borrador. Publicar, ahora o con `--at-time`, tiene su propia clave. Borrar envía a la papelera, y
  `--allow-delete` borra para siempre. Cada una pregunta por defecto. Una entrada con bloques o contenidos
  incrustados que Markdown no puede guardar conserva su texto salvo con `--replace-body`, y una entrada cambiada en
  el sitio desde la última sincronización no se sobrescribe. Las páginas se leen, no se escriben: una escritura en
  una página se detiene con `content.write-unsupported`.
- **`wordpress <profile> api` ejecuta cada ruta `wp/v2` de WordPress 6.9.4**, cada una con sus flags, su ayuda y
  `--json`. Publicar y borrar para siempre necesitan sus propias claves. Instalar un plugin, cambiar un ajuste del
  sitio, crear o cambiar un usuario o un comentario, y cambiar plantillas, widgets, menús o navegación preguntan por
  defecto. `api posts-create` y `api pages-create` comprueban también `posts.create`, y sus actualizaciones
  comprueban `posts.update`. `batch/v1` y crear una contraseña de aplicación nunca se ofrecen.
