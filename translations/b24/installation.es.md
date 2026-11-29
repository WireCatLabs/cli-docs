---
title: "Instalar"
---

Pon `b24` en tu ordenador y conéctalo a tu portal de Bitrix24 en pocos minutos. Después, tu agente lee tus
negociaciones, prospectos y clientes, y los cambia cuando se lo pides.

Instalas la herramienta con npm, creas un webhook entrante en Bitrix24 y pegas su dirección una vez. La dirección se
queda en el llavero del sistema. Necesitas Node.js 22.16 o una versión 22.x posterior, o la 24 o posterior. Node 23 no
es compatible.

**En esta página:**

1. [Instalar la herramienta](#install-the-tool)
2. [Iniciar sesión](#sign-in)
3. [Con una aplicación local](#with-a-local-application)
4. [Comprobar que funciona](#check-that-it-works)
5. [Quitar un perfil](#remove-a-profile)

## Instalar la herramienta

Instala `b24` una vez en cada ordenador donde lo uses tú o un agente.

```sh
npm install -g @wirecat/bitrix24-cli
b24 --version
b24 skill install   # the agent skill, for Claude Code, Codex, Gemini CLI and OpenClaw
b24 doctor
```

Un agente sin terminal, como Claude Desktop, usa `b24` a través de [MCP](./mcp.md). `doctor` no necesita red ni abre
ningún llavero. Muestra la versión, dónde están los ajustes, qué perfiles existen y si otros usuarios del ordenador
pueden leer los ajustes.

Luego elige un nombre de perfil para tu portal, por ejemplo `work`. El perfil es la primera palabra de todo comando que
usa el portal: `b24 work sync`.

## Iniciar sesión

Crea un webhook entrante en Bitrix24 (Developer resources → Common use cases → Other → Inbound webhook). En
**Assign permissions** («права доступа» en un portal en ruso), marca estos permisos y copia la dirección del webhook:

| Permiso | En Bitrix24 (EN / RU) | Para qué sirve |
|---|---|---|
| `crm` | CRM | Obligatorio: negociaciones, prospectos, contactos, empresas, productos y actividades. |
| `user_basic` (o `user`) | Users (basic) / Пользователи (базовый) | Obligatorio: quién creó el webhook, y los nombres y correos de los empleados. |
| `department` | Company Structure / Структура компании | Quién depende de quién. Más en [Quién es quién](./usage.md#who-is-who). |
| `task` | Tasks / Задачи | Las tareas de Bitrix24 de tus negociaciones ([Actividades y tareas](./usage.md#activities-and-tasks-on-a-deal)). |
| `telephony` | Telephony / Телефония | Las llamadas del portal ([Llamadas](./calls.md)). El empleado también necesita el permiso para ver las estadísticas de llamadas. |
| `disk` | Drive / Диск | Los archivos adjuntos a actividades y a comentarios de la línea de tiempo ([Archivos de clientes](./usage.md#client-files)). |
| `documentgenerator` | Document Generator / Генератор документов | Documentos hechos a partir de plantillas ([Archivos de clientes](./usage.md#client-files)). La documentación de Bitrix24 nombra `crm` en las páginas de los métodos y este permiso en la tabla de permisos. Un webhook solo con `crm` también los lista. |

`b24 work setup` muestra los mismos pasos en la terminal, y WireCat Desktop los muestra en su ventana. O inicia sesión
directamente:

```sh
b24 work session start
```

`b24` pide la dirección sin mostrarla, o la lee de stdin, la comprueba contra el portal y la guarda en el llavero del
sistema. `--credential-storage file` la guarda en un archivo privado, para un ordenador sin llavero. `B24_TOKEN` con
la dirección se usa antes que cualquiera de los dos. La dirección es la contraseña: quien la tenga puede hacer lo mismo
que el empleado del webhook.

`b24 work session end` olvida la dirección en este ordenador. El webhook sigue en Bitrix24 hasta que lo borres allí.
`b24 session list` muestra los perfiles de este ordenador.

Un webhook pertenece a un solo perfil. `session start` rechaza un webhook que ya usa otro perfil de este ordenador (el
mismo portal y el mismo empleado), nombra ese perfil y dice cómo volver a iniciar su sesión o quitarlo. Dos perfiles
en un mismo portal funcionan bien si cada uno tiene el webhook de su propio empleado.

Si el portal responde que el webhook no puede leer quién lo creó, al webhook le falta el permiso "Users (basic)"
(`user_basic`, «Пользователи (базовый)» en un portal en ruso). Abre Developer resources → Integrations, edita el
webhook, marca ese permiso y guarda. Luego ejecuta `session start` otra vez con la dirección que muestra el webhook.

## Con una aplicación local

Un webhook actúa como el empleado que lo creó. Una aplicación local actúa como el empleado que inicia sesión, y sus
tokens duran solo una hora, y `b24` los renueva. La crea una vez un administrador de Bitrix24, o un empleado con
permiso para ello:

1. Developer resources → Common use cases → Other → Local application.
2. Elige el modo **Server**. En **Your handler path** pon `https://wirecat.dev/webhooks/apps/b24-callback`. Deja
   vacíos **Initial installation path** y los textos del elemento de menú, y desmarcada **Application completes the
   installation itself**, para que el portal la instale al guardar.
3. En **Assign permissions**, marca los mismos permisos que para un webhook (la tabla de [Iniciar sesión](#sign-in)),
   y guarda.
4. Copia el **Application ID (client_id)** y la **Application key (client_secret)** que muestra Bitrix24.

Luego inicia sesión con el host de tu portal y tu Application ID en lugar de los del ejemplo:

```sh
b24 work session start --portal example.bitrix24.ru --client-id local.0123abcd.45678901
```

`b24` pide la clave sin mostrarla, o la lee de stdin o de `B24_BITRIX24_CLIENT_SECRET`, y abre el inicio de sesión del
portal en el navegador. Cuando autorizas la aplicación, la página `wirecat.dev/webhooks/apps/b24-callback` devuelve la
respuesta a `b24` en este ordenador. Si el navegador no llega a `b24`, por ejemplo por SSH, pega en la terminal la
dirección en la que terminó el navegador. Después `session status` muestra `kind: app`. Volver a dar un webhook con
`session start` olvida el inicio de sesión de la aplicación, y al revés. `session end` olvida los tokens en este
ordenador. Bitrix24 no permite revocarlos, así que para pararlos borra la aplicación en el portal.

## Comprobar que funciona

```sh
b24 work session status --check   # the employee the sign-in acts as, and whether they are an admin
b24 work sync                     # copies your deals and leads
b24 work deals list status:open
```

Las negociaciones abiertas que ves son tuyas. Para copiar también las negociaciones de un compañero, consulta
[de quién son las negociaciones y los prospectos](./usage.md#whose-deals-and-leads).

## Quitar un perfil

```sh
b24 work account remove --keep-data --dry-run   # what it would remove and keep, changing nothing
b24 work account remove --keep-data             # forget the profile, its copy of the portal stays searchable
b24 work account remove --delete-data --yes     # also delete the portal's deals, leads, contacts and companies
```

`account remove` olvida el perfil en este ordenador: la dirección de su webhook, sus ajustes y sus archivos. Pregunta
antes, o acepta `--yes`. El webhook sigue en Bitrix24 hasta que lo borres allí. El almacén guarda una sola copia de
cada portal, así que `--delete-data` se niega mientras otro perfil de este ordenador lee el mismo portal. Quita antes
ese perfil, o usa `--keep-data`.

Siguiente paso: [úsalo](./usage.md).
