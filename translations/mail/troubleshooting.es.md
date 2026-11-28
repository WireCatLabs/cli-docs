---
title: "Cuando algo falla"
---

Una sincronización se detuvo, un inicio de sesión falló o se rechazó un comando. La mayoría de los arreglos lleva un
minuto: busca lo que ves, aplica el arreglo y vuelve a ejecutar tu comando. Si funciona, el arreglo sirvió.

`mail doctor` es la primera comprobación para cualquier problema. No lee el llavero y no usa la red.

**En esta página:**

1. [Instalación y ajustes](#setup-and-settings)
2. [Inicio de sesión y contraseña](#sign-in-and-password)
3. [Sincronización y correo que falta](#sync-and-missing-mail)
4. [Se rechazó un cambio o un envío](#a-change-or-a-send-was-refused)
5. [Si sigue sin funcionar](#if-it-still-does-not-work)

## Instalación y ajustes

| Lo que ves | Qué hacer |
| --- | --- |
| No se encuentra `mail` | Abre una terminal nueva y comprueba que la carpeta global de npm está en `PATH`. |
| "name a profile" | Pon el perfil primero, como en `mail personal folders list`, o define `MAIL_PROFILE`. |
| El archivo de ajustes no se lee | `doctor` lista cada problema del archivo en `config.issues`. Ejecuta el `config unset` que da cada uno, o corrige el archivo a mano. |
| `doctor` lista `files.problems` | Otros usuarios del ordenador pueden leer `config.json` o entrar en su carpeta. Ejecuta cada `chmod` que `doctor` imprime tras "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |

## Inicio de sesión y contraseña

| Lo que ves | Qué hacer |
| --- | --- |
| "no app password for profile" | Ejecuta `mail personal session start`, o define `MAIL_PASSWORD` para una ejecución. |
| "the mail server refused the login" | La contraseña de aplicación es incorrecta, o IMAP y las contraseñas de aplicación están desactivados. Los pasos de cada proveedor están en [preparar el buzón](./providers.md). Yandex además necesita de 2 a 3 horas tras crear una contraseña de aplicación nueva. Después ejecuta `session start` otra vez. |
| "could not reach the OS keyring" | El llavero está bloqueado o no hay ningún servicio de secretos en marcha. La contraseña se guardó en su lugar en un archivo privado (`credential_storage: "file"`). Desbloquea el llavero y ejecuta `session start` otra vez para devolverla allí. |
| "refused the OAuth token from this sign-in" | El inicio de sesión en el navegador funcionó, pero el servidor de correo rechazó el token nuevo. En Outlook.com, IMAP está desactivado por defecto: abre Settings (la rueda dentada), "Mail", "Forwarding and IMAP", activa "Let devices and apps use IMAP", pulsa "Save" y luego `session start` otra vez. En Microsoft 365, IMAP puede estar desactivado para el buzón; pregunta a un administrador. |
| "refused the OAuth token even after a refresh" | Se revocó el inicio de sesión (cambio de contraseña, sesiones cerradas o aplicación quitada). Ejecuta `mail personal session start` otra vez. |
| Microsoft dice que un administrador debe aprobar la aplicación, o `AADSTS90094` | Tu organización solo permite aplicaciones aprobadas. Pide a un administrador que dé el consentimiento ([enlace y pasos](./outlook.md#work-or-school-account-microsoft-365)) o que registre la aplicación propia de la organización ([pasos](./oauth-microsoft.md)) y te dé su id. |
| Gmail con OAuth deja de funcionar al cabo de una semana | La aplicación de Google sigue en Testing, donde Google cierra los inicios de sesión a los 7 días. Publícala ([pasos](./oauth-google.md#4-publish-the-app-production-without-verification)) y luego `session start` otra vez. `mail doctor` avisa desde el día 6. |

## Sincronización y correo que falta

| Lo que ves | Qué hacer |
| --- | --- |
| `sync` responde `state: partial` | Un buzón grande no cabe en una sola ejecución. Ejecuta otra vez el comando de `next`; el correo ya guardado se omite. `mail personal status` muestra hasta dónde llegó. |
| El servidor limita la cuenta (`rate_limited`) | El comando falla con «the mail server is limiting this account». Espera y ejecútalo otra vez. Cuando, en cambio, `sync` gastó su propio presupuesto de peticiones, no falla: responde `state: partial` con `stopped: "requests"`. Ejecútalo otra vez, o sube `--max-pages`. |
| Falta correo antiguo | `sync` lee los últimos 30 días. Ejecuta `mail personal config set sync_since 1y` y luego `sync` otra vez. |
| `doctor` lista `changes.unfinished` o `changes.expiring` | Una ejecución de cambios se detuvo a medias, o el correo que una ejecución movió a la papelera de Gmail está a pocos días de que la vacíen. Ejecuta el `messages restore --run … --yes` que imprime `doctor`, con el perfil de ese buzón, o ejecuta de nuevo el primer comando para terminarla. |

## Se rechazó un cambio o un envío

| Lo que ves | Qué hacer |
| --- | --- |
| Se rechaza una escritura | Lo impiden los permisos del perfil o `MAIL_READ_ONLY`; consulta [los ajustes](./configuration.md#permissions). |
| `confirmation_required` (código de salida 7) | Un borrado o un cambio de muchos mensajes espera una respuesta, y ninguna terminal puede darla. Ejecuta el comando otra vez con `--yes`, como muestra `next`. |
| Se rechaza el correo de un agente a otra persona | Por MCP un agente solo te escribe a ti hasta que tú mismo defines `permissions.messages.send.others`. |
| "Microsoft refused the OAuth login for sending" | Leer funciona pero enviar no: "Authenticated SMTP" está desactivado en el buzón de Microsoft 365, a menudo por los valores de seguridad predeterminados. Un administrador lo activa por buzón. |

## Si sigue sin funcionar

Abre una [issue en GitHub](https://github.com/WireCatLabs/mail-cli/issues) con el código de error, el comando que
ejecutaste y lo que muestra `mail doctor`. Nunca pegues en ella un token, una contraseña ni contenido privado.
