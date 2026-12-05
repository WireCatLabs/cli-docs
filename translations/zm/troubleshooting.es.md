---
title: "Solución de problemas"
---

Vuelve a tus reuniones cuando el login se queda atascado después de aprobar en el navegador, falta una reunión o una
transcripción, o una descarga se detuvo. Cada caso de aquí tiene una comprobación y una solución.

Busca tu síntoma, haz la corrección más pequeña y repite la comprobación que indica. Conserva los archivos de grabación
ya descargados y mira la reunión en Zoom antes de repetir un cambio cuyo resultado fue incierto.

**En esta página:**

1. [Acceso](#login)
2. [Configuración](#configuration)
3. [Respuestas de Zoom](#zoom-replies)
4. [Reuniones o transcripciones ausentes](#missing-meetings-or-transcripts)
5. [Archivos](#archives)
6. [Un cambio de reunión puede no haberse aplicado](#remote-meeting-changes)

## Acceso

### Aprobé en el navegador, pero el terminal espera

El navegador aprobó la app, pero el retorno no llegó al proceso. Inicia otro login con
`zm personal session start --answer-stdin`, aprueba de nuevo, copia la URL completa de retorno del navegador, pégala
en **ese mismo terminal** y pulsa Enter. Debe informar `signed_in: true` y devolver el indicador.
Un retorno de un intento anterior no completa uno nuevo.

Un navegador en otro dispositivo o un terminal remoto puede impedir el retorno automático.
[Sesiones](./sessions.md#finish-the-browser-callback) explica la finalización y el límite de cinco minutos.

### Zoom muestra "Invalid redirect"

Abre el entorno Development o Production elegido. **OAuth Redirect URL** y **OAuth Allow Lists**
deben contener `https://wirecat.dev/zoom-callback`; activa **Use Public Client OAuth**. Copia el
**Public Client ID**, configúralo y repite. El Client ID normal es distinto. El manifiesto inicial
no activa ese modo ni permisos. Sigue [la lista completa](./zoom-app.md#create-your-own-app) y
comprueba que el terminal termine.

### El navegador no se abre

El login siempre imprime su URL como `Open Zoom sign-in: …`. Abre esa URL en cualquier navegador de este equipo
mientras el login espera. No reutilices una URL antigua. `--no-browser` omite el navegador y solo imprime la URL.

### La app no está disponible o necesita aprobación

Comprueba si el usuario puede instalar la app. Una app en desarrollo no está disponible automáticamente
fuera de la cuenta del desarrollador. Pide acceso al dueño o administrador; crear otra no evita la
política de empresa. [Reutilizar una app](./zoom-app.md#use-an-app-you-already-created) muestra los ajustes.
Puedes importar VTT autorizados sin la API.

### El login dice que no pudo llegar al almacén de contraseñas del sistema

El almacén de contraseñas del sistema está bloqueado, no se está ejecutando o no es accesible desde esta
sesión (una máquina sin escritorio, el shell de un agente, `ssh`). El login funciona igual: guarda los tokens
en `credentials.json` en la carpeta de configuración de zm, que solo tú puedes leer, y lo avisa
una vez. Para devolverlos, desbloquea el almacén y vuelve a ejecutar `session start` desde
una sesión de escritorio.

### Las órdenes terminan con "Zoom token request failed"

Cada solicitud de token registra su resultado en `~/.local/share/zoom-cli/runs/<date>/<run>/events.jsonl`
(la carpeta `runs` dentro de `ZM_STATE_DIR` cuando está definida). El registro contiene el estado HTTP,
si llegó un nuevo token de actualización, si se guardó en el llavero, un tiempo de espera agotado o
cancelación y el identificador del proceso. Nunca contiene el token. Dos registros cercanos con
identificadores de proceso distintos sugieren dos órdenes actualizando a la vez. Léelos con
`cat ~/.local/share/zoom-cli/runs/*/*/events.jsonl` y vuelve a ejecutar `zm personal session start`.
Una ejecución correcta se guarda 7 días y una fallida 30
([registro de ejecuciones](./configuration.md#run-log)).

### Falta un permiso necesario

El error indica el nombre exacto. El dueño lo añade en **Scopes** y guarda; el usuario repite
`zm personal session start`. Comprueba lo concedido con `zm personal session status --json` y repite la lectura. Los tokens
emitidos no adquieren permisos automáticamente. Archivo, detalles de reuniones de Zoom,
comprobaciones de sesión con Zoom y cambios de reuniones necesitan [permisos distintos](./zoom-app.md#add-archive-or-management-access).

## Configuración

Comprueba cliente, fuente y perfil con `zm config show`. Una configuración con problemas no impide
`--help`, `--version`, `zm config` ni `zm doctor`; los demás comandos se detienen en el primer problema y
explican cómo quitarlo. `zm doctor --json` enumera todos los problemas en `config.issues`, cada uno con su
`fix` cuando un comando puede quitarlo, y `zm config show` los muestra tras los ajustes que sí se cargan.
Cambiar la etiqueta no cambia el usuario.
Si terminal y MCP ven datos distintos, compara `ZM_CONFIG_DIR` y `MESSAGING_STORE`.

## Respuestas de Zoom

El fallo de red y la respuesta inválida se informan por separado. Comprueba conectividad y si usaste
`--offline` para una orden que necesita Zoom. Los diagnósticos omiten texto crudo del proveedor.
Al informar, conserva orden, código y permiso; excluye retornos OAuth, tokens y texto privado.

## Reuniones o transcripciones ausentes

| Síntoma | Diagnóstico y reparación | Resultado |
|---|---|---|
| No hay perfil o la lista está vacía (código de salida 3, «no stored meetings for the selected profile») | Elige perfil e importa o sincroniza; leer no registra cuentas | `zm personal meetings list --json` muestra sus reuniones |
| No hay reuniones recientes del anfitrión | Revisa usuario, API y fechas; usa un `--since-time` anterior | Compara fechas con ocurrencias esperadas |
| Reunión sin texto | Revisa generación/retención y permisos; una sincronización no puede recrear texto expirado o nunca guardado | Abre texto tras estar disponible y sincronizar otra vez |
| Falta una reunión organizada por otra persona | Sync no la obtiene: la API de Zoom solo enumera reuniones que programaste. Pide el VTT al anfitrión e impórtalo con `meetings import` | Comprueba fecha, título y texto |
| El texto llegó después de la primera sincronización | Repite `zm personal meetings sync --lookback-days 7` o un `--since-time` anterior | Abre el nuevo texto |
| Fallo parcial de sincronización | Corrige y repite; la ocurrencia fallida no avanza el cursor | Revisa recibo y lista |
| Nombre/hora de archivo inválido | Conserva el nombre propio de Zoom (`GMT…_Recording.transcript.vtt`) o usa `YYYY-MM-DD_HHMM_topic.vtt` y su zona; resuelve conflictos | Importación con fecha/título correctos |
| Búsqueda vacía | Comprueba texto, perfil y cobertura del índice | Abre un pasaje conocido y comprueba su disponibilidad |

Ejecuta una sola sincronización a la vez por cuenta. Consulta [ajustes de texto](./zoom-app.md#before-your-first-zm-meetings-sync),
[importación](./archive.md#downloaded-transcripts) y [cobertura](./search.md#start-with-a-question).

## Archivos

- **No hay archivos disponibles:** revisa fechas, anfitrión, grabación y permisos. Transcripción y
  grabación en la nube son fuentes distintas.
- **Un bloqueo quedó tras un fallo:** inspecciona `recordings archive locks`, previsualiza
  `recordings archive recover` y añade `--yes` solo para bloqueos reconocidos de procesos muertos.
  Los activos o ajenos se conservan. Consulta [recuperación](./archive.md#locks-and-recovery).
- **La suma difiere:** conserva archivos y elige otro destino; no se sobrescriben conflictos.
  Verifica después el archivo.
- **Descarga interrumpida:** repite con el mismo perfil/destino para continuación verificada compatible.
  El punto de control conserva progreso, no demuestra integridad; verifica los archivos terminados.

<a id="remote-meeting-changes" />

## Un cambio de reunión puede no haberse aplicado

El código de salida 14 indica una escritura enviada con resultado incierto. Mira la reunión en Zoom
antes de repetir el cambio; la CLI nunca reintenta automáticamente las escrituras remotas. Tras resolver el síntoma, repite la lectura
mínima pertinente y vuelve a [tu tarea](./usage.md).
