---
title: "Instalación"
---

Instala wcat en unos minutos y comprueba que funciona. La instalación no inicia sesión en ningún sitio, no arranca
ningún servicio en segundo plano y no lee tus notas ni tu correo. wcat lee una carpeta solo después de que la añadas y
ejecutes `wcat sync`, y la sincronización periódica es un paso aparte que activas con `wcat jobs start`.

Necesitas Node.js, el programa que ejecuta wcat, en Linux. pnpm o npm descarga el paquete **`@wirecat/wirecat`** y añade el
comando **`wcat`** a tu ordenador. Después, un skill, un breve conjunto de instrucciones, explica a tu agente de IA
cómo usar wcat. wcat guarda el texto en el almacén local, un archivo de base de datos en tu ordenador que comparte
con [tg](https://github.com/WireCatLabs/tg-cli), [max](https://github.com/WireCatLabs/max-cli) y las demás
herramientas de WireCat.

**En esta página:**

1. Qué necesita
2. Instalar
3. Primer uso
4. Windows
5. Desde el código fuente
6. Dónde están los archivos
7. Actualizar
8. Eliminar
9. Desarrollo
10. Siguiente

## Qué necesita

- **Node.js 22.16+ (rama 22.x) o 24+**, con pnpm o npm. Node.js 23 no es compatible. Si no lo tienes, pide ayuda a tu agente o descárgalo de [nodejs.org](https://nodejs.org). El comando también funciona con **Bun**.
- Linux. macOS y Windows aún no se han probado.
- Unos 250 MB de disco para la instalación. La mayor parte es código compartido de WireCat: gráficos, reconocimiento de voz y decodificadores de audio.

Cada fuente necesita algo más, solo cuando vayas a utilizarla:

| Fuente | Requisito |
|---|---|
| Notas y documentos | Ninguno: [archivos que wcat puede leer](https://wirecat.dev/en/docs/files) |
| Mensajes de Telegram o MAX | [tg](https://github.com/WireCatLabs/tg-cli) o [max](https://github.com/WireCatLabs/max-cli). Guardan los chats en el almacén local; wcat no inicia sesión en un servicio de mensajería |
| Búsqueda por significado | Un modelo de búsqueda en el equipo, de unos 220 MB. Descárgalo una vez: `wcat models download embeddinggemma`. Sin él, wcat busca por palabras |
| Correo | La CLI [mail](https://github.com/WireCatLabs/mail-cli). Copia tu buzón al almacén local y wcat busca en él ([correo](./mail.md#bring-mail-in-with-mail)). |
| Sincronización periódica (`wcat jobs`) | Linux con systemd. En macOS y Windows, ejecuta `wcat sync` personalmente o con tu planificador ([mantén tus notas al día](./archive.md)) |

## Instalar

**Lo más fácil: pídeselo a tu agente.**

```text prompt
Install wcat with pnpm add -g @wirecat/wirecat, then run wcat-wirecat skill install --for all.
Check Node.js and pnpm first and help me set them up if needed.
Then run wcat --version and wcat --help and tell me if it works.
```

**O instálalo personalmente:**

```sh
pnpm add -g @wirecat/wirecat --config.minimumReleaseAgeExclude='@wirecat/*'
wcat-wirecat skill install --for all   # the agent skill; this first start also adds the `wcat` command
```

pnpm guarda una sola copia de cada paquete para todas las herramientas de WireCat. Solo instala versiones publicadas
hace al menos un día, y `minimumReleaseAgeExclude` quita esa espera para los paquetes de WireCat. wcat no tiene
script de instalación, así que la instalación añade solo `wcat-wirecat`. El comando `wcat` lo escribe el primer
comando de `wcat-wirecat` o de cualquier otra herramienta de WireCat, incluido `wcat-wirecat --version`. npm y Bun también sirven: `npm install -g @wirecat/wirecat` o `bun add -g @wirecat/wirecat`, y después
la misma segunda línea. En Windows, abre un terminal nuevo si no se encuentra `wcat`.

Para probarlo sin instalarlo (sigue necesitando Node.js):

```sh
npx @wirecat/wirecat --help
pnpm dlx @wirecat/wirecat --help
bunx @wirecat/wirecat --help
```

Comprueba que funciona:

```sh
wcat --version
wcat --help            # the list of commands
wcat doctor            # the state this installation is in; --online also asks npm for a newer wcat
wcat commands --json   # every command and option, for agents and scripts
```

`wcat doctor` revisa los ajustes, el almacén, las carpetas de notas, el modelo de búsqueda, el temporizador y el skill. Cada problema incluye el comando para corregirlo; termina con código 1 mientras algo requiera atención. Los problemas del archivo de ajustes también se enumeran, en `config.issues` de `wcat doctor --json`, con la misma forma que usa el doctor de cada herramienta de WireCat. El archivo de ajustes, su carpeta, el almacén y la carpeta de registros de ejecución se revisan por si otros usuarios pueden leerlos; los que sí aparecen en `files.problems` con el modo que tienen y el que deberían tener, y se imprime el `chmod` que corrige cada uno. Ni los problemas de ajustes ni los archivos que otros pueden leer cambian el código de salida 0, así que el informe se sigue leyendo como una respuesta. `wcat doctor --json` devuelve lo mismo para un agente.

`wcat --help` muestra comandos como `notes`, `search`, `mail` y `sync`. Si la instalación terminó pero no se encuentra `wcat`, abre un terminal nuevo: uno que ya estaba abierto puede no ver el comando. Si sigue sin aparecer, la carpeta de comandos del gestor de paquetes no está en PATH. `npm prefix -g` muestra esa carpeta (en Linux y macOS el comando está en su subcarpeta `bin`); añádela a PATH o pide ayuda al agente.

## Primer uso

wcat no requiere iniciar sesión ni una configuración inicial. Añade una carpeta de notas, léela y busca:

```sh
files folders add ~/Documents/Notes   # your notes folder; Obsidian format when it is a vault
wcat sync --only notes                    # reads the notes, their links and tags
wcat search notes "budget"
```

Después, [añade más carpetas](https://wirecat.dev/en/docs/files). Tus chats llegan a través de sus propias
herramientas: configura [tg](https://github.com/WireCatLabs/tg-cli), [max](https://github.com/WireCatLabs/max-cli) o
wa para Telegram, MAX o WhatsApp, y [mail](./mail.md) para el correo. wcat busca en ellos en cuanto se guardan.

**El skill del agente.** `wcat skill install --for all` coloca el skill de wcat en las carpetas de Claude Code (`~/.claude/skills/wcat/`) y de Codex o Gemini CLI (`~/.agents/skills/wcat/`); `--for claude` o `--for agents` lo instala para un solo destino. `wcat skill show` lo muestra. Instalar el paquete no instala el skill.

## Windows

Windows aún no se ha probado. Abre PowerShell y usa `npm.cmd`, porque PowerShell puede bloquear el script `npm`:

```powershell
npm.cmd install -g @wirecat/wirecat
wcat --version
```

Después abre un terminal nuevo: npm no puede cambiar el PATH del terminal donde se ejecuta. El instalador de Node.js suele añadir la carpeta de comandos de npm a PATH; `npm.cmd prefix -g` muestra cuál es.

## Desde el código fuente

Esta opción sirve para modificar el código de wcat o utilizar una versión aún no publicada.

```sh
git clone git@github.com:WireCatLabs/wirecat.git
cd wirecat
pnpm install
pnpm build
```

Después, añade el comando a PATH:

```sh
pnpm link --global   # now plain `wcat` works
```

o ejecútalo por su ruta, sin enlazarlo:

```sh
node dist/bin/wcat-wirecat.js --help
```

## Dónde están los archivos

| Datos | Linux y macOS | Windows |
|---|---|---|
| Ajustes | `~/.config/wcat/` | `%APPDATA%\wcat\Config\` |
| Estado | `~/.local/share/wcat/` | `%LOCALAPPDATA%\wcat\Data\` |
| Caché, que `wcat doctor` indica; wcat aún no guarda nada en ella | `~/.cache/wcat/` | `%LOCALAPPDATA%\wcat\Cache\` |
| Almacén compartido con tg y max | `~/.local/share/WireCat/wirecat.db` | `%LOCALAPPDATA%\WireCat\Data\wirecat.db` |
| Modelos descargados por tg o max | `~/.local/share/WireCat/models/` | `%LOCALAPPDATA%\WireCat\Data\models\` |
| Temporizador tras `wcat jobs start` | `~/.config/systemd/user/wcat-import.timer` y `.service` | — |

- **Ajustes**: `config.json` ([configuración](./configuration.md)): el temporizador y los permisos.
- **Estado**: el bloqueo de sincronizaciones simultáneas (`import.lock`) y el resultado de la última ejecución periódica (`auto/`).
- **El almacén local** contiene notas, correo, mensajes, etiquetas, tareas y recuerdos. Los archivos y el buzón permanecen en su sitio; el almacén conserva una copia de su texto.

El primer arranque de wcat traslada una sola vez a estos nombres las carpetas de memo (`cli-memo`), sus entradas del
llavero, sus temporizadores y su skill de agente. Una carpeta en la que wcat ya tiene archivos nunca se fusiona: la de
memo se queda, y wcat lo indica.

`~` representa tu carpeta personal. Las variables de entorno cambian las ubicaciones: `WCAT_CONFIG_DIR` (ajustes), `WCAT_STATE_DIR` (estado), `WCAT_CACHE_DIR` (caché), `MESSAGING_STORE` (archivo del almacén) y `WIRECAT_STATE_DIR` (carpeta WireCat con el almacén y los modelos).

Los comandos de tareas también leen `~/.config/wcat-tasks/config.json` (`WCAT_TASKS_CONFIG_DIR` lo cambia de sitio) cuando existe. wcat nunca lo escribe y no lo necesitas. El temporizador ejecuta `wcat sync` con `WCAT_AUTO=1`, que marca una ejecución periódica: omite la comprobación de actualizaciones y, si el temporizador está desactivado en los ajustes, no hace nada. Cuando otra herramienta (un `gthb sync` largo, por ejemplo) ocupa el almacén más tiempo del que espera una escritura, una ejecución periódica deja ese paso para la siguiente: la respuesta lo lista en `deferred` y en `meta.issues` con el motivo `store.busy`, y la ejecución termina con 0, así que systemd no lanza ninguna alerta de fallo. Tras 6 ejecuciones así seguidas (media hora con el intervalo predeterminado), `wcat jobs status` y el aviso después de cada comando la señalan como fallida hasta que pase una ejecución periódica, así que un almacén que sigue ocupado no pasa desapercibido. Un `wcat sync` que inicias tú falla con `store.busy`. Una transcripción de reunión demasiado larga para indexar (más de 4 MiB o 10000 líneas) aparece en `left_out` y en `meta.issues` en cada ejecución, periódica o no, y la ejecución termina igualmente con 0: la búsqueda encuentra esa reunión por sus palabras.

> ⚠ **Establece estas variables en todas partes o en ninguna.** Sin ellas, un comando lee otros ajustes y otro almacén e indica que faltan carpetas o correo. El temporizador conserva las variables de `wcat jobs start`; repite el comando tras cambiarlas. tg y max leen el mismo almacén solo con los mismos `MESSAGING_STORE` o `WIRECAT_STATE_DIR`.

<a id="actualizar-y-quitar" />

## Actualizar

```sh
wcat upgrade --check           # only say whether a newer version exists; installs nothing
wcat upgrade                   # update with the package manager that installed wcat: npm, pnpm or Bun
wcat skill install --for all   # the skill of the new version
```

Una vez al día wcat pregunta a npm si existe una versión nueva y, si la hay, escribe una línea en stderr tras el comando. Solo aparece ante una persona en el terminal: no con `--json`, en una tubería ni en ejecuciones periódicas. Desactívala con `"update_check": false` en los ajustes o `WCAT_NO_UPDATE_CHECK=1`. wcat nunca se actualiza por sí solo.

- **El temporizador** usa el wcat actualizado en su siguiente ejecución, sin reiniciarlo. Tras cambiar de Node.js (por ejemplo con nvm) e instalar wcat allí, el siguiente comando `wcat` actualiza la ruta del temporizador, de modo que eliminar el Node.js anterior no lo rompe. Solo una instalación global cambia la ruta del temporizador: ejecutarlo desde el código, con `npx` o desde los `node_modules` de otra herramienta no lo modifica.
- **`wcat mcp serve`** conserva la versión anterior hasta que el agente lo reinicie. Reinicia el agente o su servidor MCP.

Desde el código fuente: `git pull && pnpm install && pnpm build`.

## Eliminar

La desinstalación elimina el comando wcat y conserva tus datos. Sigue este orden:

```sh
wcat jobs stop                       # if you turned on the timer: removes it while wcat still exists
pnpm remove -g @wirecat/wirecat    # or npm uninstall -g, or bun remove -g
rm -rf ~/.claude/skills/wcat ~/.agents/skills/wcat   # the agent skill
rm -rf ~/.config/wcat ~/.local/share/wcat ~/.cache/wcat   # wcat's settings, state and cache
```

El almacén local permanece. tg y max también lo utilizan; contiene notas, correo, etiquetas y recuerdos. Elimina `~/.local/share/WireCat/` solo si ninguna otra herramienta lo utiliza: guarda todo lo que cada una conservó.

## Desarrollo

Para desarrollar wcat, compílalo [desde el código fuente](#from-sources) y ejecuta las comprobaciones:

```sh
pnpm lint && pnpm typecheck && pnpm test
```

## Siguiente

[Añade tus notas](https://wirecat.dev/en/docs/files) y después [conecta el correo](./mail.md).
