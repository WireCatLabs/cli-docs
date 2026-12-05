---
title: "Instalar"
---

Instala `mail` una vez en cada ordenador donde tú o un agente lo uséis. Necesitas Node.js 22.16 o una versión 22.x posterior, o 24 o superior; Node 23 no es compatible.

```sh
npm install -g @wirecat/mail-cli
mail --version
```

Comprueba la instalación:

```sh
mail doctor
```

`doctor` no necesita red y no abre el llavero. Muestra la versión, dónde están los ajustes, los perfiles que
existen y si otros usuarios del ordenador pueden leer los ajustes.

Después conecta un buzón. Tú eliges el nombre del perfil, la primera palabra de cada comando:

```sh
mail personal session start --address me@example.com
mail personal account check
mail personal sync              # the last 30 days
```

## Buscar en tu correo

Tras `sync`, el correo está en el almacén común, y `mail` busca en él:

```sh
mail personal search messages invoice
```

Las palabras de la consulta están en [Buscar en tu correo](./usage.md#search-your-mail).
[wcat](https://github.com/WireCatLabs/wirecat/blob/main/docs/mail.md) busca en todos los buzones junto con tus mensajes y notas.

Siguiente: [uso diario](./usage.md).
