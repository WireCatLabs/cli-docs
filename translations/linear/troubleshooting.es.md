---
title: "Cuando algo falla"
---

Haz que tu agente vuelva a responder sobre tus incidencias, casi siempre en un paso. Busca en la tabla lo que ves, haz
lo que dice su fila y vuelve a ejecutar el comando. La mayoría de los fallos vienen de la clave de Linear, de un nombre
de perfil que falta o de los permisos del perfil.

`linear doctor` muestra qué está configurado sin conectarse, y `linear work session status --check` pregunta a Linear
de quién es la clave. Empieza por ahí cuando no sepas qué falla.

| Lo que ves | Qué hacer |
| --- | --- |
| No se encuentra `linear` | Abre una terminal nueva y comprueba que la carpeta global de npm está en `PATH`. |
| "name a profile" | Pon el perfil primero, como en `linear work issues list`, o define `WCLINEAR_PROFILE`. |
| "work is not signed in" | Ejecuta `linear work session start` y pega tu clave de Linear. |
| `authentication_error` (código de salida 4) después de haber funcionado | La clave se revocó en Linear. Crea una nueva en **Settings → Account → Security & access** de Linear y vuelve a ejecutar `linear work session start`. |
| Linear rechaza una escritura, pero `linear` no | La clave solo tiene acceso **Read**, o está limitada a otros equipos. Crea una clave con acceso **Write** para el equipo. |
| `permission_error` (código de salida 5) | Los permisos del perfil o `WCLINEAR_READ_ONLY` detienen el comando, y el mensaje nombra la clave. Mira los [permisos](./permissions.md). |
| Se rechaza asignar una incidencia a un compañero | `issues.assign-others` está en `deny` hasta que lo permitas. Mira los [permisos](./permissions.md). |
| Falta una incidencia o está desactualizada | Ejecuta `linear work sync`. Una sincronización que se detuvo antes de tiempo lo dice, y la siguiente continúa. |
| Una incidencia borrada en Linear sigue en la lista | La comprobación diaria de incidencias borradas aún no se ha ejecutado. La respuesta de `sync` dice cuándo será la próxima. |
| El aviso `source.deletions-unchecked` | La clave no puede leer el registro de auditoría del espacio de trabajo, así que los documentos movidos a la papelera se quedan. `linear work sync --rescan` los quita. |
| No hay documentos de Linear | Elige primero los proyectos: `linear work folders add linear:all` y luego `linear work sync`. |
| `rate_limited` (código de salida 8) | Linear pidió ir más despacio. Espera un minuto y vuelve a ejecutar el comando. |
| El archivo de ajustes no se lee | `doctor` enumera cada problema del archivo en `config.issues`. Ejecuta el `config unset` que indica para cada uno, o corrige el archivo a mano. |
| `doctor` muestra `files.problems` | Otros usuarios del ordenador pueden leer `config.json` o entrar en su carpeta. Ejecuta cada `chmod` que `doctor` imprime después de "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |

¿Sigues atascado? Pregunta en [Discord](https://discord.gg/DebENqbRrJ) o abre una incidencia en
[el repositorio](https://github.com/WireCatLabs/linear-cli/issues). `linear doctor reports create` escribe un informe
del problema que puedes adjuntar, y `linear doctor reports show` te muestra antes lo que contiene. Nunca pegues una
clave, una contraseña ni contenido privado en una petición de ayuda.
