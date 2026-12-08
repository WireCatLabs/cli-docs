---
title: Cómo una versión borró tg y max de mi ordenador, y por qué nadie se enteró
description: Una versión publicada de noche reinstaló max con pnpm, npm respondió 404, y max y tg desaparecieron de la carpeta global. En la misma semana el resumen diario falló 3 veces más por otras causas sin avisar. Qué cambié para que estos fallos se vean al momento.
seoTitle: Cómo una versión con pnpm borró mis CLI tg y max sin avisar
seoDescription: Una versión nocturna reinstaló max con pnpm, npm respondió 404 y tg y max desaparecieron. Cómo hacer que una tarea de systemd que falla avise sola.
date: 2026-11-27
tags: [cli, telegram]
cover: ./cover.jpg
coverAlt: "Release 404, y desaparecieron max y tg. Una tarjeta oscura con una terminal, Una versión nocturna de max-cli, y un gato de tinta con delantal azul que sacude una caja vacía mientras un ratón se rasca la cabeza"
author: viacheslav-ptsarev
draft: false
---

Si tienes tus propios scripts y CLI programados, después de este post una tarea que falla te avisará sola, y `pnpm add -g` no se llevará por delante los CLI de al lado. En 5 días mis tareas en segundo plano fallaron 4 veces, nadie se enteró de ninguna, y una versión quitó del sistema 2 herramientas a la vez. En el post:

- por qué `pnpm add -g` puede borrar un CLI que ya tienes, y cómo evitarlo
- cómo hacer que cualquier tarea de systemd que falla avise de sí misma
- cómo no saltarse posts cuando el calendario depende de timers y de CI

Cada día a las 18:00, hora de Madrid, arranca en mi portátil el timer del resumen. Mira qué herramientas de WireCat llegaron a npm, Claude escribe un texto corto sobre ello, el texto va a Discord, y el texto en ruso para Telegram y uno corto para X llegaban a mis Mensajes guardados de Telegram, para que los revisara y los publicara. Y desde diciembre el sitio planea un post cada día o cada dos días. Todo esto funciona con timers de systemd.

## 4 fallos en 5 días

| Día | Qué falló | Por qué |
| --- | --- | --- |
| 1 | el resumen salió en Discord, los textos para Telegram y X se perdieron | `spawnSync tg ENOENT`: el PATH del servicio tenía la carpeta de nvm, y tg ya vivía en la de pnpm |
| 3 | el resumen no se ejecutó | `git pull` por ssh, y el agente ssh se negó a firmar |
| 4 | el resumen no se ejecutó | el mismo `git pull` se colgó, y systemd lo mató a los 30 minutos |
| 5, de noche | desaparecieron `max` y `tg` | la versión 0.129.2 de max-cli reinstaló max con pnpm y recibió un 404 |

El primero es el más sencillo. tg se mudó de la carpeta de nvm a `~/.local/share/pnpm`, y el PATH de un servicio se escribe al instalarlo, así que el servicio ya no veía tg. Un par de días después arreglé la instalación, ahora siempre añade la carpeta de pnpm al PATH, y volví a instalar el servicio. Pero el sistema nunca dijo que Discord ya tenía el post y el texto en ruso se había perdido, solo estaba en el journal.

Las filas 2 y 3 son el mismo `git pull`. El resumen tiene su propia copia del repositorio y la actualiza antes de cada ejecución. Se actualizaba por ssh, y la primera vez el agente ssh simplemente se negó (`agent refused operation`). Al día siguiente el pull no respondió nada y se quedó colgado hasta que systemd lo mató por `TimeoutStartSec=30min`. Esos dos días no hubo resumen.

## Cómo una versión borró tg y max

La noche siguiente, a las 00:56 UTC, se publicó max-cli 0.129.2. Tras publicar, el script de versión de max-cli instala la nueva versión de forma global, para que mi ordenador tenga el max nuevo enseguida. 3 minutos después ejecutó `pnpm add -g @wirecat/max-cli@0.129.2` y recibió esto:

```text
Packages: +6 -5
 ERR_PNPM_FETCH_404  GET https://registry.npmjs.org/@wirecat/max-cli/-/max-cli-0.129.2.tgz: Not Found - 404
```

O sea, npm ya había aceptado la versión, pero el enlace del archivo aún no lo servía. Vale, la instalación falló, pasa. Pero pnpm ya había quitado los enlaces viejos antes de que la descarga se rompiera. El `package.json` de la carpeta global seguía listando max y tg con sus versiones viejas, y las carpetas `node_modules/@wirecat/max-cli` y `tg-cli` ya no estaban. Por qué se fue también tg, que la versión ni tocaba, no lo investigué.

Después la sincronización completa nocturna de max falló con `MODULE_NOT_FOUND`, y todo lo que llamaba a tg recibía "no instalado". tg se reinstaló a mano solo por la tarde, unas 16 horas después. Y de nuevo nadie avisó a nadie, aún no había avisos de fallos.

El arreglo en `bin/release` de max-cli es pequeño. Antes de la instalación global, el script espera hasta 5 minutos a que `npm view` devuelva el enlace del archivo y el archivo responda a una petición HEAD. Si no llega, no intenta instalar, el max global se queda como estaba, y el script sale con error e imprime el comando de instalación para lanzarlo más tarde. Si `pnpm add -g` falla de todos modos, dice claramente que otros CLI globales pueden haberse desvinculado, y cómo recuperarlos. Ningún otro repositorio de WireCat instala nada de forma global en su versión.

Si instalas algo de forma global justo después de `npm publish`, yo haría lo mismo. En mi máquina una instalación fallida de pnpm se llevó también un paquete vecino, así que primero comprobaría que el archivo ya se descarga.

## Por qué nadie se enteró

Las 4 veces systemd escribió el error en el journal, pero nadie abría el journal, y desde fuera una tarea con `Failed with result 'exit-code'` parece igual que una que funcionó.

Además, ese mismo día tocaba el post del sitio sobre WireCat Desktop 0.12. No estaba fusionado, así que por la mañana no estaba en el sitio, y tampoco nada lo recordó. Ese mismo día falló el Deploy programado del sitio. El post se fusionó y salió solo por la tarde. Antes de la fusión ya estaba claro que siempre nos saltamos posts y anuncios, y decidí que los posts salieran a su hora.

## Qué avisa ahora de sí mismo

**Actualizar sin ssh y sin colgarse.** La copia del resumen ahora se actualiza por https, y `gh auth git-credential` toma el token del llavero del sistema, así que ya no necesita el agente ssh. Cada fetch tiene 2 minutos y `GIT_TERMINAL_PROMPT=0`, para que git no pregunte nada, con 3 intentos en total. Si los 3 fallan, el resumen trabaja con la última copia y me dice cuál. En un repositorio de prueba con un remoto inaccesible esto tardó 40 segundos en vez de media hora.

**Una tarea que falla me escribe.** Cada unit del resumen tiene ahora `OnFailure=wirecat-alert@%n.service`. Cuando una tarea falla, systemd arranca otra, que toma las últimas líneas del journal y me las manda por 3 vías: una notificación en el escritorio, un mensaje a mis Mensajes guardados de Telegram y una línea en `alerts.log`. Cada vía se intenta por separado, porque los Mensajes guardados los envía el mismo tg, y un día sin tg solo quedan la notificación y el log. Si algo no llegó, el log lo dice, `NOT SENT` y dónde. Nada va a un canal público.

**Los textos ya no se pierden.** Si Discord ya tiene el post y los Mensajes guardados fallaron, los textos para Telegram y X se guardan en `~/.local/state/wirecat-digest/telegram-<fecha>.md`, y el mensaje de error nombra ese archivo.

El primer aviso real no llegó a ningún sitio. Ese mismo día a las 17:00, hora de Madrid, la comprobación de posts quiso mostrar una lista que empezaba con `- `, y `notify-send` lo leyó como una opción suya. Y a Telegram no llegó, porque tg aún no había vuelto. Solo quedó la línea del log, con `NOT SENT` para los dos, o sea que el log hizo justo aquello para lo que se añadió. El arreglo es `--` antes del título y del texto, un clásico.

## El calendario de posts y un Deploy con horas de retraso

Los posts viven ahora en una sola tabla, `CALENDAR.md`, cada uno con su fecha, su PR del sitio y su estado. El sitio muestra un post solo desde su fecha, así que un PR se puede fusionar antes, y el post aparece solo cuando ese día pasa un Deploy.

Una comprobación aparte lee la tabla. Mira la rama main del sitio y el propio wirecat.dev y me escribe, por ejemplo si el post de mañana no está fusionado, o está fusionado pero no está en el sitio, o si toca publicar los avances, y si falló el Deploy programado. La comprobación no publica nada, solo avisa.

Al principio se ejecutaba una vez al día, a las 07:30. Pero el Deploy programado del sitio tiene un cron de 05:17 UTC, y 5 días seguidos arrancó a las 15:05, 14:12, 14:15, 16:55 y 23:53 UTC. GitHub [no promete](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) arrancar los horarios al minuto, con carga se retrasan, pero esto es hasta 18 horas y media tarde. Con una sola comprobación a las 07:30 casi cada post parecería "fusionado pero no en el sitio", y el aviso de los avances llegaría un día tarde. Así que ahora hay 4 comprobaciones, a las 07:30, 10:30, 14:30 y 18:30, hora de Madrid, y escribe solo cuando su lista cambió ese día. Para un post fusionado que no ha salido, da el comando que lanza un Deploy a mano.

Al día siguiente ya funcionó. A las 07:30 la comprobación escribió que el post del día no estaba fusionado y que el Deploy programado había fallado, y a las 11 de la mañana el post ya estaba en el sitio.

## Lo que no comprobé

- El 404 pasó una vez. Cuánto suele tardar desde `npm publish` hasta que el archivo se descarga de verdad, no lo medí. Los 5 minutos de espera del arreglo son un margen, no una medida.
- El arreglo en `bin/release` de max-cli se probó por partes (el archivo de 0.129.2 se sirve, con una versión que no existe el script espera), pero aún no entero, en una versión real.
- Por qué pnpm quitó también tg, no lo investigué.
- El archivo donde el resumen guarda los textos cuando fallan los Mensajes guardados aún no ha hecho falta de verdad, y los 40 segundos para 3 intentos se midieron en un repositorio de prueba.
- Los avisos funcionan mientras el ordenador funciona. Si el portátil está apagado, la comprobación de posts se ejecuta al siguiente arranque (`Persistent=true`), no antes.

El código del resumen, de la comprobación de posts y de los avisos está en nuestro repositorio privado, y el arreglo de la versión en uno público: [max-cli #1043](https://github.com/WireCatLabs/max-cli/pull/1043). Antes escribí sobre cómo los servicios en segundo plano de WireCat sobreviven a un reinicio: [Qué necesita un servicio en segundo plano para sobrevivir al reinicio del portátil](/es/blog/one-reboot-broke-the-background).

Esto se rompió solo en mi ordenador, la instalación normal de tg y max con Desktop o npm no tiene nada que ver. Si tú también tienes tus tareas en timers de systemd y conoces una forma más sencilla, cuéntame en [Discord](https://discord.gg/DebENqbRrJ) cómo lo haces.
