---
title: "Instalar"
---

Conecta tus repositorios de GitHub una vez y, desde entonces, tu agente de IA responde sobre sus incidencias y sus
README sin que tengas que pegar enlaces en el chat. GitHub deja entrar a `gthb` con un token fine-grained, una clave que
creas en los ajustes de GitHub y que solo lee los repositorios que eliges. Crear el token, instalar `gthb` e iniciar
sesión lleva unos cinco minutos.

Al terminar, el agente de este ordenador lee una copia de tus incidencias, comentarios y README, incluso sin internet.
`gthb` nunca cambia nada en GitHub, y el token que creas tampoco puede.

**En esta página:**

1. [En resumen](#in-short)
2. [Qué necesitas](#what-you-need)
3. [Crea un token de solo lectura](#make-a-read-only-token)
4. [Instala gthb](#install-gthb)
5. [Inicia sesión](#sign-in)
6. [Comprueba que funciona](#check-that-it-works)
7. [Cierra la sesión](#sign-out)

## En resumen

1. [Crea el token](#make-a-read-only-token) en GitHub, de solo lectura, para los repositorios que quieres.
2. Instala la herramienta, inicia sesión con el token y copia un repositorio:

```sh
npm install -g @wirecat/github-cli
gthb work session start --owner octo-org
gthb work repos add octo-org/app
gthb work sync
```

`work` es un perfil, un nombre que eliges. `octo-org` y `octo-org/app` representan tu propio usuario u organización y
tu repositorio.

## Qué necesitas

- Una cuenta de GitHub que pueda leer los repositorios. Para los repositorios de una organización, la organización
  puede pedir que un propietario apruebe el token antes de que funcione.
- Node.js 22.16 o un 22.x posterior, o Node.js 24 o posterior. Node 23 no es compatible.

## Crea un token de solo lectura

GitHub describe estos pasos en su página sobre los
[fine-grained personal access tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token).

1. Abre [Fine-grained personal access tokens](https://github.com/settings/personal-access-tokens/new).
2. **Resource owner**: el usuario o la organización cuyos repositorios lee este perfil. Das el mismo nombre a
   `--owner` al iniciar sesión. Un perfil lee un solo propietario. Para otro propietario, crea otro perfil.
3. **Repository access**: solo los repositorios que vas a copiar.
4. **Repository permissions**, todos en **Read-only**: Metadata, Issues, Pull requests y Contents. Nada más, y ningún
   acceso de escritura.
5. Genera el token y cópialo. GitHub lo muestra una sola vez, y empieza por `github_pat_`.

**Contents** deja que `gthb` lea el README, las ramas, los tags y los commits. El README es el único archivo cuyo texto
copia `gthb`. Nunca copia tu código ni un diff. Un token clásico (empieza por `ghp_`) se rechaza, porque puede escribir
en todos los repositorios a los que tienes acceso.

## Instala gthb

Instala `gthb` una vez en cada ordenador donde lo uses tú o un agente:

```sh
npm install -g @wirecat/github-cli
gthb --version
gthb doctor
```

`doctor` no usa la red ni abre el llavero. Muestra la versión, dónde están los ajustes, qué perfiles existen y si otros
usuarios del ordenador pueden leer los ajustes.

Da a tu agente de terminal la skill de la herramienta, la guía breve de sus comandos. Una aplicación que se conecta a
servidores MCP usa la herramienta por MCP, como explica [úsalo](./usage.md#agents).

```sh
gthb skill install
```

## Inicia sesión

Un perfil es un nombre que eliges para un propietario de GitHub, como `work`. Es la primera palabra de cada comando que
usa una cuenta. Inicia sesión en el perfil y nombra el propietario que lee el token:

```sh
gthb work session start --owner octo-org
```

El comando muestra los pasos para crear el token y luego lo pide sin mostrarlo, o lo lee de stdin, nunca como
argumento. Primero GitHub comprueba el token. Después se guarda en el llavero del sistema. Donde no funciona ningún
llavero, se guarda por sí solo en un archivo privado, y `--credential-storage file` elige el archivo a propósito.

Un script o un trabajo de CI puede dar el token en `GTHB_TOKEN`, con el propietario en `GTHB_TOKEN_OWNER` a su lado.

## Comprueba que funciona

```sh
gthb work session status --check
gthb work repos add octo-org/app
gthb work sync
gthb work issues list type:unstarted
```

`session status --check` pregunta a GitHub de quién es el token. `repos add` comprueba que el token puede leer el
repositorio antes de guardarlo. `sync` copia el repositorio, e `issues list type:unstarted` muestra desde la copia sus
incidencias abiertas.

## Cierra la sesión

`gthb work session end` olvida el token en este ordenador. El token sigue siendo válido en GitHub hasta que caduque o
lo borres en la misma página de ajustes.

Siguiente: [úsalo](./usage.md).
