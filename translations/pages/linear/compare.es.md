---
title: "Comparado con otras herramientas"
---

<a id="features" />
<a id="when-another-tool-fits-better" />

`lnr` es una línea de comandos y un servidor MCP para Linear: incidencias, proyectos, hitos, documentos, equipos,
estados, etiquetas y comentarios. Esta página lo pone junto a las otras herramientas con las que un agente de IA lee y cambia Linear, para
que veas cuál encaja con tu trabajo. Las marcas de `lnr` salen de su versión publicada, sus comandos y su
documentación, comprobados el 4 de diciembre de 2026 con linear-cli 0.9.0, no con un espacio de trabajo real. Se
comprueban otra vez en cada versión. Las marcas de las otras herramientas salen de su propia documentación y su código,
enlazados en la tabla: schpet/linear-cli comprobada el 4 de
diciembre de 2026 con su versión 4.0.0 y Linear MCP el 4 de diciembre de 2026, las otras el 19 de noviembre de 2026, y sus filas de documentos, hitos
y vencimientos el 4 de diciembre de 2026. No se inició sesión en ninguna ni se probó nada en vivo,
y una herramienta puede hacer más de lo que dicen sus páginas.

Las herramientas:

- **linear**: esta herramienta. Guarda una copia de tu espacio de trabajo de Linear en tu ordenador, llega a cada
  operación de la API de Linear y decide para cada acción qué puede hacer un agente. Inicia sesión con una clave de API
  personal.
- **[Linear MCP](https://linear.app/docs/mcp)**: el servidor MCP oficial de Linear, que el propio Linear ejecuta en
  `mcp.linear.app`. Conectas una app de IA a él e inicias sesión en Linear en el navegador.
- **[schpet/linear-cli](https://github.com/schpet/linear-cli)**: la línea de comandos de código abierto para Linear
  con más estrellas (1068 estrellas, cambiada el 3 de diciembre de 2026). Su comando se llama `linear`,
  como antes se llamaba el de WireCat.
  Trabaja junto a git y jj: empieza una incidencia en una rama nueva y abre su pull request.
- **[linearis](https://github.com/linearis-oss/linearis)**: una línea de comandos para Linear hecha para agentes de
  IA, con salida solo en JSON (267 estrellas, cambiada el 28 de octubre de 2026). Cubre las operaciones del trabajo
  diario, no toda la API.
- **[mcp-linear](https://github.com/tacticlaunch/mcp-linear)**: el servidor MCP de código abierto para Linear con más
  estrellas entre los que siguen mantenidos (151 estrellas, cambiado el 13 de noviembre de 2026), con 240
  herramientas, en npm como `@tacticlaunch/mcp-linear`.

Linear deja entrar a un programa con una
[clave de API personal](https://linear.app/docs/api-and-webhooks), creada en los ajustes de seguridad de la cuenta.
Actúa con los permisos de ese usuario. Una clave se puede limitar a algunos permisos, como solo lectura, y a algunos
equipos. Todas las herramientas de esta página aceptan una clave así, y Linear MCP también inicia sesión con OAuth. El
servidor anterior de la comunidad,
[linear-mcp-server](https://github.com/jerhadf/linear-mcp-server/blob/5e2cb621c52762618eb015b4a8d6bf884021b29e/README.md?plain=1#L5)
(348 estrellas), ya no se mantiene y remite a Linear MCP, así que no está en la tabla. Tampoco el SDK y la API GraphQL
del propio Linear, que son para programadores que escriben su propio código.

✅ sí · 🟡 en parte · ❌ no · ➖ no está en su documentación · n/a no aplica

Todas las herramientas de esta página encuentran incidencias por sus palabras y las listan por estado o persona
asignada. Todas crean, actualizan y comentan incidencias, listan proyectos, equipos, usuarios y etiquetas, leen y
escriben documentos de Linear y añaden hitos a proyectos. La tabla no lo repite y muestra en qué se diferencian. ➖ significa que las páginas de la herramienta
no lo dicen, no que no pueda hacerlo.

## Funciones

| Tarea | linear | [Linear MCP](https://linear.app/docs/mcp) | [schpet/linear-cli](https://github.com/schpet/linear-cli) | [linearis](https://github.com/linearis-oss/linearis) | [mcp-linear](https://github.com/tacticlaunch/mcp-linear) |
|---|:-:|:-:|:-:|:-:|:-:|
| **Buscar y leer** | | | | | |
| Leer incidencias sin internet | ✅ | [❌](https://linear.app/docs/mcp) | [❌](https://github.com/schpet/linear-cli/blob/5267916c528479f9e9f980940fca789b36bd0abb/crates/linear-cli/src/config/options.rs#L20) | [❌](https://github.com/linearis-oss/linearis/blob/fdfa73c44cf5db46c872da5e93c952e324f8d576/src/client/graphql-client.ts#L7) | [❌](https://github.com/tacticlaunch/mcp-linear/blob/2f1d1803e3dfb1eb891278439b776ae62ad7d6a3/src/index.ts#L43-L46) |
| Listar incidencias que vencen un día o en un rango de días | ✅ | ➖ | [❌](https://github.com/schpet/linear-cli/blob/5267916c528479f9e9f980940fca789b36bd0abb/crates/linear-cli/src/cli/issue.rs#L152-L186) | [✅](https://github.com/linearis-oss/linearis/blob/37c90fe65326e00375cfd2b6a54f7a1eb5170d94/src/commands/issues.ts#L713-L714) | [✅](https://github.com/tacticlaunch/mcp-linear/blob/2f1d1803e3dfb1eb891278439b776ae62ad7d6a3/TOOLS.md?plain=1#L138-L160) |
| **Cambiar** | | | | | |
| Nombrar personas, equipos y estados en un cambio, no sus ids | ✅ | [✅](https://linear.app/changelog) | [✅](https://github.com/schpet/linear-cli/blob/5267916c528479f9e9f980940fca789b36bd0abb/crates/linear-cli/src/cli/issue.rs#L665-L697) | [✅](https://github.com/linearis-oss/linearis/blob/37c90fe65326e00375cfd2b6a54f7a1eb5170d94/src/resolvers/user-resolver.ts#L33-L45) | [❌](https://github.com/tacticlaunch/mcp-linear/blob/2f1d1803e3dfb1eb891278439b776ae62ad7d6a3/src/tools/definitions/issue-tools.ts#L362-L436) |
| Cada consulta y mutación de la API de Linear | ✅ | [🟡](https://linear.app/docs/mcp) | [✅](https://github.com/schpet/linear-cli/blob/5267916c528479f9e9f980940fca789b36bd0abb/crates/linear-cli/src/cli/mod.rs#L186-L190) | [🟡](https://github.com/linearis-oss/linearis/blob/fdfa73c44cf5db46c872da5e93c952e324f8d576/README.md?plain=1#L146-L152) | [🟡](https://github.com/tacticlaunch/mcp-linear/blob/2f1d1803e3dfb1eb891278439b776ae62ad7d6a3/README.md?plain=1#L16-L30) |
| Tener una incidencia en tu propia lista de tareas, sin asignarla en Linear | ✅ | ➖ | ➖ | ➖ | ➖ |
| **Agentes y seguridad** | | | | | |
| Dejar que un agente solo lea | ✅ | [✅](https://linear.app/docs/mcp) | [🟡](https://linear.app/docs/api-and-webhooks) | [🟡](https://linear.app/docs/api-and-webhooks) | [🟡](https://linear.app/docs/api-and-webhooks) |
| Elegir para cada acción: permitir, preguntar o rechazar | ✅ | ➖ | ➖ | ➖ | ➖ |
| Borrar o archivar necesita su propio permiso | ✅ | ➖ | [🟡](https://github.com/schpet/linear-cli/blob/5267916c528479f9e9f980940fca789b36bd0abb/crates/linear-cli/src/cli/mod.rs#L224-L228) | [❌](https://github.com/linearis-oss/linearis/blob/fdfa73c44cf5db46c872da5e93c952e324f8d576/README.md?plain=1#L160) | [❌](https://github.com/tacticlaunch/mcp-linear/blob/2f1d1803e3dfb1eb891278439b776ae62ad7d6a3/TOOLS.md?plain=1#L170) |
| Ver lo que enviaría un cambio, sin enviarlo | ✅ | ➖ | ➖ | ➖ | ➖ |
| La clave se guarda en el llavero del sistema | ✅ | n/a | [✅](https://github.com/schpet/linear-cli/blob/5267916c528479f9e9f980940fca789b36bd0abb/docs/authentication.md?plain=1#L13-L15) | [❌](https://github.com/linearis-oss/linearis/blob/fdfa73c44cf5db46c872da5e93c952e324f8d576/src/common/encryption.ts#L11-L14) | [❌](https://github.com/tacticlaunch/mcp-linear/blob/2f1d1803e3dfb1eb891278439b776ae62ad7d6a3/README.md?plain=1#L152-L168) |
| Un agente en una terminal trabaja con comandos, sin MCP | ✅ | n/a | [✅](https://github.com/schpet/linear-cli/blob/5267916c528479f9e9f980940fca789b36bd0abb/README.md?plain=1#L413-L418) | [✅](https://github.com/linearis-oss/linearis/blob/fdfa73c44cf5db46c872da5e93c952e324f8d576/README.md?plain=1#L223-L231) | n/a |
| **Configuración** | | | | | |
| Un servidor MCP | ✅ | [✅](https://linear.app/docs/mcp) | [❌](https://github.com/schpet/linear-cli/blob/5267916c528479f9e9f980940fca789b36bd0abb/crates/linear-cli/src/cli/mod.rs#L135-L190) | [❌](https://github.com/linearis-oss/linearis/blob/fdfa73c44cf5db46c872da5e93c952e324f8d576/README.md?plain=1#L233-L242) | [✅](https://github.com/tacticlaunch/mcp-linear/blob/2f1d1803e3dfb1eb891278439b776ae62ad7d6a3/README.md?plain=1#L5-L7) |
| Funciona desde ChatGPT o Claude en el navegador | 🟡 | [✅](https://linear.app/docs/mcp) | n/a | n/a | [❌](https://github.com/tacticlaunch/mcp-linear/blob/2f1d1803e3dfb1eb891278439b776ae62ad7d6a3/src/mcp-server.ts#L127-L128) |
| Varios espacios de trabajo, cada uno nombrado en el comando | ✅ | [🟡](https://linear.app/docs/mcp) | [🟡](https://github.com/schpet/linear-cli/blob/5267916c528479f9e9f980940fca789b36bd0abb/docs/authentication.md?plain=1#L3-L11) | [❌](https://github.com/linearis-oss/linearis/blob/fdfa73c44cf5db46c872da5e93c952e324f8d576/src/common/auth.ts#L19-L41) | [🟡](https://github.com/tacticlaunch/mcp-linear/blob/2f1d1803e3dfb1eb891278439b776ae62ad7d6a3/README.md?plain=1#L86) |

| | linear | Linear MCP | schpet/linear-cli | linearis | mcp-linear |
|---|---|---|---|---|---|
| Instalación | npm, Node 22.16+ o 24+ | ninguna: lo ejecuta Linear, tú añades su dirección a tu app de IA | Homebrew, npm, un binario o cargo | npm, Node 22+ | npm o `npx`, Node 20+ |
| Inicio de sesión | clave de API personal | OAuth en el navegador, o una clave de API en una cabecera | clave de API personal | clave de API personal | clave de API personal, o el token OAuth de tu propia app OAuth de Linear |
| Licencia | Apache-2.0 | servicio cerrado | ISC | MIT | MIT |
| Precio | gratis | no indicado en su página | gratis | gratis | gratis |

Notas sobre la columna de Linear MCP:

- **Herramientas.** La página de Linear no enumera las herramientas del servidor. Dice que el servidor encuentra, crea
  y actualiza incidencias, proyectos, comentarios y documentos, y su ejemplo le pide organizar incidencias en hitos.
  Las marcas siguen esa página y [el registro de cambios de Linear](https://linear.app/changelog).

Notas sobre la columna de `lnr`:

- **Inicio de sesión.** Una clave de API personal actúa con los permisos del usuario de Linear que la creó.
  `session start` la lee de stdin o de una pregunta oculta, nunca de un argumento, y la comprueba con Linear antes de
  guardarla. Se guarda en el llavero del sistema, o en un archivo privado en un ordenador sin llavero. Mira la
  [instalación](./installation.md).
- **Sin internet.** `sync` copia equipos, usuarios, estados, etiquetas, proyectos, hitos, sprints (los ciclos de
  Linear), incidencias, comentarios y documentos al almacén local de WireCat. Los archivados se guardan también, marcados. Después de la
  primera vez lee solo lo que cambió, y una vez al día encuentra lo que Linear borró o movió a su papelera.
  `issues list`, `issues show` e `issues search` leen esta copia, también con `--offline`. La copia pertenece al
  usuario cuya clave inició sesión, porque Linear muestra a cada miembro equipos distintos.
- **Cambios.** `issues create`, `issues update` e `issues comments create` crean, cambian y comentan una incidencia
  con opciones sencillas, como `--title`, `--status` y `--due`. `documents create` y `documents update` escriben un
  documento de Linear, y `milestones create` añade un hito a un proyecto. Personas, equipos, estados, etiquetas y
  proyectos se nombran por su nombre, no por su id. Cada escritura comprueba su propia clave de permiso, y `--dry-run`
  muestra lo que enviaría.
- **Vencimientos.** `issues list due:2026-12-10` lista las incidencias que vencen ese día, y
  `due:2026-12-01..2026-12-05` las que vencen en ese rango.
- **El grupo api.** `lnr <perfil> api` tiene un comando para cada consulta y cada mutación del esquema GraphQL de
  Linear, cada uno con sus opciones y su ayuda. `api list` los nombra todos.
- **Tu tarea.** Después de cada `sync`, cada incidencia abierta asignada a ti es una tarea de WireCat, con la clave y
  el título de la incidencia, y se cierra cuando la incidencia se completa, se cancela o pasa a otra persona.
  `issues assign ENG-12` convierte cualquier otra incidencia en tu tarea. Ninguno de los dos cambia nada en Linear ni
  asigna la incidencia a nadie allí.
- **Solo lectura.** `WCLINEAR_READ_ONLY=1` rechaza cualquier cambio, digan lo que digan los ajustes. El nivel
  `readonly` hace lo mismo para una clave, como `api`.
- **Permitir, preguntar o rechazar.** Cada comando y cada operación de la API tiene su clave, con el valor `allow`,
  `ask`, `readonly` o `deny` para cada perfil en [los ajustes](./configuration.md#permissions). Un cambio pide su
  propia clave, y borrar o archivar necesita además `linear.delete`. `mcp serve --permission` hace una clave más
  estricta solo para un servidor.
- **Por MCP.** Nadie puede responder a `ask`, así que `ask` deja seguir al agente. Cada cambio que hizo un agente queda
  en `runs list`. Para impedir cambios, pon `permissions.api` en `readonly`, o una operación en `deny`.
- **Prueba en seco.** `--dry-run` muestra lo que un cambio enviaría a Linear, y no envía nada.
- **Varios espacios de trabajo.** Cada comando empieza con un perfil, un nombre que eliges para una cuenta. Nunca se
  supone un perfil, ni siquiera el único. Mira el [uso](./usage.md).
- **ChatGPT o Claude en el navegador.** `mcp serve --http` sirve la herramienta detrás de un túnel que configuras y
  mantienes en marcha tú mismo, por eso esta fila es en parte.

## Cuándo encaja mejor otra herramienta

- **Linear MCP**: quieres ChatGPT o Claude en el navegador sin ejecutar nada en tu ordenador, o prefieres iniciar
  sesión con OAuth y no crear una clave de API.
- **schpet/linear-cli**: trabajas con git o jj, y quieres empezar una incidencia en su rama, abrir su pull request y
  adjuntar archivos desde la terminal.
- **linearis**: un agente debe crear o actualizar muchas incidencias de una vez, o subir y bajar archivos, con una
  referencia de comandos corta en su contexto.
- **mcp-linear**: un agente trabaja solo por MCP y debe llegar a webhooks, clientes, plantillas y actualizaciones de
  proyecto con herramientas que tienen su propio nombre.

Si `lnr` encaja, empieza por la [instalación](./installation.md). Para usarlo con un agente, mira el
[uso](./usage.md).
