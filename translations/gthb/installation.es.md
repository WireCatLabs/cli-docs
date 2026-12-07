---
title: "Instalar"
---

Conecta tus repositorios de GitHub una vez y, desde entonces, tu agente de IA responde sobre sus incidencias y sus
README sin que tengas que pegar enlaces en el chat. GitHub deja entrar a `gthb` a través de WireCat App, una GitHub App
que instalas en tu cuenta u organización y a la que das solo los repositorios que eliges. Después inicias sesión con un
código corto en la página de GitHub, como hace `gh auth login`. Instalar la app, instalar `gthb` e iniciar sesión lleva
unos cinco minutos.

Al terminar, el agente de este ordenador lee una copia de tus incidencias, comentarios y README, incluso sin internet.
`gthb` no tiene ningún comando que cambie nada en GitHub.

**En esta página:**

1. [En resumen](#in-short)
2. [Qué necesitas](#what-you-need)
3. [Instala WireCat App en GitHub](#install-wirecat-app-on-github)
4. [Instala gthb](#install-gthb)
5. [Inicia sesión](#sign-in)
6. [Inicia sesión desde WireCat Desktop](#sign-in-from-wirecat-desktop)
7. [O inicia sesión con un token fine-grained](#or-sign-in-with-a-fine-grained-token)
8. [Comprueba que funciona](#check-that-it-works)
9. [Cierra la sesión](#sign-out)

## En resumen

1. [Instala WireCat App](https://github.com/apps/wirecat-app/installations/new) en tu cuenta u organización, para los
   repositorios que quieres.
2. Instala la herramienta, inicia sesión con el código que muestra y copia un repositorio:

```sh
npm install -g @wirecat/github-cli
gthb work session start
gthb work repos add octo-org/app
gthb work sync
```

`work` es un perfil, un nombre que eliges. `octo-org` y `octo-org/app` representan tu propio usuario u organización y
tu repositorio.

## Qué necesitas

- Una cuenta de GitHub que pueda leer los repositorios. Para los repositorios de una organización, un propietario de la
  organización instala la app o aprueba tu petición de instalarla.
- Node.js 22.16 o un 22.x posterior, o Node.js 24 o posterior. Node 23 no es compatible.

## Instala WireCat App en GitHub

WireCat App es la GitHub App a través de la que inicia sesión `gthb`. No tiene servidor propio y no recibe nada de
GitHub: tu ordenador pregunta a GitHub directamente. GitHub describe cómo se
[instala](https://docs.github.com/en/apps/using-github-apps/installing-a-github-app-from-a-third-party) una app.

1. Abre la [página de instalación de WireCat App](https://github.com/apps/wirecat-app/installations/new).
2. Elige tu cuenta o la organización cuyos repositorios quieres.
3. Elige **Only select repositories** y marca los que vas a copiar. Más tarde puedes añadir o quitar repositorios ahí.
4. Confirma. GitHub muestra los permisos que pide la app: Metadata, Contents y Actions en solo lectura, e Issues y
   Pull requests en lectura y escritura.

La app llega solo a lo que pueden leer a la vez la app y tú. `gthb` usa solo peticiones de lectura, y **Contents** está
para el README, las ramas, los tags y los commits. El README es el único archivo cuyo texto copia `gthb`, y nunca copia
tu código ni un diff.

## Instala gthb

Instala `gthb` una vez en cada ordenador donde lo uses tú o un agente:

```sh
npm install -g @wirecat/github-cli
gthb --version
gthb doctor
```

`doctor` no usa la red ni abre el llavero. Muestra la versión, dónde están los ajustes, qué perfiles existen, la
GitHub App que usa un inicio de sesión (`oauth_client`) y si otros usuarios del ordenador pueden leer los ajustes.

Da a tu agente de terminal la skill de la herramienta, la guía breve de sus comandos. Una aplicación que se conecta a
servidores MCP usa la herramienta por MCP, como explica [úsalo](./usage.md#agents).

```sh
gthb skill install
```

## Inicia sesión

Un perfil es un nombre que eliges para un propietario de GitHub, como `work`. Es la primera palabra de cada comando que
usa una cuenta. Inicia sesión en el perfil:

```sh
gthb work session start
```

1. El comando muestra un código de un solo uso y la página `https://github.com/login/device`. Pulsa Enter para abrir
   la página, o ábrela en cualquier dispositivo.
2. Introduce el código en esa página y autoriza WireCat App. El código vale durante 15 minutos.
3. `gthb` comprueba en qué propietarios está instalada la app y guarda el inicio de sesión en el llavero del sistema.

Cuando la app está instalada en un solo propietario, el perfil lee ese propietario. Cuando está instalada en varios,
nombra uno: `gthb work session start --owner octo-org`. Cuando no está instalada en ninguno, el comando lo dice y da el
enlace de instalación.

El inicio de sesión dura 8 horas y se renueva solo mientras lo usas, hasta 6 meses. Donde no funciona ningún llavero,
se guarda por sí solo en un archivo privado, y `--credential-storage file` elige el archivo a propósito. Iniciar sesión
es tu paso: un agente nunca ejecuta `session start` por ti.

## Inicia sesión desde WireCat Desktop

En [WireCat Desktop](https://wirecat.dev), elige GitHub e inicia sesión con WireCat App. Desktop muestra el código y
abre la página de GitHub. Introduce ahí el código y autoriza WireCat App. Antes, instala la app en tu cuenta u
organización, como se explica arriba. Desktop inicia sesión en el propietario en el que está instalada la app. Cuando
está instalada en varios, escribe el propietario en el inicio de sesión antes de empezar, o elígelo en la lista que
Desktop muestra después del código. Entonces Desktop muestra un código nuevo. El inicio de sesión con token que se
explica abajo es la segunda forma de entrar en Desktop: pide el propietario y el token. Las dos necesitan un Desktop
posterior a 0.12.13.

## O inicia sesión con un token fine-grained

Un fine-grained personal access token sigue funcionando, para un ordenador donde no puedes usar la app o para un
script. GitHub describe estos pasos en su página sobre los
[fine-grained personal access tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token).

1. Abre [Fine-grained personal access tokens](https://github.com/settings/personal-access-tokens/new).
2. **Resource owner**: el usuario o la organización cuyos repositorios lee este perfil. Das el mismo nombre a
   `--owner` al iniciar sesión. Un perfil lee un solo propietario. Para otro propietario, crea otro perfil.
3. **Repository access**: solo los repositorios que vas a copiar.
4. **Repository permissions**, todos en **Read-only**: Metadata, Contents, Issues, Pull requests y Actions. Nada más,
   y ningún acceso de escritura.
5. Genera el token y cópialo. GitHub lo muestra una sola vez, y empieza por `github_pat_`.

```sh
gthb work session start token --owner octo-org
```

El comando pide el token sin mostrarlo, o lo lee de stdin, nunca como argumento. Primero GitHub comprueba el token.
Después se guarda en el llavero del sistema. Un token clásico (empieza por `ghp_`) se rechaza, porque puede escribir en
todos los repositorios a los que tienes acceso.

Un script o un trabajo de CI puede dar el token en `GTHB_TOKEN`, con el propietario en `GTHB_TOKEN_OWNER` a su lado.

Un perfil guarda un solo inicio de sesión: iniciar sesión de una forma olvida la otra en este ordenador.

## Comprueba que funciona

```sh
gthb work session status --check
gthb work repos add octo-org/app
gthb work sync
gthb work issues list is:open
```

`session status --check` pregunta a GitHub de quién es el inicio de sesión, qué propietario lee, cuántos repositorios
lee ahí la app y cuándo termina el inicio de sesión. `repos add` comprueba que GitHub deja al perfil leer el
repositorio antes de guardarlo. Un repositorio que no se le dio a la app se rechaza con la página que lo añade. `sync`
copia el repositorio, e `issues list is:open` muestra desde la copia sus incidencias abiertas.

## Cierra la sesión

`gthb work session end` olvida el inicio de sesión en este ordenador. En GitHub sigue hasta que lo quitas:

- WireCat App: revócala en [Authorized GitHub Apps](https://github.com/settings/apps/authorizations). Para que la app
  deje de leer los repositorios de un propietario, desinstálala en los ajustes de ese propietario, en **Applications**.
- Un token: bórralo en [Fine-grained personal access tokens](https://github.com/settings/personal-access-tokens).

Siguiente: [úsalo](./usage.md).
