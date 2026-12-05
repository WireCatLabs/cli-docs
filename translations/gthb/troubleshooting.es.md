---
title: "Cuando algo falla"
---

Falló un inicio de sesión, se detuvo un sync o tu agente no encuentra una incidencia que sabes que existe. Casi todo
se arregla en un paso, y el mensaje de error nombra ese paso. Esta página te ayuda a encontrar tu caso, arreglarlo y
comprobar que vuelve a funcionar.

`gthb doctor` muestra lo que está configurado sin conectarse a GitHub, y `gthb work session status --check` pregunta a
GitHub de quién es el token del perfil. Empieza por ahí cuando no sepas qué falla.

**En esta página:**

1. [Qué pasó](#what-happened)
2. [Cómo arreglarlo](#ways-to-fix-it)
3. [Comprueba que está arreglado](#check-that-it-is-fixed)
4. [Códigos de error](#error-codes)

## Qué pasó

- **El token es de otro tipo, o ya no vale.** `gthb` acepta solo un token fine-grained, y GitHub lo detiene en su
  fecha de caducidad o cuando lo borras.
- **El token no ve un repositorio.** Se creó para otros repositorios, para otro propietario o sin uno de los cuatro
  permisos de lectura.
- **El comando no tiene perfil.** Un perfil es un nombre que eliges para un propietario de GitHub, y un comando que usa
  una cuenta nunca lo adivina.
- **La copia todavía no está completa.** Un primer sync grande se detiene antes de su límite de tiempo y sigue en la
  siguiente ejecución.
- **GitHub pidió ir más despacio**, o un repositorio se movió.

## Cómo arreglarlo

Busca en la tabla lo que ves, haz lo que dice su fila y ejecuta el comando otra vez.

| Lo que ves | Qué hacer |
| --- | --- |
| No se encuentra `gthb` | Abre una terminal nueva y comprueba que la carpeta global de npm está en `PATH`. |
| "name a profile" | Pon el perfil primero, como en `gthb work issues list`, o define `GTHB_PROFILE=work`. Un perfil nuevo empieza con `gthb work session start --owner octo-org`. |
| "no profile named work on this computer" | Ese perfil nunca ha iniciado sesión. Ejecuta `gthb work session start --owner octo-org`, o usa un perfil de la lista que imprime el error. |
| "work is not signed in" | Ejecuta `gthb work session start --owner octo-org` y pega el token. |
| "give the owner whose data the token reads" | Añade `--owner` con el usuario o la organización que elegiste como resource owner del token. |
| "this is not a fine-grained personal access token" | Pegaste un token clásico o de OAuth. [Crea un token fine-grained de solo lectura](./installation.md#make-a-read-only-token) e inicia sesión otra vez. |
| GitHub deja de aceptar el token después de que funcionara (`authentication_error`) | El token caducó o se borró, o la organización lo revocó. Crea uno nuevo y ejecuta otra vez `gthb work session start --owner octo-org`. |
| "the organization refuses fine-grained tokens that stay valid longer than its policy allows" (`token.lifetime`) | Abre la página del token que enlaza el mensaje, pon una fecha de caducidad más temprana o crea un token nuevo, y ejecuta otra vez `gthb work session start --owner octo-org`. |
| "`work` reads `octo-org`'s repositories" | Un perfil lee un solo propietario. Inicia sesión en otro perfil para el otro propietario, como muestra el mensaje. |
| `repos add` dice que no encuentra el repositorio | El nombre del repositorio tiene una errata, o el token no tiene acceso a él. Añade el repositorio en el **Repository access** del token en GitHub. |
| "moved or was renamed on GitHub" | Ejecuta `repos add` con el nombre nuevo del repositorio. |
| "copies no repository yet" | Elige uno primero: `gthb work repos add octo-org/app` y luego `gthb work sync`. |
| "does not copy `octo-org/app`" | `gthb work repos list` muestra los nombres que copia el perfil. |
| Falta una incidencia o está desactualizada | Ejecuta `gthb work sync` hasta que su respuesta diga `complete: true`. Un sync que se detuvo antes sigue desde donde se detuvo. |
| La respuesta de `sync` pone un repositorio en `gaps` | GitHub rechazó ese repositorio: el token no puede leerlo, o ya no existe o se movió. Los demás repositorios se sincronizan. Arregla el acceso del token y sincroniza otra vez. |
| La respuesta de `sync` dice `complete: false` y muestra un problema con `source: "code"` | Falló la parte que copia los pull requests, los commits y las releases, y el `reason` del problema dice por qué. Las incidencias y los README de esa ejecución se guardan. Ejecuta `sync` otra vez. |
| `repos show` dice que falta el README | El repositorio no tiene README, o al token le falta el permiso **Contents**. |
| "GitHub's rate limit for this token is spent" o "GitHub asked to slow down" (`rate_limited`) | Se agotó el límite de GitHub para este token. Tu propio `gh` y otras herramientas lo comparten. Espera el tiempo que indica `retry_after_ms` en el error y ejecuta el comando otra vez. |
| Se rechaza un comando aunque GitHub lo permitiría (`permission_error`) | Los permisos del perfil detienen el comando, y el mensaje nombra la clave. Consulta los [ajustes](./configuration.md#permissions). |
| `doctor` muestra `config.issues` | El archivo de ajustes tiene un error. Ejecuta el `config unset` que da cada problema, `gthb config repair`, o corrige el archivo a mano. |
| `doctor` muestra `files.problems` | Otros usuarios del ordenador pueden leer los ajustes. Ejecuta cada `chmod` que `doctor` imprime después de "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |

## Comprueba que está arreglado

Ejecuta `gthb doctor` y `gthb work session status --check`, y luego el comando que falló. Si funcionan, ya está.

Si sigue fallando, abre una incidencia en [el repositorio](https://github.com/WireCatLabs/github-cli/issues) con el
código de error y lo que ejecutaste. `gthb doctor reports create` escribe un informe del problema que puedes adjuntar,
y `gthb doctor reports show` muestra antes lo que contiene. Nunca pegues un token, una contraseña o contenido privado
en una incidencia.

## Códigos de error

Con `--json`, un error es un único valor JSON en stderr: un `code` para decidir qué hacer, un `reason` que nombra el
caso y un `message`. La [referencia de comandos](./commands.md#exit-codes) recoge cada código con su código de salida.
