---
slug: todo-rune
name: Todo for OpenCode
kind: propio
year: '2026'
summary: >-
  **Tablero kanban por proyecto dentro de OpenCode (Rune)**: tareas en To do, Doing y Done,
  clasificadas por el proyecto de la sesión y siempre a mano en la barra de título o el panel
  lateral.
tags:
  - JavaScript
  - OpenCode
  - Rune
  - Psychoscript
period: 4 — 11 diciembre 2026
links:
  - label: Repositorio de todo-rune
    href: 'https://github.com/BarbarianTarkus/todo-rune'
    kind: repo
problem: >-
  Las tareas suelen vivir en una conversación o en una nota aparte y desaparecen cuando cambia la
  sesión. Quería **que cada tarea perteneciera al proyecto en el que se trabaja**, no al chat, y
  que el tablero siguiera la sesión activa.
decisions:
  - >-
    **Un tablero por proyecto**: el plugin sigue la sesión enrutada, agrupa los identificadores
    que OpenCode crea para la misma carpeta y guarda las tarjetas en su almacén `boards`; también
    hay una vista con todos los proyectos.
  - >-
    **Kanban completo en tres columnas**: To do, Doing y Done con contador por columna y progreso;
    las tarjetas se arrastran, se mueven con flechas o menú contextual y se crean, editan o
    borran sin salir del panel.
  - >-
    **Siempre a un gesto**: cápsula con las tareas abiertas en la barra de título, `mod+shift+t`,
    comando `/todo`, entrada en la barra lateral cuando existe y fila en pestañas nuevas.
  - >-
    **Se adapta al hueco**: en ventanas estrechas las tres columnas se apilan; sin sesión, el
    tablero se acopla al borde derecho y, cuando empieza una, se abre en el panel lateral.
  - >-
    **Plugin sin dependencias**: JavaScript y Psychoscript con `plugin.toml`, `*.js` y locales,
    sin build ni dependencias; un instalador para Windows y otro para macOS y Linux descargan la
    última release.
gallery:
  - view: web
    label: Web
    images:
      - src: /projects/todo-rune/kanban.webp
        alt: >-
          Sesión de OpenCode con el tablero Todo abierto a la derecha, con columnas To do, Doing y
          Done y la cápsula Todo en la barra lateral.
        caption: Tablero en el panel lateral
      - src: /projects/todo-rune/kanban-panel.webp
        alt: >-
          Panel Todo con el selector de proyecto, contador de completadas y tres columnas con
          tarjetas.
        caption: Panel del proyecto
---
