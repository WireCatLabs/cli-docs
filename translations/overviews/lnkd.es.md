---
title: "LinkedIn: empieza aquí"
description: "Una CLI de LinkedIn y un servidor MCP: tus mensajes y contactos de LinkedIn en tu ordenador con la API oficial, para que tu agente de IA los encuentre junto a tu correo."
---

Encuentra una conversación de LinkedIn sin abrir LinkedIn. Tus mensajes, contactos, invitaciones y perfil se quedan en
tu ordenador, en el mismo almacén local que tu correo y tus chats, y tu agente de IA los busca ahí sin ninguna petición
a LinkedIn. La copia llega con la Member Data Portability API de LinkedIn, que LinkedIn abre solo a miembros del
Espacio Económico Europeo (EEE) o de Suiza.

Antes de una llamada, tu agente te dice qué escribió Alice Example sobre el piloto, cuándo conectaste con ella o qué
invitación te envió. Responde desde la copia de tu ordenador y muestra de dónde sale cada respuesta.

`lnkd` es una herramienta de línea de comandos para tu terminal y un servidor MCP para las aplicaciones que se
conectan a servidores MCP. Su `sync` copia tus datos de LinkedIn en el almacén local de WireCat, así que `wcat`, la
herramienta que busca en todas tus fuentes, encuentra un mensaje de LinkedIn junto a tu correo. Con un segundo perfil,
`lnkd` también publica en LinkedIn lo que escribiste, después de que digas que sí. Necesitas un token de una app de
LinkedIn que creas para ti.

**En esta página:**

1. [Qué obtienes](#qué-obtienes)
2. [Cómo funciona](#cómo-funciona)
3. [Consigue tu token de LinkedIn](#consigue-tu-token-de-linkedin)
4. [Conecta y copia tus datos](#conecta-y-copia-tus-datos)
5. [Publica en LinkedIn](#publica-en-linkedin)
6. [Qué no hace](#qué-no-hace)
7. [Encuentra la guía para tu tarea](#encuentra-la-guía-para-tu-tarea)

## Qué obtienes

- **Tu bandeja de LinkedIn donde tu agente puede leerla.** `chats list`, `messages list` y `search messages` leen tus
  conversaciones desde la copia de tu ordenador, con los mismos filtros que las demás herramientas de mensajería de
  WireCat, como `from:me` y `date:>=7d`. Nunca llaman a LinkedIn.
- **Quién es alguien antes de una llamada.** Sus mensajes, la invitación que te envió y la fecha en que conectasteis
  están en la misma copia.
- **Toda la instantánea, no solo la bandeja.** Los mensajes, los contactos, las invitaciones y tu perfil se convierten
  en registros. Todas las demás tablas que da LinkedIn, como las aptitudes y los inicios de sesión, se guardan como
  documentos que encuentra una búsqueda.
- **Los mensajes nuevos en una hora más o menos.** Además de la instantánea, `sync` lee la lista de cambios recientes
  de LinkedIn, como mucho una vez por hora, como pide LinkedIn.
- **Una sola búsqueda para LinkedIn, el correo y los chats.** `wcat search all` encuentra un mensaje de LinkedIn junto
  a lo que copiaron las demás herramientas de WireCat.
- **Tus publicaciones, publicadas por ti.** Un segundo perfil publica lo que escribiste, con texto, un enlace, una
  foto o un vídeo, y pregunta antes de hacerlo.
- **Tu agente conectado.** Instala la skill de la herramienta para un agente de terminal como Claude Code o Codex, o
  sirve la herramienta por MCP a una aplicación que se conecta a servidores MCP. Por MCP un agente nunca publica ni
  borra una publicación.

El token se queda en el llavero del sistema, o en un archivo privado donde no hay llavero. Nunca se acepta como
argumento, nunca se imprime y nunca se escribe en un registro. Más en [seguridad](./security.md).

## Cómo funciona

- **La API oficial, con tu propia app.** Sin sesión del navegador y sin scraping. Creas una app de LinkedIn para ti y
  pegas su token. WireCat no tiene ninguna app de LinkedIn propia y nunca ve tu token.
- **Una copia completa, ronda a ronda.** LinkedIn guarda una instantánea de tus datos, y `sync` la lee página a página
  en el almacén común de WireCat de tu ordenador, el almacén local que usan todas las herramientas de WireCat. Una ejecución que se
  acerca a su límite de tiempo se detiene y conserva lo que leyó. La siguiente ejecución sigue desde ahí. Una ronda
  nueva de la instantánea empieza como mucho una vez al día.
- **Los borrados siguen a LinkedIn, con cuidado.** Lo que borras en LinkedIn sale de la copia cuando dos rondas
  completas seguidas de la instantánea ya no lo incluyen, así que una instantánea que LinkedIn cortó no borra nada.
- **Un perfil por cuenta.** Un perfil es un nombre que eliges para una cuenta de LinkedIn, como `personal`. Cada
  comando que usa una cuenta lo nombra primero: `lnkd personal chats list`. Publicar necesita un segundo perfil, como
  `personal-post`.

## Consigue tu token de LinkedIn

Lo haces una vez. `lnkd personal session start` muestra los mismos pasos antes de pedir el token.

1. En el [LinkedIn Developer Portal](https://www.linkedin.com/developers/apps/new), crea una app y elige la página
   **Member Data Portability (Member) Default Company**.
2. En la pestaña **Products** de la app, pide acceso a **Member Data Portability API (Member)**.
3. En el [OAuth Token Generator](https://www.linkedin.com/developers/tools/oauth/token-generator), elige la app y el
   scope **r_dma_portability_self_serve**, y copia el token.

Justo después de que permitas el acceso, LinkedIn acepta el token pero puede que todavía no dé los datos. Hasta
entonces `sync` dice que LinkedIn no ha activado los datos. Ejecútalo otra vez unas horas después, con el mismo token.
LinkedIn no da ningún token de renovación: cuando el token caduca, `lnkd` lo dice y muestra estos pasos otra vez.

## Conecta y copia tus datos

1. Instala `lnkd` desde npm. Todavía no está en WireCat Desktop. Necesitas Node.js 22.16 o un 22.x posterior, o 24 o
   posterior. Consulta [instalar](./installation.md).

```sh
npm install -g @wirecat/linkedin-cli
lnkd doctor
```

2. Inicia sesión. `personal` es un perfil. La herramienta pide el token, lo comprueba con LinkedIn y lo guarda en el
   llavero.

```sh
lnkd personal session start
```

3. Copia tus datos, mira cuánto lleva la copia y luego lee tus conversaciones.

```sh
lnkd personal sync
lnkd personal status
lnkd personal chats list
lnkd personal search messages 'from:anna offer'
wcat search all 'Anna offer'
```

Un primer `sync` puede detenerse antes de que llegue toda la instantánea y decir `state: "partial"`. Ejecuta el mismo
`sync` otra vez y sigue desde donde se detuvo.

4. Conecta tu agente. Un agente de terminal recibe la skill:

```sh
lnkd skill install
```

Una aplicación que se conecta a servidores MCP recibe el servidor, como se describe en [úsalo](./usage.md#agents).

## Publica en LinkedIn

LinkedIn no deja publicar a la app de portabilidad de datos, así que publicar necesita una segunda app y un segundo
perfil.

1. En el [LinkedIn Developer Portal](https://www.linkedin.com/developers/apps/new), crea una segunda app con una
   página de LinkedIn que administres.
2. En su pestaña **Products**, añade **Share on LinkedIn** y **Sign In with LinkedIn using OpenID Connect**.
3. En el [OAuth Token Generator](https://www.linkedin.com/developers/tools/oauth/token-generator), elige esa app y
   los scopes **openid**, **profile** y **w_member_social**, y copia el token. Dura 60 días.
4. Inicia sesión con él en su propio perfil y luego publica.

```sh
lnkd personal-post session start
lnkd personal-post posts create --text 'Version 2 is out' --visibility connections
```

`--visibility` es obligatorio, `connections` o `public`. `lnkd` muestra la publicación y pregunta antes de publicarla,
y `--dry-run` no envía nada. Una publicación lleva un enlace, una foto o un vídeo. Las publicaciones de texto y de
vídeo se han probado en una cuenta real. Las publicaciones con enlace y con foto siguen la documentación de LinkedIn y
todavía no se han probado. Las condiciones de la API de LinkedIn prohíben publicar de forma automática, así que `lnkd`
publica una sola publicación por comando, sin programación y sin que un agente publique por MCP.

## Qué no hace

- Nunca envía un mensaje, acepta una invitación ni cambia tu perfil.
- Nunca abre LinkedIn en un navegador ni lee sus cookies.
- Nunca busca perfiles de otras personas. Lee solo los datos que LinkedIn tiene del propio miembro del token.
- No funciona para miembros de fuera del EEE y Suiza. Pueden descargar su archivo de LinkedIn y
  [cargarlo en el almacén](/es/docs/load-exports#linkedin) en su lugar.
- Todavía no está en WireCat Desktop.

## Encuentra la guía para tu tarea

| Tarea | Guía |
|---|---|
| Instalar o actualizar la herramienta | [Instalar](./installation.md) |
| Ver cómo se forma un comando y conectar un agente | [Úsalo](./usage.md) |
| Encontrar un comando o una opción | [Comandos](./commands.md) |
| Cambiar un ajuste o un permiso | [Ajustes](./configuration.md) |
| Arreglar un error | [Cuando algo falla](./troubleshooting.md) |
| Saber qué guarda y envía la herramienta, y borrar tu copia | [Seguridad](./security.md) |
| Elegir entre la API y el archivo de LinkedIn | [Comparado con el archivo de LinkedIn](./compare.md) |
