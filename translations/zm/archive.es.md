---
title: "Archivo local"
---

Mantén cada reunión consultable en tu equipo y conserva las propias grabaciones después de que Zoom las borre. Zoom
guarda las grabaciones y transcripciones en la nube solo mientras lo permite la retención de la cuenta, así que una
copia aquí es lo que deja a tu agente leer las llamadas del año pasado.

Tú eliges qué conservar: el texto de las reuniones que organizas, los archivos de transcripción que ya tienes o el
audio y el vídeo. El texto de las reuniones entra en el almacén local, donde la búsqueda lo encuentra. Una copia de
grabaciones es una carpeta de archivos y solo se puede buscar después de importar sus transcripciones.

**En esta página:**

1. [Elige qué conservar](#choose-what-to-keep)
2. [Dónde se guardan las reuniones](#where-meetings-are-stored)
3. [Sincroniza las reuniones que organizas](#pull-hosted-meetings)
4. [Transcripciones descargadas](#downloaded-transcripts)
5. [Observar nuevas reuniones](#watch-for-new-meetings)
6. [Archivar grabaciones en la nube](#archive-cloud-recordings)
7. [Bloqueos y recuperación](#locks-and-recovery)
8. [Copias diarias](#daily-backups)
9. [Leer e importar transcripciones archivadas](#read-and-import-archived-transcripts)
10. [Transcribir audio local](#transcribe-local-audio)

## Elige qué conservar

| Fuente disponible | Uso | Comprobación |
|---|---|---|
| Reuniones del anfitrión accesibles para la app | `zm personal meetings sync --lookback-days 7` | Lista, una transcripción y partes ausentes |
| Archivos VTT descargados | `zm personal meetings import ./downloaded-transcripts` | Fecha/título frente al original |
| Grabaciones en la nube | Lista o descarga | Manifiesto del destino y sumas |
| VTT archivados para búsqueda | Importación del archivo | Recibo y búsqueda del texto guardado |

Para la API, conecta la app con [los permisos de la tarea](./zoom-app.md#add-archive-or-management-access).
La importación y la inspección local no requieren login. Empieza por una reunión antes de configurar
obtención repetida o copia diaria.

## Dónde se guardan las reuniones

Las reuniones sincronizadas e importadas van a `wirecat.db`, el almacén local que comparten las demás herramientas
de WireCat, así que una sola búsqueda cubre tus reuniones, chats y correo. `MESSAGING_STORE` apunta zm a otro archivo.
Un `messages.db` antiguo y sus archivos `-wal` y `-shm` se quedan donde están. El acceso, las descargas de grabaciones
y los cambios en reuniones de Zoom no usan el almacén. Las grabaciones se descargan en la carpeta que indicas y no se
pueden buscar hasta que [las importes](#read-and-import-archived-transcripts).

Elige un [perfil local](./sessions.md#select-a-local-profile) antes de importar o sincronizar.

<a id="pull-hosted-meetings" />

## Sincroniza las reuniones que organizas

Selecciona la API, sincroniza un periodo reciente y comprueba el resultado:

```sh
zm config set source api
zm personal meetings sync --lookback-days 7
zm personal meetings list --json
zm personal meetings transcript 1 --json
```

Usa un ID de la lista en lugar de `1`. `zm personal meetings sync` obtiene reuniones del anfitrión y participantes, transcripciones
 y resúmenes disponibles. No crea texto ausente. Comprueba [generación y retención](./zoom-app.md#before-your-first-zm-meetings-sync)
si falta la transcripción.

`meetings sync --lookback-days 7` revisa siete días; `meetings sync --since-time 2026-10-01` recupera transcripciones tardías
anteriores. El cursor no garantiza esa revisión. Ejecuta una sola sincronización a la vez para la misma cuenta,
para que dos sincronizaciones no creen los mismos eventos. Una reunión fallida no cambia el cursor y la siguiente
sincronización puede reintentarla.

## Transcripciones descargadas

Si solo asististe, pide un VTT al anfitrión o descárgalo si tienes permiso. Asistir no garantiza acceso.
Pon el archivo directamente en la carpeta elegida y usa su fecha/hora/título, por ejemplo
`2026-10-01_1000_example-planning.vtt`. Renombrarlo no cambia su contenido.

```sh
zm config set files.timezone Europe/Madrid
zm personal meetings import ./downloaded-transcripts
zm personal meetings list --json
```

La fuente lee archivos `.vtt` y `.txt` dentro de una carpeta y en las carpetas que están directamente dentro de ella.
En la propia carpeta, cada `.vtt` debe tener un nombre del que zm pueda sacar la fecha; un nivel más abajo, los demás
archivos se dejan como están.

Los nombres propios de Zoom no hay que cambiarlos:

- La transcripción de una grabación en la nube, tal como la descarga el portal web de Zoom: `GMT20250314-101500_Recording.transcript.vtt`.
  La marca es el inicio de la grabación en UTC, al segundo, diga lo que diga `files.timezone`. El nombre no lleva tema,
  así que el título es el nombre de la carpeta donde está el archivo, o `Zoom recording` en la raíz de la carpeta de
  importación; una descarga más antigua con un tema recortado en lugar de `Recording` conserva ese tema. Los subtítulos
  `.cc.vtt` de la misma grabación son la misma reunión y solo se leen si no hay transcripción, que tiene los nombres de
  los oradores. El archivo del chat (`…_RecordingnewChat.txt`) no es una transcripción y se omite.
- Un `.vtt` en una carpeta que la aplicación de escritorio de Zoom llama `2025-03-14 10.15.00 Topic`: la hora de la carpeta es el inicio,
  leída en `files.timezone`, y su tema es el título.

La ayuda de Zoom describe los tipos de archivo
(["Understanding recording file formats"](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064394)), pero no estos
patrones de nombre; son los que escriben las descargas y la aplicación de escritorio de Zoom.

Tus propios nombres usan
`YYYY-MM-DD_HHMM_topic-slug.vtt` o `.txt`. Un `.txt` es la forma que escribía zoom-searcher: una cabecera
(`Встреча:` título, `Дата:` inicio, `Zoom ID:`, `Говорят:` oradores) y después líneas `[hh:mm:ss] Speaker: text`. Su
título sustituye al del nombre del archivo; su hora (como la del nombre) es cuando terminó la grabación, así que el
inicio es esa hora menos el desplazamiento de la última línea, su ID de reunión de Zoom pasa a ser la clave de la
serie y sus oradores pasan a ser participantes solo de esa reunión, con el nombre como clave, nunca una misma persona
entre reuniones. Un `.txt` y un `.vtt` con el mismo nombre son una reunión, y se lee el `.txt`. El ID deriva del
momento y tema normalizado; no hay UUID de Zoom. Los participantes de un `.vtt` quedan desconocidos: los nombres de
hablantes se conservan sin adivinar identidades. `zm personal meetings import` nombra la zona en que leyó las horas
de los archivos (`timezone`), y `zm personal meetings import --help` la muestra antes de ejecutar. Comprueba fecha,
título y texto antes de vincular proyectos o personas.

La hora del nombre de un archivo se lee en la zona de este ordenador. `files.timezone` elige la zona IANA usada en
los nombres cuando es distinta, como `Europe/Madrid`; el almacenamiento sigue en UTC. Horas ambiguas o inexistentes
se rechazan. Contenidos distintos de una clave normalizada dan error:
resuelve el conflicto antes de repetir. Un nombre inválido falla explícitamente, sin importar
parte de la carpeta en silencio.

## Observar nuevas reuniones

`zm personal watch api --lookback-days 7 --jsonl` repite descargas. `zm personal watch files [folder]` observa una
carpeta de transcripciones; si falta, usa `files.folder`. Sin ambos argumentos se aplica el origen
configurado. La API necesita red y admite `--since-time` y solapamiento de 0–31 días. Tras guardar el cursor se usa este con el solapamiento; fallos retienen
la primera frontera. El solapamiento se resta también del primer `--since-time`.
`--pause` es la pausa entre ciclos. Perfil, origen, ajustes y cliente OAuth se capturan al
inicio; reinicia tras cambiarlos. Los ciclos no se superponen y cierran la base antes de confirmar.
Detén con Ctrl-C.

Para una carpeta:

```sh
zm personal watch files ./downloaded-transcripts --pause 10s --jsonl
```

Cada ciclo revisa de nuevo los archivos, incluidas correcciones antiguas, importa en serie, cierra
la base y espera que se vacíe la salida. Intervalos de un segundo a un día. Funciona en primer plano
hasta Ctrl-C. Sin terminal necesita `--jsonl`, no `--json`. Elige un perfil antes de empezar.

Cancelar durante el cierre da hasta un segundo para entregar la confirmación completa. Una tubería
bloqueada detiene esa entrega y no empieza otro ciclo.

## Archivar grabaciones en la nube

`zm` guarda vídeo, audio, transcripciones y chat disponibles. Elige reunión y destino:

```sh
zm personal recordings list --since-time 2026-10-01 --until-time 2026-10-10 --json
zm personal recordings show aBcD1234EfGh5678IjKl9w== --json
zm personal recordings download aBcD1234EfGh5678IjKl9w== --output-dir ./zoom-archive --json
zm personal recordings archive check ./zoom-archive --offline --json
```

Usa un UUID de la lista de grabaciones en lugar del inventado, no un ID local o número de reunión
Zoom. El recibo identifica archivos guardados y no disponibles. La verificación compara archivos con
su manifiesto; no demuestra que Zoom tuviera todas las grabaciones. Si la lista está vacía, comprueba
datos, cuenta anfitriona, disponibilidad y permisos antes de ampliar el periodo. Sin `--until-time` la lista termina
hoy en la zona del ordenador, o en `--timezone`, y `meta.timezone` nombra esa zona.

Para historial por meses:

```sh
zm personal recordings download --since-time 2026-01-01 --until-time 2026-10-10 --output-dir ./zoom-archive --jsonl
```

Las fechas deben estar ordenadas y abarcar como máximo diez años. Se hacen peticiones mensuales,
se deduplican UUID y se descarga en serie. Cada registro item de JSONL confirma una reunión; resultados y archivos
anteriores permanecen si falla otra. Repite un período para descubrir archivos nuevos. Con perfil
se guarda progreso y registros pendientes. `--recheck-since-time YYYY-MM-DD` revisa fechas recientes,
`--checkpoint` elige su archivo, `--max-pages` y `--max-entries` limitan descubrimiento.
Usa `--jsonl` para recibir confirmaciones conforme termina cada descarga, o `--json` para una lista
acotada que se devuelve al terminar todo el intervalo. Una tubería recibe JSON por defecto. Si falla una
ejecución agregada, no imprime JSON parcial; los archivos completos y los puntos de control duraderos se
conservan para el siguiente intento. No se puede combinar un ID de reunión con las opciones de intervalo;
`--file-ids` solo sirve para una reunión.

Los puntos de control confirman operaciones anteriores, no integridad actual ni acceso a todas
las grabaciones. Comprueba archivos con `recordings archive check`. `--no-resume` examina de
nuevo todo el período sin progreso persistente.

Las listas aceptan hasta 31 días. La descarga escribe en disco sin cargar el vídeo completo.
El límite es 20 GiB por archivo, ajustable con `--max-bytes`. `--file-ids` elige IDs separados por
comas. Solo guarda archivos completos descargables; otros se informan aparte. Permisos, retención
y funciones de cuenta limitan el acceso. Asistir a una reunión no garantiza acceso a su grabación.

Los manifiestos contienen metadatos, tamaños y SHA-256, sin URLs firmadas ni tokens. Repetir verifica
y omite archivos coincidentes. Si tamaño y fecha de modificación no cambian desde la última
verificación (`.zoom-verified.json`), no vuelve a calcular su hash. `recordings archive check` siempre
calcula el hash de todos. No sobrescribe: usa otro destino si no coinciden. Descargas y sincronización
actúan para el perfil nombrado primero (`zm personal recordings …`); el archivo pertenece a esa cuenta.
Se conservan partes verificadas y se reanuda solo con validador fuerte y rango coincidentes. Una
representación cambiada reinicia con seguridad. `--no-resume` usa partes temporales. Entradas completas permanecen tras errores posteriores.

## Bloqueos y recuperación

La inspección local no necesita acceso ni base. Se rechazan escritores simultáneos al destino.
Una descarga recupera por sí sola el bloqueo de un proceso terminado en este equipo.
Para los demás casos, inspecciona `recordings archive locks` y revisa `recordings archive recover`.
`--yes` quita bloqueos reconocidos de procesos terminados en este equipo; conserva activos, ajenos
y desconocidos. Solo elimina marcadores. La continuación recupera una publicación completa si
coinciden diario propio, parte verificada y archivo final; archivos ajenos quedan protegidos.

Si el archivado informa de que perdió el bloqueo de escritura o cambió su propietario, revisa
el destino y los registros de bloqueo antes de reintentar. Verifica las sumas de los archivos
completados: la limpieza puede fallar después de guardar archivos, aunque no se devuelva una
confirmación de descarga correcta.

## Copias diarias

Elige destino absoluto y zona del temporizador:

```sh
zm personal recordings schedule create --name daily --output-dir /home/AliceExample/zoom-archive --since-time 2026-01-01 --at 03:15 --timezone Europe/Madrid --json
zm personal recordings schedule list --offline --json
zm personal recordings schedule run daily --jsonl
zm personal recordings schedule disable daily --yes --json
```

Primero se muestra un plan. `--yes` instala un temporizador de usuario systemd en Linux; `--dry-run`
prevalece. La instalación automática solo admite Linux. El temporizador sigue IANA; el descubrimiento
usa UTC y revisa siete días por defecto. Necesita servicios de usuario systemd; los planes sirven
en otras plataformas. Guarda perfil, client ID público, destino y rutas de configuración y ejecución,
sin credenciales. Perfil y cliente deben seguir elegidos para ejecutar. El estado refleja la última
operación confirmada; lista y detalles no consultan el temporizador. Desactivar conserva trabajos y archivos.

## Leer e importar transcripciones archivadas

Los nombres usan hashes y las identidades quedan en manifiestos:

```sh
zm personal recordings archive transcript ./zoom-archive --offline --json
zm personal search recordings ./zoom-archive "example plan" --limit 100 --offline --json
```

Se verifica tamaño y SHA-256 de cada WebVTT antes de devolver pasajes. La búsqueda se detiene al
hallar un resultado adicional al límite y no lee archivos posteriores. No necesita acceso,
configuración ni base. La lectura de transcripciones acepta `--uuid` o `--file-ids` para elegir datos
y `--max-bytes` para ajustar el límite de 8 MiB por archivo; la búsqueda rechaza una transcripción mayor.
Busca texto normalizado por Unicode y minúsculas, sin nombres de hablantes. Límite 100, máximo 1000.
`has_more` indica otro resultado: amplía el límite o reduce la consulta. No hay
cursor. `--max-output-bytes` limita la salida; un fallo de verificación no da éxito.

Para importar al perfil:

```sh
zm personal recordings archive import ./zoom-archive --offline --jsonl
```

Verifica todos los VTT antes de abrir la base. Límites: 8 MiB por archivo, 64 MiB totales;
`--max-bytes` y `--max-total-bytes` los cambian. Elige `--uuid` o `--file-ids`. Añade cada reunión
atómicamente por UUID original, conservando otras transcripciones, resúmenes, participantes y cursor de sincronización.
Correcciones retienen revisiones; hashes idénticos son idempotentes. Sin inicio conocido solo se
añade a una reunión existente. Los recibos confirman reuniones disponibles o indican las ausentes,
y también pueden contar las reuniones creadas y las transcripciones insertadas, repetidas y sustituidas. Adiciones anteriores pueden quedar guardadas si falla otra.

## Transcribir audio local

Crea una transcripción independiente para una reunión guardada:

```sh
zm models download parakeet-v3
zm personal meetings transcribe 1 ./AliceExample.m4a --model parakeet-v3 --json
zm personal meetings transcribe 1 ./AliceExample.m4a --model parakeet-v3 --yes --json
```

El plan verifica el archivo y describe el componente sin abrirlo. `--yes` reconoce con uno local
instalado y añade atómicamente el resultado; `--dry-run` prevalece. La transcripción nunca descarga un
componente: `zm models list kind:audio` muestra los modelos que conoce esta versión y `zm models download <model>`
descarga uno a la carpeta que comparten todas las CLI de WireCat, comprobando el sha256 de cada archivo; ejecútalo
de nuevo para reparar un modelo cuyos archivos son de otra versión. Un PCM16 WAV mono o estéreo a 16 o 48 kHz se
lee tal cual; cualquier otra cosa (las grabaciones MP4 y M4A de Zoom, otro audio y vídeo) la decodifica antes el
`ffmpeg` instalado en este ordenador, en una carpeta temporal privada que se borra después. El mismo archivo
siempre da el mismo audio, así que transcribirlo de nuevo es una repetición. `--models-dir` elige un directorio
absoluto. Limita bytes, duración, segmentos y texto con `--max-bytes`, `--max-duration`, `--max-segments`
y `--max-text-bytes`. Las marcas de tiempo indican ventanas de hasta 30 segundos; hablantes desconocidos.
Se conservan fuentes del proveedor e historial; el recibo muestra cifras y procedencia.

### Tu propio servicio de transcripción

Puedes enviar el audio a tu propio servicio de transcripción compatible con OpenAI en lugar de un componente local: para
todas las herramientas de WireCat a la vez con `wcat models speech set openai [--base-url <url>] [--model <model>]`, o
para un perfil. El ajuste propio del perfil gana al compartido:

```sh
zm personal config set transcribe_engine openai
zm personal config set transcribe_model gpt-transcribe          # optional; gpt-transcribe when unset
zm personal config set transcribe_url https://speech.example.com/v1   # optional; your own service's address
wcat models ai keys set https://speech.example.com              # its key, once, in the system keyring
zm personal meetings transcribe 1 ./AliceExample.m4a --yes --json
```

El servicio es el `transcribe_url` del perfil si está definido (https, o http solo en este ordenador), si no la dirección
del ajuste de voz compartido, si no la del modelo de IA compartido de WireCat cuando es compatible con OpenAI, y si no
la del propio OpenAI. La clave es la guardada para esa dirección: `wcat models ai keys set <address>` la guarda y deja el
modelo de IA compartido como está. Un servicio en este ordenador no necesita clave. Solo tú cambias estos ajustes: un
agente que lo intenta, por `zm mcp` o en una terminal, recibe un rechazo. `--model` no hace falta. La vista previa no
envía nada; con `--yes`, cada ventana de 30 segundos va en una petición, y la ejecución dice adónde en stderr antes de la
primera. Si falla, el error nombra la reunión, el servicio, la causa y el comando que lo arregla: una clave rechazada
nombra `wcat models ai keys set <address>`, sin saldo o un fragmento demasiado grande nombran
`zm personal config set transcribe_engine local`. `--offline`, `ZM_READ_ONLY=1` y el modo solo local de WireCat lo
rechazan. `config set transcribe_engine local` vuelve a este ordenador.

El reconocimiento necesita un componente de voz compatible instalado, salvo que el perfil use su propio servicio; no se
presupone que exista.
Una grabación que no es un WAV listo necesita `ffmpeg` en `PATH`; zm no lo instala. Tras aplicar,
abre `meetings transcript` y revisa palabras y ventanas de tiempo antes de usarlo como evidencia.
Continúa con [búsqueda y citas](./search.md).
