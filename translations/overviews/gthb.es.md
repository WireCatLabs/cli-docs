---
title: "GitHub: empieza aquí"
description: "Una CLI de GitHub y un servidor MCP de GitHub: las incidencias, los pull requests y los README de los repositorios que eliges en tu ordenador, para que tu agente de IA los lea sin conexión."
---

Ten las incidencias y los pull requests de tus repositorios de GitHub, con sus comentarios y sus README, en tu
ordenador, donde tu agente de IA los encuentra al momento, incluso sin conexión. Una pregunta a tu agente no cuesta
ninguna petición a GitHub, y en GitHub no cambia nada mientras no actives una escritura tú mismo.

Tu agente te dice qué incidencias abiertas de `octo-org/app` no tienen responsable, qué decidieron los comentarios de
`octo-org/app#12` o qué dice el README de un repositorio sobre la instalación. Nombra cada incidencia por su clave,
como `octo-org/app#12`. Una incidencia abierta asignada a ti se convierte en una [tarea](/es/docs/tasks) en el almacén
local, junto a las tareas de tus chats.

`gthb` es a la vez una herramienta de línea de comandos para tu terminal y un servidor MCP para las aplicaciones que se
conectan a servidores MCP. Copia los repositorios que eliges en el almacén local de WireCat, así que `wcat` encuentra
una incidencia junto a tu correo y tus chats. Inicias sesión con un código en la página de GitHub a través de WireCat
App, o con un token fine-grained de solo lectura.

**En esta página:**

1. [Qué obtienes](#qué-obtienes)
2. [Cómo funciona](#cómo-funciona)
3. [Inicia sesión con WireCat App](#inicia-sesión-con-wirecat-app)
4. [Crea un token de solo lectura](#crea-un-token-de-solo-lectura)
5. [Conecta y copia tus repositorios](#conecta-y-copia-tus-repositorios)
6. [Qué no hace todavía](#qué-no-hace-todavía)
7. [Encuentra la guía para tu tarea](#encuentra-la-guía-para-tu-tarea)

## Qué obtienes

- **Incidencias sin conexión.** Lista las incidencias por repositorio, estado, etiqueta o responsable, abre una con sus
  comentarios y encuentra incidencias y comentarios por sus palabras, o por su significado después de `sync --embed`.
  En una lista, un repositorio es `team:` y un hito (milestone) es `sprint:`, las mismas palabras que en todos los
  gestores de incidencias de WireCat.
- **Una incidencia con lo que necesita.** `issues context octo-org/app#12` da la incidencia con sus comentarios más
  recientes, su hito, sus etiquetas y su responsable, y nombra lo que todavía no puede mostrar, como los pull requests que la
  cierran.
- **Los README junto a las incidencias.** El README de cada repositorio que eliges es un documento en el almacén, y
  `documents show` lo lee. Un README que no cambió no gasta límite de peticiones de GitHub en la siguiente sincronización.
- **Tus incidencias se vuelven tus tareas.** Después de cada sincronización, cada incidencia abierta asignada a ti es
  una tarea. La tarea se cierra cuando la incidencia se cierra, se borra o pasa a otra persona. `issues assign
  octo-org/app#12` convierte también cualquier otra incidencia en tu tarea. No se escribe nada en GitHub.
- **Pull requests, commits y releases sin conexión.** `pulls list`, `commits list` y `releases list` los listan desde
  la copia por estado, autor o fecha, y `pulls show` abre un pull request con sus revisiones y comentarios, nunca un
  diff. Las demás operaciones de lectura de la API REST de GitHub son comandos del grupo `api`, que pregunta a GitHub
  en directo. Las operaciones que devuelven código, contenido de archivos o secretos quedan fuera.
- **Escrituras solo cuando las activas.** De entrada ningún comando escribe en GitHub. Comentar, cerrar o etiquetar
  incidencias y pull requests queda desactivado hasta que activas cada escritura en los
  [ajustes](./configuration.md). Ningún comando fusiona un pull request ni escribe código. `gthb` rechaza un token
  clásico o de OAuth, que podría escribir en todos tus repositorios.
- **Tu agente conectado.** Instala la skill de la herramienta para un agente de terminal como Claude Code o Codex, o
  sirve la herramienta por MCP a una aplicación que se conecta a servidores MCP.

La sesión se queda en el llavero del sistema, o en un archivo privado donde no hay llavero. Un token se lo das a la
herramienta oculto o por stdin, nunca como argumento, así que no acaba en el historial de la terminal. Más en
[seguridad](./security.md).

## Cómo funciona

- **Un almacén local en tu ordenador.** `gthb` guarda las incidencias de los repositorios que eliges, con sus comentarios,
  etiquetas, hitos y responsables, y el README de cada repositorio, en el almacén local, un archivo de tu ordenador que
  comparten todas las herramientas de WireCat. Las listas y la búsqueda leen el almacén local, no GitHub.
- **Tú eliges los repositorios.** `repos add octo-org/app` añade un repositorio y `repos remove` lo quita. Las
  incidencias de un repositorio quitado salen de las listas y de la búsqueda, y vuelven cuando lo añades otra vez.
- **Una sincronización trae los cambios.** La primera copia todas las incidencias. Después lee solo lo que cambió, y una vez al día
  detecta lo que se borró en GitHub. Una sincronización larga se detiene antes de su límite de tiempo y la siguiente
  sigue desde ahí. Un repositorio que la sesión no puede leer, o uno renombrado, aparece en la respuesta, y los demás se
  siguen sincronizando.
- **También se guardan los pull requests y los commits.** La misma sincronización guarda los pull requests con sus
  revisiones y comentarios, las ramas, los tags, los commits y las releases, nunca el código ni un diff. La
  primera sincronización lee todos los pull requests y las releases. De los commits lee los últimos 30 días, y las
  siguientes llegan más atrás, hasta 90 días. Los commits
  conservan el nombre y el correo de sus autores, tal como los muestra GitHub. `pulls`, `commits` y `releases` los
  leen desde la copia.
- **Un perfil por propietario.** Un perfil es un nombre que eliges para una cuenta de GitHub y un propietario, el
  usuario u organización cuyos repositorios lee, como `work`. Cada comando que usa una cuenta lo nombra
  primero: `gthb work issues show octo-org/app#12`. Un segundo propietario es un segundo perfil.

## Inicia sesión con WireCat App

WireCat App es la GitHub App con la que `gthb` inicia sesión. No tiene servidor propio: tu ordenador pregunta a GitHub
directamente, y la app solo llega a los repositorios que eliges.

1. Abre la [página de instalación de WireCat App](https://github.com/apps/wirecat-app/installations/new).
2. Elige tu cuenta o la organización cuyos repositorios quieres.
3. Elige **Only select repositories** y marca los que quieres copiar.
4. Ejecuta `gthb work session start`. Muestra un código de un solo uso y la página
   `https://github.com/login/device`. Escribe ahí el código y autoriza WireCat App.

En WireCat Desktop, elige GitHub y escribe el código que muestra Desktop. La sesión dura 8 horas y se renueva sola
mientras la usas, hasta 6 meses. Si la app está instalada en varios propietarios, nombra uno con `--owner octo-org`.

## Crea un token de solo lectura

Un token fine-grained es la segunda forma de iniciar sesión. GitHub describe estos pasos en su página sobre
[personal access tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token).
`gthb work session start token --owner octo-org` muestra los mismos pasos antes de pedir el token.

1. Abre [Fine-grained personal access tokens](https://github.com/settings/personal-access-tokens/new) en GitHub.
2. En **Resource owner**, elige el usuario u organización cuyos repositorios lee este perfil. Darás el mismo nombre a
   `--owner` al iniciar sesión.
3. En **Repository access**, elige solo los repositorios que añadirás con `repos add`.
4. En **Repository permissions**, pon **Metadata**, **Issues**, **Pull requests** y **Contents** en **Read-only**. No
   des nada más ni acceso de escritura.
5. Haz clic en **Generate token** y cópialo.

Si el propietario es una organización, sus administradores pueden revisar antes ese token. Hasta que lo aprueben,
GitHub lo marca como pending y el token no lee los repositorios de esa organización.

## Conecta y copia tus repositorios

1. Instala `gthb` con WireCat Desktop o desde npm. Desde npm necesitas Node.js 22.16 o un 22.x posterior, o 24 o
   posterior. Consulta [instalar](./installation.md).

```sh
npm install -g @wirecat/github-cli
gthb doctor
```

2. Inicia sesión. `work` es un perfil. Con WireCat App, escribe en la página de GitHub el código que muestra el
   comando. Con un token, añade `token --owner octo-org`, donde `octo-org` es el propietario que lee tu token.

```sh
gthb work session start
```

3. Elige un repositorio, cópialo y mira las incidencias abiertas que no tienen responsable y los pull requests
   abiertos.

```sh
gthb work repos add octo-org/app
gthb work sync
gthb work issues list type:unstarted assignee:none
gthb work issues context octo-org/app#12
gthb work issues search login token
gthb work pulls list state:open
```

`issues search` encuentra las incidencias y los comentarios que tienen todas las palabras, en cualquier orden. Las
palabras entre comillas se buscan como una frase. Ejecuta `sync` de nuevo más tarde para traer lo que cambió.

4. Conecta tu agente. Un agente de terminal recibe la skill:

```sh
gthb skill install
```

Una aplicación que se conecta a servidores MCP recibe el servidor, como se describe en [úsalo](./usage.md#agents).
`mcp add` te pide confirmar con `--allow-writes` cuando el perfil tiene herramientas que pueden escribir. En `gthb`
esas escriben en el almacén local de tu ordenador, como notas, etiquetas y tus tareas, y en GitHub solo lo que
activaste.

## Qué no hace todavía

- No copia los tableros de GitHub Projects.
- Nunca fusiona ni aprueba un pull request y nunca escribe código.

## Encuentra la guía para tu tarea

| Tarea | Guía |
|---|---|
| Instalar o actualizar la herramienta | [Instalar](./installation.md) |
| Ver cómo se forma un comando y conectar un agente | [Úsalo](./usage.md) |
| Encontrar un comando o una opción | [Comandos](./commands.md) |
| Cambiar un ajuste o un permiso | [Ajustes](./configuration.md) |
| Arreglar un error | [Cuando algo falla](./troubleshooting.md) |
| Saber qué guarda y envía la herramienta | [Seguridad](./security.md) |
| Compararla con otras herramientas de GitHub | [Comparado con otras herramientas](./compare.md) |
