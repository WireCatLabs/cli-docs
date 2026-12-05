---
title: "Seguridad"
---

Decide qué puede leer y cambiar tu agente antes de conectarlo, y sabe adónde va el texto de tus reuniones. El acceso
a Zoom, el almacenamiento en este equipo y el servicio de IA que lee una transcripción están separados: aprobar la
app de Zoom no envía ninguna transcripción a un servicio de IA.

Tu sesión de Zoom queda en el llavero del sistema, tus reuniones quedan en un archivo de este equipo y un agente
recibe solo lo que permiten los permisos del perfil.

**En esta página:**

1. [Credenciales](#credentials)
2. [Qué se envía por la red](#what-reaches-the-network)
3. [Qué queda en disco](#what-stays-on-disk)
4. [Qué pueden los agentes](#what-agents-can-do)

## Credenciales

- `zm` usa una app configurada con Public Client OAuth. Zoom puede mostrar su Client Secret,
  pero la herramienta no lo pide ni usa. Configura solo el Public Client ID.
- El login usa PKCE y comprueba el estado. La página estática
  [wirecat.dev/zoom-callback](https://wirecat.dev/zoom-callback) pasa el retorno a `zm`; no sirve
  sin la clave de verificación que queda en el equipo.
- Los tokens se guardan en el llavero del sistema, una entrada por perfil: servicio `zoom-cli`, cuenta
  `oauth:zoom:<profile>`. Si el llavero no está disponible, o con `session start --credential-storage file`, van a
  `credentials.json` en la carpeta de configuración de zm, que solo tú puedes leer, y zm lo avisa una vez en stderr.
  Nunca se escriben en `config.json`.
- Una ejecución con carpetas movidas (`ZM_CONFIG_DIR`, un `HOME` temporal) lee tu sesión, pero nunca la sustituye ni
  la borra. Su propia sesión va a una entrada temporal que su `session end` elimina.
- Solo se renueva una sesión a la vez en todos los procesos de zm, así que el temporizador del archivo y un agente
  nunca usan dos veces el mismo token de renovación.
- El receptor se cierra al completar, fallar o caducar el login.

## Qué se envía por la red

- API de Zoom para acceso, sincronización, grabaciones y cambios en reuniones de Zoom. `--offline` rechaza la red.
- Un endpoint remoto de vectores, solo al indicar `--base-url` ([búsqueda por significado](./topic-search.md)).
- Metadatos, ayuda, configuración y `recordings archive` funcionan sin conectar la cuenta.

## Qué queda en disco

- Reuniones en la base compartida (`wirecat.db`), salvo otra ruta en `MESSAGING_STORE`.
- Manifiestos con metadatos, tamaños y SHA-256, sin URLs de descarga firmadas ni tokens OAuth.
- Trabajos con perfil, client ID público, destino y rutas, sin credenciales.
- La salida diagnóstica omite el texto original de errores del proveedor.

## Qué pueden los agentes

- MCP ofrece comandos de lectura y escritura para el perfil de Zoom elegido. Los permisos limitan su
  ejecución: los comandos denegados siguen visibles con su disponibilidad actual y un motivo;
  `readonly` marca las escrituras como no disponibles. En MCP, `ask` permite la escritura solicitada sin
  preguntar en una terminal. Ajustes, instalación de skills, actualización y temporizadores necesitan
  `mcp.authority: allow` o `ask`; los permisos del perfil solo cambian desde la terminal.
  Consulta [MCP y skills](./mcp.md).
- La preparación opcional también puede leer cuentas de mensajes/correo y carpetas de documentos
  que [selecciones explícitamente para ese perfil](./configuration.md#select-communications-for-preparation).
  El permiso cubre toda la cuenta o carpeta; solo se resuelven y consultan los ID solicitados.
  Reinicia MCP tras cambiar o revocar selecciones. La preparación abre el almacén existente
  compatible en modo de solo lectura, sin migraciones ni mantenimiento del índice.
- La transcripción local usa un componente instalado en el equipo y no descarga ninguno. Con
  `transcribe_engine openai`, en el perfil o desde `wcat models speech set openai`, el audio de la grabación va en
  fragmentos de 30 segundos al `transcribe_url` del perfil, si no a la dirección del ajuste compartido, si no a la del
  modelo de IA compartido, si no a OpenAI, diciendo adónde antes del primer fragmento; los nombres, los ids de la
  reunión y el nombre del archivo no se envían, y la clave se queda en el llavero del sistema. Solo el propietario
  cambia estos ajustes: un agente que lo intenta, por `zm mcp` o en una terminal (Claude Code, Codex), recibe un rechazo.
  Grabar una reunión y enviarla a un servicio puede requerir el consentimiento de quienes participan.
- Cambios en reuniones de Zoom, vínculos, transcripción, trabajos, generación explícita mediante `meetings embeddings` y recuperación primero muestran un plan
  y requieren `--yes`; `--dry-run` prevalece donde está disponible. Las escrituras remotas no se reintentan.
- La búsqueda de palabras actualiza su índice automáticamente. Con `--model` genera los vectores que
  faltan antes de ordenar; un `--base-url` remoto recibe pasajes de transcripción además de la consulta.
- Proponer una tarea no la crea.
- `ZM_READ_ONLY=1` deja que una ejecución lea y copie, sin cambiar nada, como `TG_READ_ONLY` en tg, max y wa.
  Se rechaza con código 5 antes de conectar con nada, vistas previas incluidas: cambios en reuniones de Zoom,
  acceso, configuración, instalación del skill, importación, exportación, vínculos, transcripción, trabajos de
  archivo y recuperación de bloqueos, creación de vectores (`meetings embeddings`, búsqueda por significado con
  `--model`) y un servidor MCP cuyas consultas semánticas van a un `--base-url` remoto. Siguen funcionando: lecturas,
  búsqueda de palabras (que mantiene su índice al día), `mcp serve` y las sincronizaciones que copian
  Zoom al almacén o a un archivo: `meetings sync`, `watch`, `recordings download` y
  `recordings schedule run`; una sincronización o `watch` desde una fuente de archivos lee la carpeta configurada,
  mientras que `meetings import <folder>` nombra una carpeta puntual y se rechaza. Cualquier otro comando que
  escriba, incluido uno añadido en una versión posterior, se rechaza. Actívalo para un agente que solo deba leer; `0` o un valor vacío
  lo desactivan.

La app que ejecuta tu agente, como Claude Desktop, puede enviar los resultados que lee a su propio proveedor. Elige app y política por separado
de la autorización Zoom. Un servicio remoto de vectores recibe texto y consultas solo cuando se
selecciona explícitamente; la ejecución local queda en el equipo. Archivos y base siguen conteniendo
datos sensibles aunque los manifiestos omitan tokens.

Para retirar acceso Zoom, [revoca la autorización](./sessions.md#remove-access). Para controlar lo
que puede solicitar un agente, elige [instrucciones CLI o conexión MCP](./mcp.md).
