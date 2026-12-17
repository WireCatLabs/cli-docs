---
title: "Hermes Agent en tu propio servidor: cuánta memoria hace falta y cómo conectar los mensajeros"
description: Monté WireCat y Hermes Agent en un servidor en la nube con 2 GB de memoria, conecté Telegram y WhatsApp y miré cuánta memoria se va cuando el agente trabaja con los chats, qué se rompió en la instalación y si serve arranca solo después de reiniciar.
seoTitle: "Hermes Agent en un VPS de 2 GB con Telegram y WhatsApp"
seoDescription: "Hermes Agent en un VPS con Telegram y WhatsApp a través de WireCat: cuánta memoria hace falta, qué falla al instalar y cómo sobrevivir a un reinicio."
date: 2026-12-18
tags: [ai-agents, telegram, benchmarks]
cover: ./cover.jpg
coverAlt: "VPS de 2 GB, pico de 1.48 GB con Hermes y dos mensajeros. Una tarjeta oscura con una tabla, adónde va la memoria, y un gato de tinta con delantal azul tumbado encima de la tarjeta"
author: viacheslav-ptsarev
draft: false
---

Quise comprobar cuál es el servidor mínimo que sirve para un agente asistente que vive en la nube y ve tus mensajeros. Justo en el chat preguntaron si un VPS barato lo aguanta, y en lugar de responder a ojo monté uno de prueba con 1 núcleo y 2 GB de memoria.

El agente fue [Hermes Agent](https://hermesagent.com), y lo conectaba a los datos [WireCat](/es/docs/overview). Es un conjunto de CLI que guardan los mensajes de Telegram, WhatsApp, el correo etc. en un archivo local, donde el agente puede buscar. Conecté Telegram y WhatsApp y le di al agente tareas normales: quién espera respuesta, qué pasó en los chats esta semana, una búsqueda en el archivo.

La respuesta corta es que 2 GB bastan. En el pico había ocupados 1.48 GB de 1.9, quedaban libres más de 430 MB y no hubo ni un OOM. Pero el archivo de la prueba es pequeño, unos mil mensajes, y en mi máquina de trabajo, con mensajes de varios años, un solo serve ocupa unos 0.9 GB frente a 0.3 GB en la prueba. Así que con una cuenta nueva o un historial corto bastan 2 GB, y con mensajes de años yo tomaría 4 GB o al menos activaría swap.

Abajo van todos los pasos en orden, cuánta memoria se llevó cada parte y dónde tropecé. Todo el servidor también se puede montar [con un solo cloud-config](https://gist.github.com/leemour/bd80f2c5e2c221d56510cec9c562ec14), que instala todo menos el inicio de sesión en las cuentas.

## Qué hace falta

- Un servidor con 2 GB de memoria y 1 núcleo. El mío de prueba estaba en Hetzner Cloud, el sistema ve 1909 MB, disco de 38 GB, Ubuntu 26.04, sin swap. Ahora el plan más pequeño allí ya es de 2 núcleos y 4 GB, desde 5.99 euros al mes, así que el margen de memoria viene solo.
- Espacio en disco: Hermes por sí solo ocupa 2.7 GB (lleva su propio Python y su propio Node), el archivo de WireCat en la prueba salió de 32 MB.
- Una suscripción de ChatGPT o de Claude para el modelo. El modelo no corre en el servidor, así que la elección casi no influye en la memoria.
- Una cuenta de Telegram o de WhatsApp. Yo usé cuentas de prueba. Se inicia sesión una vez a mano, con un código de Telegram y con un QR en WhatsApp.

Los comandos de abajo son para Ubuntu. En otro Linux con systemd debería ser igual, solo cambia la instalación de paquetes.

## Servidor y swap

Mientras cloud-init configura un servidor nuevo (a mí me llevó unos 15 minutos, luego se reinicia solo), SSH ya responde pero no te deja entrar, `Permission denied (publickey)`. No es un error. El usuario todavía no existe, hay que esperar al final y al reinicio.

Si le pones contraseña al usuario en cloud-init, después del reinicio puede salir caducada. En una terminal el sistema simplemente te pide cambiarla, pero los comandos por SSH sin terminal (así trabajan los scripts y los agentes) fallarán con `Password change required but no TTY available` hasta que entres una vez con `ssh -t` y la cambies. Lo más probable es que sea `chpasswd: expire`, que en cloud-init viene activado por defecto.

Yo activaría el swap de entrada, antes de Hermes. Sin él el instalador de Hermes falla con 2 GB: al final compila la interfaz web, la compilación llegó a 1.3 GB y el OOM killer la mató. El propio `hermes` funciona después, pero no hay interfaz web. Un archivo de swap normal de 2 GB:

```sh
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile
sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

La última línea hace que el swap siga ahí después de reiniciar. Yo no probé la compilación con swap, todas las cifras de abajo son sin swap. Si no necesitas la interfaz web, te lo puedes saltar, Hermes funciona sin ella.

## Node, tg y wcat

Instalé Node con nvm. Yo lo tenía en el cloud-config, y si no, primero se instala nvm según sus [instrucciones](https://github.com/nvm-sh/nvm#installing-and-updating). Después:

```sh
source ~/.nvm/nvm.sh && nvm install 24 && npm i -g pnpm
pnpm setup
pnpm add -g @wirecat/tg-cli @wirecat/wirecat --config.minimumReleaseAgeExclude='@wirecat/*'
```

`pnpm setup` hace falta antes de `pnpm add -g`, sin él pnpm 12 no sabe dónde poner los comandos y falla. Escribe la ruta en la configuración de la shell, por eso yo ejecutaría estos comandos en una sesión SSH normal con terminal. Un comando por SSH sin terminal no lee esa configuración, y `wcat` no aparece.

Instala tg 0.149.12 o más nuevo. En versiones anteriores serve no arrancaba si en setup respondías "no" a la pregunta sobre la escritura (me pasó a mí con tg). Las cifras de abajo se tomaron con tg 0.149.12.

## Hermes y los modelos

```sh
sudo apt install -y git curl tar coreutils libatomic1
curl -fsSL https://hermesagent.com/install.sh | bash -s -- --non-interactive --skip-browser --skip-computer-use --install-gateway-service
```

Se me instaló Hermes 1.0.6. Al final en el servidor hay 2 Node de versiones distintas, el mío y el de Hermes, y no se molestaron entre sí.

Para ChatGPT se entra con un código que confirmas en el portátil, lo que es cómodo en un servidor sin navegador:

```sh
hermes auth add openai-codex
```

Aquí hay que indicar el modelo de forma explícita. Por defecto Hermes tiene `anthropic/claude-opus-4.6`, y con la suscripción de ChatGPT falla con HTTP 400. Yo usé `gpt-5.6-terra`.

Con Claude no es tan sencillo, no se permite pegar el token de la suscripción en una herramienta de terceros. Pero Nous tiene un plugin oficial que ejecuta un Claude Code normal, sin modificar, con tu propio inicio de sesión, y eso sí está permitido. O sea, instalas Claude Code, inicias sesión en él y añades el plugin:

```sh
curl -fsSL https://claude.ai/install.sh | bash && claude auth login
hermes plugins install claude-subscription-directsdk
```

En los comandos de Hermes el plugin se llama luego `claude-subscription-directsdk-experimental`, y ese es el nombre que se pasa a `--provider`. El Claude Code que ejecuta no pasó de 136 MB en las mediciones.

Para que Hermes sepa de tg y wcat, hay que instalarles las skills. El comando deja la skill en la carpeta común `~/.agents/skills` y se la añade a Hermes en la configuración:

```sh
tg skill install --for hermes
wcat-wirecat --version
wcat skill install --for hermes
```

`wcat-wirecat --version` hace falta una vez, la primera ejecución crea el comando `wcat`.

Las tareas las daba así:

```sh
hermes -z "¿Quién espera mi respuesta en Telegram?" --provider openai-codex -m gpt-5.6-terra --yolo
hermes -z "..." --provider claude-subscription-directsdk-experimental -m claude-sonnet-5-5 --yolo
```

`--yolo` significa que Hermes no pregunta nada antes de ejecutar comandos. Para una prueba es cómodo, de los riesgos hablo abajo.

## Inicio de sesión en Telegram y arranque automático

Para que el agente tenga el archivo al día cuando no estás, en el servidor corre serve, el proceso en segundo plano de tg que guarda los mensajes nuevos. Y para que arranque solo después de un reinicio hacen falta 2 cosas.

La primera es lingering. Sin él systemd para tus servicios cuando te desconectas del servidor. Para tu propio usuario no hace falta sudo:

```sh
loginctl enable-linger
```

La segunda es guardar los inicios de sesión de las cuentas en un archivo. Por defecto WireCat los guarda en el llavero del sistema, pero en Ubuntu Server no hay, y aunque lo hubiera, después de un reinicio no habría nadie para abrirlo. Puse este ajuste para todos los procesos del usuario de una vez, y el último comando hace que systemd lo vuelva a leer sin reiniciar:

```sh
mkdir -p ~/.config/environment.d
echo WIRECAT_CREDENTIAL_STORAGE=file > ~/.config/environment.d/50-wirecat.conf
systemctl --user daemon-reexec
```

Después, el inicio de sesión, la primera descarga del historial y serve. Mi perfil se llamaba `test`, el tuyo tendrá su nombre. El inicio de sesión es interactivo, con un código de Telegram, así que lo haces tú en la terminal:

```sh
tg test setup --app auto
tg test messages sync --all
tg test server install && tg test server start
```

El inicio de sesión quedó en `~/.config/tg-cli/credentials.json` con permisos 0600. El reinicio lo probé con `sudo systemctl reboot`. Unos 40 segundos después del arranque serve ya estaba conectado, los inicios de sesión se leyeron del archivo y no tuve que hacer nada a mano. Un detalle: serve recuerda el Node con el que ejecutaste `server install`, así que después de cambiar la versión de Node hay que volver a instalarlo.

WhatsApp se añade igual, con inicio de sesión por QR:

```sh
pnpm add -g @wirecat/whatsapp-cli
wa skill install --for hermes
wa test setup
wa test messages sync --all
wa test server install && wa test server start
```

## Cuánta memoria hace falta

Las cuentas de prueba son pequeñas: en Telegram 47 chats y 354 mensajes de 90 días, cargados en 37 segundos, en WhatsApp 32 chats y 815 mensajes en 123 segundos. Todo el archivo salió de 32 MB.

Luego le di a Hermes 3 tareas: qué chats estuvieron activos esta semana y de qué se habló, quién espera mi respuesta, y una búsqueda con wcat sobre reuniones y llamadas. Cada una una vez con Codex (`gpt-5.6-terra` con la suscripción de ChatGPT) y una vez con Claude (Sonnet 5.5 con el plugin), primero solo con Telegram y luego con los dos mensajeros. Medía la memoria una vez por segundo.

Aquí se ve adónde va:

| Qué | MB |
| --- | --- |
| Sistema, todo instalado, nada en marcha | 576 |
| tg serve | 230-310 |
| wa serve | 210-225 |
| Hermes durante una tarea | 380-570 |
| Un comando tg o wcat que llamó el agente | 180-275 |
| Descarga del historial, `messages sync --all` | hasta 280 |

Y el total por ejecución, de 1909 MB:

| Qué estaba en marcha | Pico ocupado, MB | Mínimo disponible, MB |
| --- | --- | --- |
| Solo Telegram, 6 tareas | 1362 | 546 |
| Telegram y WhatsApp, 6 tareas | 1476 | 432 |

El segundo mensajero sumó al pico unos 0.1 GB. Entre ChatGPT y Claude casi no hay diferencia de memoria, lo principal se lo comen Hermes y serve. Las respuestas, a mi parecer, fueron al grano, pero aquí no medí la calidad. Las 12 ejecuciones una por una, con tiempos, están [en la página de cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/vps-2gb-hermes/README.md).

## Dónde 2 GB se quedan cortos

En mi máquina de trabajo hay un archivo de varios años, y allí un solo serve de tg ocupa 0.7-0.9 GB. Si en el servidor ocupara 0.9 en lugar de 0.3, serían 600 MB más, y en la prueba sobraban 430, o sea que sin swap puede no bastar. Pero esto no lo medí en el VPS, y en una máquina con mucha memoria Node simplemente se permite usar más.

De dónde salen esos 0.9 GB lo analicé [aparte](https://github.com/WireCatLabs/cli-testing/blob/main/performance/store/serve-memory/README.md). No es una fuga, sino el pico de un trabajo que serve repite todo el tiempo. Encontré y arreglé un punto pesado, salta después de una importación grande, y el arreglo está en tg 0.149.13. Pero todavía no he demostrado que eso sea lo que infla serve en mi máquina.

Por cierto, serve guarda los mensajes nuevos de todos los chats, todavía no tiene filtro por lista de chats. Si solo necesitas unos pocos chats, puedes prescindir de serve y ejecutar de forma programada `tg <perfil> messages sync "<chat>"` para los que hagan falta. En teoría eso gasta menos memoria, pero no lo medí.

## Seguridad

Los inicios de sesión en un archivo los puede leer cualquier programa con el mismo usuario, y Hermes con acceso a la terminal y `--yolo` es justo ese programa. En la prueba todo corría con un solo usuario, pero para un servidor permanente yo ejecutaría Hermes con uno aparte. No lo he probado.

El envío de mensajes por parte del agente se cierra con los permisos del perfil, entonces puede leer pero no escribir:

```sh
tg <perfil> config set permissions.messages readonly
```

Pero un agente con `--yolo` con el mismo usuario también puede volver a cambiar este ajuste, por eso aquí importa más el usuario aparte.

Si quieres los inicios de sesión en el llavero, esa opción está descrita en la página [sobre las herramientas en otro ordenador](/es/docs/desktop/remote-computer). Pero entonces hay que abrirlo con contraseña después de cada reinicio.

## Qué no comprobé

- Un archivo grande en este servidor. Las cifras de mensajes de años son de mi máquina, no del VPS.
- El gateway de Hermes, o sea, hablar con el agente a través de un mensajero y no con un comando por SSH.
- El funcionamiento durante mucho tiempo. El servidor vivió un día, cada tarea se ejecutó una vez.

Y sobre la placa Radxa de 100 dólares, en la que ahora pruebo agentes con WireCat en casa, escribiré aparte.

Para seguir leyendo: [instalar WireCat](/es/docs/installation), [conectar agentes](/es/docs/agents), [Telegram](/es/docs/tg) y [WhatsApp](/es/docs/wa), [búsqueda en el archivo](/es/docs/search) y [qué se guarda y dónde](/es/docs/your-data). Si montas algo así, cuéntame cuánta memoria te salió, sobre todo con un archivo grande. Y si algún paso se rompe, escríbeme y le echo un vistazo.
