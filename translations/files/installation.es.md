---
title: "Instalación"
---

Instala `files` una vez en cada ordenador donde lo uses tú o un agente. Necesitas Node.js 22.16 o un 22.x posterior, o la versión 24 o posterior. Node 23 no es compatible.

```sh
npm install -g @wirecat/files-cli
files --version
```

Comprueba la instalación y luego elige un nombre de perfil para tu cuenta, como `personal`:

```sh
files doctor
```

`doctor` no necesita red y no abre ningún llavero. Muestra la versión, dónde están los ajustes, los perfiles que
existen, si otros usuarios del ordenador pueden leer los ajustes y, para cada carpeta de notas, si está ahí, si tiene
un ID y si se mantiene separada de las demás. Siguiente: [úsalo](./usage.md).
