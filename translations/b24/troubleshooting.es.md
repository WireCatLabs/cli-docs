---
title: "Cuando algo falla"
---

Un comando se detuvo con un error, una sincronización no trajo tus negociaciones o el agente dice que no puede cambiar
una negociación. La mayoría de estos casos se arreglan con un solo paso, y el mensaje de error nombra ese paso.

Busca lo que ves y haz lo que se indica. Si el problema sigue, escríbenos con el código de error y el comando que
ejecutaste.

**En esta página:**

1. [Comprobar qué está configurado](#check-what-is-set-up)
2. [La herramienta o el perfil](#the-tool-or-the-profile)
3. [El inicio de sesión](#the-sign-in)
4. [La sincronización](#the-sync)
5. [Escrituras](#writes)
6. [Comprobar que funciona](#check-that-it-works)
7. [Pedir ayuda](#ask-for-help)

## Comprobar qué está configurado

```sh
b24 doctor                         # the version, the settings, the profiles, without the network or the keyring
b24 work session status --check    # the employee the sign-in acts as, and whether they are an admin
```

## La herramienta o el perfil

| Qué ves | Qué hacer |
| --- | --- |
| No se encuentra `b24` | Abre una terminal nueva y comprueba que la carpeta global de npm está en `PATH`. |
| "name a profile" | Pon el perfil primero, como en `b24 work config show`, o define `B24_PROFILE`. |
| El archivo de ajustes no se puede leer | `doctor` muestra cada problema del archivo en `config.issues`. Ejecuta el `config unset` que indica cada uno o corrige el archivo a mano. |
| `doctor` muestra `files.problems` | Otros usuarios del ordenador pueden leer `config.json` o entrar en su carpeta. Ejecuta cada `chmod` que `doctor` imprime tras "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |

## El inicio de sesión

| Qué ves | Qué hacer |
| --- | --- |
| "not signed in" | Ejecuta `session start` con tu perfil, por ejemplo `b24 work session start`, y pega la dirección del webhook. |
| Bitrix24 rechazó este webhook o el inicio de sesión con la aplicación | Alguien borró el webhook en Bitrix24, o un administrador editó el webhook de un compañero, y eso le da una dirección nueva. O la aplicación local se borró o cambió su clave. Copia la dirección que muestra ahora el webhook, o crea uno nuevo, y ejecuta `session start` otra vez. |
| "this webhook may not read who made it" al iniciar sesión | Marca "Users (basic)" (`user_basic`) en el webhook, guarda y ejecuta `session start` otra vez con la dirección que muestra. Consulta [iniciar sesión](./installation.md#sign-in). |
| "already uses this webhook" al iniciar sesión | Otro perfil lo tiene. Usa ese perfil, o quítalo con `b24 work account remove --keep-data`, con el nombre de ese perfil en lugar de `work`, y vuelve a iniciar sesión. |
| Falta el permiso de acceso para un método, o `ERROR_METHOD_NOT_FOUND` | Añade el permiso de acceso (`crm`, `user_basic`, `department`, y `telephony` para `meetings sync`) al webhook en Bitrix24: Developer resources → Integrations, edita el webhook. |

## La sincronización

| Qué ves | Qué hacer |
| --- | --- |
| La sincronización copia negociaciones de otra persona, o no todas las tuyas | Una sincronización copia las negociaciones y los prospectos del usuario que inició sesión, o de los usuarios que pones en la lista. Busca los ids con `b24 work users list` y luego pon los suyos y el tuyo: `b24 work config set crm.bitrix24:example.bitrix24.ru.unassigned 3327,4410`. Consulta [de quién son las negociaciones y los prospectos](./usage.md#whose-deals-and-leads). |
| `crm.unassigned-dropped` en `issues` | Solo un administrador de Bitrix24 puede copiar las negociaciones de cualquier compañero. Los demás solo pueden ponerse a sí mismos y a usuarios que no son empleados. Inicia sesión con el webhook de un administrador, o quita a ese usuario de la lista. |
| Las listas y `show` no encuentran negociaciones sin conexión | El inicio de sesión no nombra a ningún usuario del portal. Ejecuta `b24 work session start` otra vez. |
| `crm.unlisted-held` en `issues` | El portal listó muchos menos elementos de los que tiene tu copia, así que la sincronización no marcó ninguno como borrado. Un webhook que perdió un permiso no lista ninguno, así que compruébalo primero con `session status --check`. Si los elementos de verdad ya no están, `b24 work sync --allow-deletions 40` marca hasta 40 de ellos como borrados. |
| `rate_limited` | El portal permite unas 2 peticiones por segundo para todas sus aplicaciones juntas. `b24` espera por sí mismo una espera corta y te avisa si es larga. |

## Escrituras

| Qué ves | Qué hacer |
| --- | --- |
| Se rechaza una escritura | Lo impiden los permisos del perfil o `B24_READ_ONLY`. Consulta los [permisos](./permissions.md). |
| `outcome_unknown` en una escritura | Puede que el portal hiciera el cambio. Mira primero el elemento (`sync` y luego `show`), y repite la escritura solo si el cambio no está: si no, Bitrix24 lo hace por segunda vez. Consulta [escribir](./usage.md#write). |

## Comprobar que funciona

Vuelve a ejecutar el comando que falló. Para un problema de inicio de sesión o de sincronización,
`b24 work session status --check` nombra al empleado, y `b24 work sync` termina sin `issues` que no esperabas.

## Pedir ayuda

Pregunta en [Discord](https://discord.gg/DebENqbRrJ) o abre una [issue](https://github.com/WireCatLabs/bitrix24-cli/issues)
con el código de error, el nombre del perfil y el comando. Nunca pegues un token, una contraseña ni contenido privado
en una solicitud de soporte.
