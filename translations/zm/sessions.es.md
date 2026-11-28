---
title: "Acceso, sesiones y perfiles"
---

Inicia sesión una vez en la cuenta de Zoom correcta y mantén sus reuniones separadas de las de cualquier otra cuenta.
El inicio de sesión se queda en este equipo, así que los comandos siguientes y tu agente llegan a Zoom sin volver a
preguntarte.

Cada cuenta de Zoom tiene un perfil: un nombre corto como `personal` o `work`, con el que empieza cada comando. El
nombre es solo una etiqueta, así que cambiar el nombre de un perfil nunca inicia sesión como otro usuario de Zoom.

**En esta página:**

1. [Conectar la cuenta](#log-in)
2. [Completa el retorno del navegador](#finish-the-browser-callback)
3. [Comprobar la sesión](#check-the-session)
4. [Elegir un perfil local](#select-a-local-profile)
5. [Retirar el acceso](#remove-access)

## Conectar la cuenta

Obtén el Public Client ID de [una app existente o nueva](./zoom-app.md). Inicia la conexión en un
terminal interactivo del ordenador que guardará la sesión, con tu propio ID en lugar del ejemplo:

```sh
zm config set zoom.client_id AbCdEf123456
zm personal session start
```

Si eres un agente: ejecuta `zm personal session start` en segundo plano (espera la aprobación hasta cinco minutos, y una
herramienta de shell no muestra nada hasta que el comando termina), lee la línea `Open Zoom sign-in:`
y la URL que la sigue, y da la URL a la persona como enlace. El navegador que la abra debe estar en este ordenador, porque el
retorno llega a un receptor de aquí. `--quiet` conserva la URL.

Se abre el navegador predeterminado. `--no-browser` solo imprime la URL. Zoom muestra los permisos solicitados;
entra en la cuenta correcta y aprueba. Los tokens se guardan en el almacén de contraseñas del sistema,
no en la configuración pública. Si ese almacén no está disponible, el inicio
de sesión los guarda en `credentials.json` en la carpeta de configuración de zm, que solo tú puedes leer, lo avisa una
vez en stderr; nunca pregunta. `--credential-storage file` elige el archivo
directamente. El almacén del sistema es más seguro, así que usa el archivo solo donde no funcione ningún llavero. El siguiente `session start` que llegue
al almacén devuelve allí los tokens.

Si `zm personal session status` muestra `state: missing` después de una actualización, vuelve a ejecutar `zm personal session start`.

## Completa el retorno del navegador

Deja el terminal abierto. Tras **Allow**, `https://wirecat.dev/zoom-callback` envía la respuesta al
receptor temporal del ordenador. Al recibirla correctamente, se cierra; la orden informa
`signed_in: true`, muestra los permisos concedidos y devuelve el indicador del terminal.

Si puede que el navegador no vuelva a este equipo, inicia la sesión con `--answer-stdin`:

1. Ejecuta `zm personal session start --answer-stdin`. Pide la dirección que muestra el navegador después de permitir
   el acceso.
2. Copia la URL completa de retorno del navegador y pégala en **ese mismo terminal** y pulsa Enter. No inicies
   otro proceso ni pegues el valor como una orden nueva del intérprete.
3. Si pasaron cinco minutos, repite la conexión y usa el nuevo retorno. Cada intento tiene su
   estado y clave de verificación; una respuesta antigua se rechaza.

Un navegador en otro dispositivo, un terminal remoto o restricciones de conexiones locales pueden
requerir el pegado manual. No publiques el retorno ni lo envíes a una conversación con un agente;
pertenece al intento activo. La conexión termina cuando el terminal la confirma.

## Comprobar la sesión

```sh
zm personal session status --json
```

Se comprueba el estado guardado sin contactar con Zoom ni renovar tokens. `state: saved` indica
credenciales guardadas, no validez remota. Los permisos devueltos muestran lo concedido. Para una
comprobación remota, añade `user:read:user`, autoriza otra vez y ejecuta:

```sh
zm personal session status --check --json
```

El error de permiso ausente indica su nombre. El dueño lo añade y guarda la app; el usuario repite
`zm personal session start`. Cambiar la configuración no amplía un token ya emitido.

Sin terminal, con `--no-input` o en CI, el inicio de sesión no abre navegador. Igualmente imprime la URL y espera el
retorno, y con `--json --answer-stdin` pide la dirección redirigida como una línea `needs`. El inicio de sesión no es
una herramienta MCP.

## Elegir un perfil local

```sh
zm personal meetings list
ZM_PROFILE=personal zm meetings list
```

La primera palabra es el perfil, como en `tg` y `max`; `ZM_PROFILE` dice lo mismo para toda una sesión de
shell. Un perfil es un acceso de Zoom y sus propias reuniones en la base. Nada elige uno por ti: sin perfil, un
comando que usa una cuenta falla con `validation_error` y enumera los perfiles de este ordenador en
`details.profiles`. Los nombres tienen 1–64 letras, dígitos, puntos, guiones bajos o guiones y empiezan por
letra o dígito; una palabra de comando como `meetings` no puede ser un perfil.

`zm <name> session start` inicia sesión en ese perfil y lo crea. En un ordenador sin ningún perfil, la primera
importación o sincronización también crea uno, así que una configuración solo con archivos no necesita acceso a Zoom.
Junto a otros perfiles, una importación o sincronización que nombra uno desconocido se rechaza antes de guardar nada
(`zm persnal meetings import …` falla y enumera los perfiles), así que una cuenta nueva empieza con su inicio de
sesión; `zm <name> config set permissions '{}'` también crea un perfil, para uno que solo importa archivos. Los
comandos de lectura solo buscan el perfil: sincroniza o importa primero para que `meetings list` pueda encontrarlo.

Para otro usuario de Zoom, crea un segundo perfil con `zm work session start` y elige a ese usuario en el
navegador. El acceso de cada perfil es su propia entrada del llavero del sistema: `oauth:zoom:<profile>` en el servicio
`zoom-cli`. Las versiones anteriores guardaban los accesos en `zoom-cli:<configuration directory>` como
`<client id>:<profile>`; la primera ejecución copia uno a la entrada nueva y deja el antiguo hasta `session end`.

`zm session list --json` lista los perfiles de este equipo y el estado del acceso guardado de cada uno (`saved`,
`missing`, o `unknown` cuando no se puede leer el llavero). No recibe perfil y no contacta con Zoom.
`zm <profile> session status` da `expires_at`, cuando caduca el token de acceso; una renovación lo aplaza.

`ZM_PROFILE_LOCK=personal` fija un proceso a un solo perfil: una primera palabra o un `ZM_PROFILE` que nombre
otro se rechaza con `permission_error`. Fíjalo donde se ejecuta un agente.

`MESSAGING_STORE` selecciona la base compartida. Usa la misma ruta en Zoom, `wcat`, `files` y MCP para conectar
reuniones con notas y proyectos. Importar archivos no avanza el cursor de sincronización; al cambiar de fuente puede
hacer falta un `--since-time` anterior explícito.

## Retirar el acceso

`zm <profile> session end` elimina de este equipo el acceso de ese perfil, también la entrada que hizo una versión
anterior, y conserva sus reuniones. No retira el acceso de la app en Zoom: para eso, elimina o revoca la app en la
gestión de apps de Zoom App Marketplace. Desinstalar `zm` no revoca permisos ni borra reuniones. Consulta [seguridad](./security.md) antes de
compartir datos con un agente.

Varios usuarios de Zoom en un mismo equipo son varios perfiles: cada uno tiene su propia entrada del llavero y sus propias reuniones.

Cuando la sesión y el perfil estén listos, [sincroniza o importa la primera reunión](./archive.md#pull-hosted-meetings).
