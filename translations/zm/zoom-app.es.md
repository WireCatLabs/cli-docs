---
title: "Conectar una app de Zoom"
---

Conecta `zm` a tu cuenta de Zoom mediante una app de Zoom tuya o de tu equipo. Zoom solo entrega reuniones a una app
que la cuenta aprobó, así que este paso único es lo que deja a tu agente leer tus reuniones. ¿Ya tienes archivos de
transcripción? Puedes [importarlos](./installation.md#import-without-a-zoom-app) sin una app.

Al final tienes el Public Client ID de la app, su dirección de retorno y sus permisos, listos para el primer inicio de
sesión. No hay que descargar un archivo de credenciales ni crear otro cliente OAuth: activas Public Client OAuth dentro
de la app y copias el ID que muestra. La app no añade ningún bot a tus reuniones y no graba nada por sí misma.
`zm app` muestra los mismos valores como una lista breve de comprobación (`zm app --json` para un programa).

**En esta página:**

1. [Usa una app que ya creaste](#use-an-app-you-already-created)
2. [Crea tu propia app](#create-your-own-app)
3. [Crear desde el manifiesto](#create-it-from-the-manifest)
4. [Permisos para reuniones del anfitrión](#permissions-for-hosted-meetings)
5. [Añadir archivo o gestión](#add-archive-or-management-access)
6. [Antes del primer `zm meetings sync`](#before-your-first-zm-meetings-sync)
7. [Cuenta gestionada por tu empresa](#if-your-company-manages-your-zoom-account)

## Usa una app que ya creaste

1. Entra en [Zoom App Marketplace](https://marketplace.zoom.us/) y abre **Developer → Created apps**.
   Selecciona la app existente sin crear otra copia.
2. Elige **Development** para una app en desarrollo o **Production** para una distribuida.
   Credenciales y ajustes OAuth pertenecen a ese entorno.
3. En **Basic Information → App Credentials**, activa **Use Public Client OAuth** y copia
   **Public Client ID**. También pueden aparecer Client ID y Client Secret normales; `zm` no los usa.
4. Comprueba retorno, lista de URLs y [permisos necesarios](#what-the-manifest-asks-for) de abajo.
5. Configura el ID e inicia otro login:

```sh
zm config set zoom.client_id AbCdEf123456
zm config set source api
zm personal session start
```

Usa tu propio Public Client ID en lugar de `AbCdEf123456`. Entra como el usuario cuyas reuniones quieres, revisa
los permisos y aprueba. Espera `signed_in: true` en el terminal. Si sigue esperando después de aprobar,
[completa el retorno](./sessions.md#finish-the-browser-callback).

zm no tiene una app de Zoom propia: usa tu propia General app o una app de equipo. `zm doctor --json` muestra cuál
está definida en `oauth_client`.

En lugar del ajuste, puedes pasar el ID una vez con `zm personal session start --client-id AbCdEf123456`
(un inicio de sesión correcto lo guarda como `zoom.client_id`) o fijar `ZM_ZOOM_CLIENT_ID`, que tiene prioridad sobre
el ajuste. Consulta [qué app usa zm](./configuration.md#which-zoom-app-zm-uses).

<a id="use-a-wirecat-or-team-app" />

### Usa una app de equipo

Si un compañero creó una app y la compartió con tu cuenta de Zoom, usa su **Public Client ID** con
los comandos anteriores. El compañero mantiene las direcciones de retorno y los permisos solicitados;
tú autorizas tu propia cuenta. Confirma el acceso con él; puede hacer falta la aprobación de un administrador.
Un enlace de autorización de Marketplace por sí solo no configura zm: inicia `zm personal session start`
para crear el retorno y la clave de verificación del intento. Si no puedes autorizar la app de equipo,
crea la tuya siguiendo los pasos siguientes.

## Crea tu propia app

1. Entra en [Zoom App Marketplace](https://marketplace.zoom.us/). Abre **Developer** y, en
   **Created apps**, elige **Develop → Build an app**, **General app** y **Create**.
   Si no aparece Developer, pide al administrador el rol de desarrollador.
2. Ponle un nombre, por ejemplo **My meeting archive**, y elige **User-managed**. Cada usuario
   autoriza sus datos. Server-to-Server OAuth es otro tipo que no corresponde al login de esta herramienta.
3. Para la configuración inicial usa **Development**. En **Basic Information → App Credentials**,
   activa **Use Public Client OAuth** y copia **Public Client ID**.
4. En **OAuth Information** completa los dos campos siguientes y guarda/continúa:

| Campo | Valor |
|---|---|
| OAuth Redirect URL | `https://wirecat.dev/zoom-callback` |
| OAuth Allow Lists | `https://wirecat.dev/zoom-callback` |

Usa la URL exacta sin barra adicional al final. `zm` envía ese retorno; otro requiere cambiar el
código, no un ajuste. Zoom también admite retornos locales para clientes públicos compatibles,
pero esta herramienta envía la URL indicada.

5. Abre **Scopes → Add Scopes**, busca cada nombre de la tabla, selecciona los permisos de usuario
   y guarda. Explica su uso si Zoom pide una descripción. Añade grabación o escritura solo para esas tareas.
6. Revisa **Local Test**, instalación y aprobación requerida. **Add App Now** puede autorizar la
   app en desarrollo, pero vuelve al terminal y ejecuta `zm personal session start` para establecer la sesión.
   Distribuirla a otras cuentas tiene otro proceso de revisión de Zoom.
7. Vuelve al [primer uso](./installation.md#first-run) con el Public Client ID.

Las guías oficiales de [creación](https://developers.zoom.us/docs/integrations/create/),
[ajustes OAuth](https://developers.zoom.us/docs/build-flow/basic-info/oauth-info/) y
[Public Client OAuth](https://developers.zoom.us/docs/integrations/oauth/#get-your-public-client-id)
explican los campos del Marketplace.

## Crear desde el manifiesto

El [manifiesto inicial opcional](https://github.com/WireCatLabs/zoom-cli/blob/main/docs/zoom-app.json)
es una plantilla para crear la app, no un archivo de credenciales. Contiene URLs de retorno y funciones internas desactivadas. Si Marketplace permite crear desde un
manifiesto, guarda el JSON e impórtalo al crear la General app.

**El manifiesto no incluye permisos ni activa Public Client OAuth.** Completa los pasos 3–6 a mano
tras importarlo. Importar correctamente no significa estar listo para `zm personal session start`. La creación manual
es la ruta completa cuando no hay opción de importar.

<a id="what-the-manifest-asks-for" />

## Permisos para reuniones del anfitrión

Añade estos permisos manualmente para obtener reuniones del anfitrión. Un scope es un permiso
nombrado: autoriza una llamada API, pero no garantiza que existan los datos solicitados.

| Permiso | Uso |
|---|---|
| `meeting:read:list_meetings` | Encontrar reuniones propias y posibles series programadas |
| `meeting:read:list_past_instances` | Encontrar la ocurrencia realizada de cada reunión listada, recurrente o no |
| `cloud_recording:read:meeting_transcript` | Transcripción disponible |
| `meeting:read:list_past_participants` | Participantes y sesiones de entrada/salida |
| `meeting:read:summary` | Resumen disponible de Zoom AI |

Configura los cinco para `zm personal meetings sync`: la obtención lee esas partes aunque falte texto o resumen.
El plan, ajustes del anfitrión y retención determinan qué existe. Para listar series con
`meetings scheduled` basta su permiso de lista. Verificar una serie elegida mediante preparación
también requiere `meeting:read:meeting`, indicado abajo.

## Añadir archivo o gestión

El dueño añade el permiso en **Scopes** y guarda; el usuario repite `zm personal session start`. Los tokens ya
emitidos no ganan permisos automáticamente. Comprueba lo realmente concedido con
`zm personal session status --json`.

| Permiso | Función |
|---|---|
| `cloud_recording:read:list_user_recordings` | Descubrir grabaciones |
| `cloud_recording:read:list_recording_files` | Inspeccionar y descargar archivos; guardar el chat de la reunión al sincronizar |
| `user:read:user` | Verificar sesión remota con `zm personal session status --check` |
| `meeting:read:meeting` | Ver detalles remotos y preparar una serie elegida con contexto guardado |
| `meeting:read:invitation` | Leer invitación |
| `meeting:read:past_meeting` | Volver a leer desde Zoom una reunión ya celebrada con `meetings show` |
| `meeting:write:meeting` | Crear una reunión en Zoom |
| `meeting:update:meeting` | Actualizar una reunión en Zoom |
| `meeting:delete:meeting` | Cancelar una reunión en Zoom |
| `team_chat:read:list_contacts` | Listar tus contactos de la empresa y externos con `contacts list` |
| `team_chat:read:contact` | Mostrar un contacto y sus teléfonos con `contacts show` |
| `agentic_search:read:search` | Buscar en directo en chat, documentos y reuniones con `zm personal zoom search` |

Archivar no requiere permisos de escritura de reuniones. Los cambios muestran un plan;
`--yes` aplica una solicitud. Tras concederlos, sigue con [archivo de grabaciones](./archive.md#archive-cloud-recordings)
o [gestión de reuniones](./meeting-management.md).

<a id="before-your-first-zm-pull" />

## Antes del primer `zm meetings sync`

La transcripción debe haberse generado y retenido en Zoom. En ajustes web busca **Meeting → In Meeting
(Advanced) → Meeting transcript** y activa generación/retención necesarias. El administrador puede
bloquearlas. Cuentas existentes también pueden mostrar **Allow hosts to retain transcripts** para
texto de resúmenes. Consulta [ajustes de Zoom](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0085675)
para requisitos de plan y permisos.

Para transcribir audio de grabaciones, revisa los ajustes separados de grabación en la nube.
Grabación, subtítulos en directo y transcripción retenida son resultados distintos. Activar un ajuste
hoy no recrea texto nunca guardado o expirado.

La API lee reuniones del anfitrión autenticado. Si solo asististe, pide el texto al anfitrión o
 descárgalo si tienes permiso, y [importa el VTT](./archive.md#downloaded-transcripts). Asistir no garantiza descarga.

## Cuenta gestionada por tu empresa

Pide al administrador creación/instalación y los permisos necesarios. Si no se autoriza la API,
puedes importar archivos permitidos sin app. Tras conectar, [sincroniza tu primera semana](./installation.md#first-run)
y comprueba qué reuniones y textos llegaron.
