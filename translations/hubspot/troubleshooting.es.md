---
title: "Cuando algo falla"
---

Un comando se detuvo con un error, una sincronización no trajo tus negociaciones o el agente dice que no puede cambiar
una negociación. La mayoría de estos casos se arreglan con un paso, y el mensaje de error nombra ese paso.

Busca lo que ves en la lista y haz lo que dice. Tu agente puede hacer lo mismo: cada error lleva un motivo, como
`session.expired`, así que sabe qué pasó. Si el problema sigue, escríbenos con el código de error y el comando que
ejecutaste.

**En esta página:**

1. [Qué pasó](#what-happened)
2. [Cómo arreglarlo](#how-to-fix-it)
3. [Comprueba que funciona](#check-that-it-works)
4. [Pide ayuda](#ask-for-help)
5. [Mensajes y qué hacer](#messages-and-what-to-do)

## Qué pasó

- **La clave dejó de funcionar.** Alguien borró o rotó la clave en HubSpot, o se escribió mal.
- **Falta un scope.** La clave se creó sin un scope que el comando necesita, como el de los leads.
- **El perfil no lo permite.** Tú, o un ajuste por defecto, pusisteis esta escritura en "solo lectura" o "rechazar".
- **El límite diario está agotado.** Todas las apps de la cuenta de HubSpot comparten un mismo número diario de
  peticiones.
- **El comando no tiene perfil.** Cada comando empieza con el perfil, el nombre que diste a la cuenta, como `work`.

## Cómo arreglarlo

1. Ejecuta `hubspot doctor`. Muestra qué está configurado y enumera cada problema del archivo de ajustes. No necesita
   red y no lee ningún llavero.
2. Ejecuta `hubspot work session status --check`. Pregunta a HubSpot por la clave y muestra el id de la cuenta como
   `account`.
3. Si HubSpot rechazó la clave, crea una nueva y vuelve a ejecutar `hubspot work session start`, como muestra
   [instala y conecta](./installation.md#make-a-key).
4. Si falta un scope, añade a la clave en HubSpot el scope que nombra el error. La clave sigue funcionando, y no
   vuelves a iniciar sesión.
5. Si se rechaza una escritura, mira los permisos del perfil con `hubspot work config show` y cámbialos como muestra
   [permisos](./permissions.md).
6. Cualquier otro mensaje, búscalo en [mensajes y qué hacer](#messages-and-what-to-do).

## Comprueba que funciona

Ejecuta `hubspot work session status --check` y luego `hubspot work store status`. El primero muestra la cuenta para la
que actúa la clave. El segundo muestra hasta dónde llegó cada sincronización y cuándo se ejecutó por última vez. Luego
ejecuta una vez más el comando que falló.

## Pide ayuda

Guarda el código de error y el nombre del perfil. `hubspot doctor reports create` escribe un informe del problema en un
archivo y dice adónde enviarlo. Pregunta en [Discord](https://discord.gg/DebENqbRrJ), o abre una incidencia en el
[repositorio hubspot-cli](https://github.com/WireCatLabs/hubspot-cli/issues).

Nunca pegues una clave, una contraseña ni contenido privado en una petición de ayuda.

## Mensajes y qué hacer

| Lo que ves | Qué hacer |
| --- | --- |
| No se encuentra `hubspot` | Abre una terminal nueva y comprueba que la carpeta global de npm está en `PATH`. Otra herramienta puede usar la palabra `hubspot`, como el propio Agent CLI de HubSpot: ejecuta `wcat-hubspot` en su lugar. |
| "name a profile" | Pon el perfil primero, como en `hubspot work config show`, o define `WCHUBSPOT_PROFILE`. |
| El archivo de ajustes no se lee | `doctor` enumera cada problema del archivo en `config.issues`. Ejecuta el `config unset` que da cada uno, o arregla el archivo a mano. |
| `doctor` muestra `files.problems` | Otros usuarios del ordenador pueden leer `config.json` o entrar en su carpeta. Ejecuta cada `chmod` que `doctor` imprime después de "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |
| "HubSpot refused the token" (`session.expired`) | La clave se borró, se rotó o se escribió mal. Crea una nueva y ejecuta de nuevo `hubspot work session start`, como muestra [instalar y conectar](./installation.md#make-a-key). |
| "the token lacks the … scope" (`hubspot.scope-missing`) | Añade a la clave en HubSpot el scope que nombra el error. La clave sigue funcionando, sin iniciar sesión de nuevo. |
| `WCHUBSPOT_TOKEN needs WCHUBSPOT_ACCOUNT` (`account.id-missing`) | Pon `WCHUBSPOT_ACCOUNT` con el id de la cuenta junto al token. `hubspot work session status --check` solo con el token lo imprime como `account`. |
| `WCHUBSPOT_ACCOUNT names account …, but the token belongs to account …` (`account.mismatch`) | El id es de otra cuenta. Pon en `WCHUBSPOT_ACCOUNT` el id que nombra el error. No se escribió nada. |
| "run `hubspot work sync` once with `WCHUBSPOT_TOKEN` first" (`account.unchecked`) | Un comando que solo lee la copia local con `WCHUBSPOT_TOKEN` necesita antes uno comprobado. Ejecuta `hubspot work sync`, con tu perfil en lugar de `work`. |
| "already signs in to HubSpot account" (`session.duplicate`) | Otro perfil lee esa cuenta. Usa ese perfil, o cierra antes su sesión. |
| "spent its daily API allowance" (`hubspot.daily-limit`) | Todas las apps de la cuenta comparten un límite diario. Vuelve a medianoche en la zona horaria de la cuenta, y el error dice dentro de cuántas horas. `api` con `WCHUBSPOT_TOKEN` no conoce la zona horaria: su error dice que lo intentes de nuevo después de una hora en UTC, la más temprana en que el límite puede volver. |
| "name your HubSpot owner" (`hubspot.owner-missing`) | Una clave no nombra a ningún usuario, así que `sync` necesita saber qué propietario de HubSpot eres tú. El error muestra los propietarios activos; ejecuta `hubspot work session update --owner <id>` con el tuyo. |
| "is not an active owner" (`hubspot.owner-unknown`) | El id no es de un propietario activo de la cuenta. Toma uno de los que muestra el error, o uno activo de `hubspot work users list`. |
| "never copies the whole CRM" (`hubspot.scope-all-refused`) | El alcance estaba en `all`. Ejecuta `hubspot work config set crm.hubspot:<account>.scope mine`: se copian tus negociaciones y sus clientes, y `people list` lee a cualquier otro en vivo. |
| Se rechaza una escritura | Lo impiden los permisos del perfil o `WCHUBSPOT_READ_ONLY`, como muestra [permisos](./permissions.md). |
