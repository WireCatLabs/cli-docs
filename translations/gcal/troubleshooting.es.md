---
title: "Cuando algo falla"
---

Un inicio de sesión falló, falta un calendario o se rechazó un comando. La mayoría de los arreglos lleva un minuto:
busca lo que ves, aplica el arreglo y vuelve a ejecutar tu comando. Si ahora responde sin error, el arreglo funcionó.

**En esta página:**

1. [Instalación y ajustes](#setup-and-settings)
2. [Sincronización y eventos que faltan](#sync-and-missing-events)
3. [Problemas al iniciar sesión](#sign-in-problems)
4. [Si sigue sin funcionar](#if-it-still-does-not-work)

## Instalación y ajustes

| Síntoma | Qué hacer |
| --- | --- |
| No sabes qué está configurado | Ejecuta `gcal doctor`. No lee ningún llavero ni usa la red. |
| No se encuentra `gcal` | Abre una terminal nueva y comprueba que la carpeta global de npm está en `PATH`. |
| "name a profile" | Pon el perfil primero, como en `gcal personal config show`, o define `GCAL_PROFILE`. |
| El archivo de ajustes no se puede leer | `doctor` muestra cada problema del archivo en `config.issues`. Ejecuta el `config unset` que indica cada uno o corrige el archivo a mano. |
| `doctor` muestra `files.problems` | Otros usuarios del ordenador pueden leer `config.json` o entrar en su carpeta. Ejecuta cada `chmod` que `doctor` imprime tras "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |
| `profile.wrong-account` o `profile.same-account` | Cada cuenta de Google tiene un solo perfil. Usa el perfil que ya tiene esa cuenta, o un nombre de perfil nuevo para una cuenta nueva. |
| `oauth.not-saved` | El archivo de sesión (`credentials.json` en la carpeta de configuración, que usan `--credential-storage file` y cualquier ejecución en la que falla el llavero) existe, pero no se puede leer como archivo de sesión. Apártalo e inicia sesión de nuevo. |
| Se rechaza una escritura | Lo impiden los permisos del perfil o `GCAL_READ_ONLY`; consulta los [ajustes](./configuration.md#permissions). |

## Sincronización y eventos que faltan

| Síntoma | Qué hacer |
| --- | --- |
| Falta un calendario compartido contigo | Al principio solo se sincronizan los calendarios que son tuyos. Ejecuta `gcal personal calendars list`, busca el id del calendario y luego `gcal personal calendars sync 3` con ese id. El siguiente `sync` copia sus eventos. |
| Falta un evento de hace más de un año o de más de tres meses por delante | La copia solo cubre ese periodo. Busca en el propio Google: `gcal personal search events --backend server quarterly review`. |
| La sincronización responde `state: "partial"` | Una primera sincronización grande continúa a lo largo de varias ejecuciones. Ejecuta el comando con el que termina la respuesta, el mismo `sync`, hasta que el estado deje de ser `partial`. No se pierde nada entre ejecuciones. |
| La sincronización responde `meta.complete: false` con un problema `sync.partial` | Un calendario o feed falló y los demás se guardaron. `hint` nombra los que fallaron. Vuelve a ejecutar `sync`; es seguro. |
| `calendars busy` muestra a una persona en `unknown` | Su calendario no está compartido contigo ni con tu organización, así que Google no muestra cuándo está ocupada. Pídele que lo comparta, o reserva con los huecos de los demás. |
| Un evento nuevo no aparece en `events list` | La lista lee la copia de tu ordenador. Ejecuta `gcal personal sync` y vuelve a listar. |

## Problemas al iniciar sesión

Aparecen mientras [creas tu propia aplicación de Google](./installation.md#make-your-own-google-app) e inicias sesión
con ella. Una fila que dice «en el navegador» es la página de Google; los demás textos son lo que imprime `gcal`.

| Síntoma | Causa y solución |
| --- | --- |
| `doctor` muestra `oauth_client.client: null` | `doctor` da el motivo: normalmente `GCAL_GOOGLE_CLIENT_SECRET` está definido sin `GCAL_GOOGLE_CLIENT_ID`. Define también el ID, o quita el secreto para que `gcal` inicie sesión con la aplicación de WireCat. Un perfil que ya inició sesión sigue funcionando: su sesión guarda su aplicación. |
| "your Google app has no secret here" | Indicaste tu propia aplicación con `--client-id`, `GCAL_GOOGLE_CLIENT_ID` o `google_client_id`, pero `GCAL_GOOGLE_CLIENT_SECRET` no está definido. Google rechaza una aplicación Desktop app sin su secreto: defínelo o pasa `--client-file`. |
| "the client file can be read by other users of this computer" | Ejecuta el `chmod 600` que indica el mensaje y luego `session start` otra vez. |
| "could not read a Desktop app OAuth client JSON from the client file" | El archivo no es de un cliente Desktop app. El archivo de un cliente **Web application** tiene otra forma. En Google Cloud Console, crea un cliente del tipo **Desktop app** ([paso 6](./installation.md#6-make-the-client-and-download-its-file)) y pasa su archivo. |
| Google muestra `redirect_uri_mismatch` en el navegador | `GCAL_GOOGLE_CLIENT_ID` es de un cliente Web application. `gcal` inicia sesión a través de una dirección local de tu ordenador, y eso solo lo permite un cliente Desktop app. Crea un cliente Desktop app y usa su ID y su secreto. |
| Google muestra `deleted_client` o `invalid_client` en el navegador, o dice que no encuentra el cliente | El cliente se eliminó o el ID del cliente es incorrecto. Google puede restaurar un cliente eliminado durante 30 días; si no, crea un cliente nuevo ([paso 6](./installation.md#6-make-the-client-and-download-its-file)). |
| "Google sign-in was refused (HTTP …)" justo después de permitir el acceso | Google rechazó el cliente cuando `gcal` pidió el inicio de sesión. Lo más habitual es que el secreto no corresponda al ID del cliente, por ejemplo después de añadir un secreto nuevo. Descarga el archivo con el secreto actual y pásalo de nuevo. |
| Google bloquea en el navegador el inicio de sesión porque la aplicación no está verificada o no tienes acceso, y `gcal` termina con "Google sign-in timed out" | La aplicación está en **Testing** y esta cuenta de Google no es usuario de prueba. Añádela en **Audience → Test users** ([paso 4](./installation.md#4-audience)) o publica la aplicación, y ejecuta `session start` de nuevo. |
| "Google sign-in was declined" | Elegiste **Cancel** en la página de Google. Ejecuta `session start` de nuevo y permite el acceso. |
| Google muestra una página «unverified app» | Tu propia aplicación no ha pasado la verificación de Google, que el uso personal no necesita. Usa el enlace de la página que lleva a la aplicación. Si Google rechaza en cambio la aplicación de WireCat, usa tu propia aplicación ([pasos](./installation.md#make-your-own-google-app)). |
| "Google did not grant read access to Calendar" (`oauth.scope-missing`) | La página de consentimiento de Google permite desmarcar Calendar. Ejecuta `session start` de nuevo y déjalo marcado. Con `--grant write`, "Google did not grant the write permission": deja marcado también el acceso a los eventos. |
| "the Google Meet API is turned off for this OAuth project" | El proyecto de tu aplicación tiene la API de Meet desactivada. [Actívala](https://console.cloud.google.com/apis/library/meet.googleapis.com), espera unos minutos y vuelve a ejecutar `meetings sync`. |
| "this profile signed in without access to Google Meet" (`oauth.scope-missing`, permiso `meetings`) | Ejecuta el `session start --grant …` que da el mensaje. También nombra los permisos que ya tiene el perfil, porque un nuevo inicio de sesión los sustituye. |
| "Google Meet has not finished the transcript yet" | Google hace la transcripción después de la llamada. `meetings sync` deja la llamada pendiente y la lee la próxima vez; no tienes que hacer nada. Si una llamada retiene la sincronización 25 días, su respuesta lo dice: Google borra la llamada 30 días después de que termine. |
| "the Google Calendar API is turned off for this OAuth project" | El inicio de sesión funcionó, pero la API de Calendar del proyecto está desactivada. [Activa la API](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com) en el proyecto de tu cliente, espera unos minutos y vuelve a ejecutar el comando. |
| "Google sign-in was refused (HTTP 400); run gcal personal session start again" (`oauth.expired`) una semana después de iniciar sesión | Tu aplicación está en **Testing**, donde un inicio de sesión termina 7 días después del consentimiento ([nota de Google](https://developers.google.com/identity/protocols/oauth2#expiration)). Ejecuta `session start` de nuevo. Para evitarlo, publica la aplicación: consulta el [paso 4](./installation.md#4-audience). |

## Si sigue sin funcionar

Ejecuta `gcal doctor` y guarda su respuesta, el código de error y el nombre del perfil, y luego
[abre una incidencia](https://github.com/WireCatLabs/gcal-cli/issues). Nunca pegues un token, una contraseña ni
contenido privado en una solicitud de soporte.
