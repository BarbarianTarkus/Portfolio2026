---
slug: todo-rune
name: Todo for OpenCode
kind: propio
year: '2026'
summary: >-
  **Taulell kanban per projecte dins d'OpenCode (Rune)**: tasques a To do, Doing i Done,
  classificades pel projecte de la sessió i sempre a mà a la barra de títol o al panell lateral.
tags:
  - JavaScript
  - OpenCode
  - Rune
  - Psychoscript
period: 4 — 11 desembre 2026
links:
  - label: Repositori de todo-rune
    href: 'https://github.com/BarbarianTarkus/todo-rune'
    kind: repo
problem: >-
  Les tasques solen viure en una conversa o en una nota a part i desapareixen quan canvia la
  sessió. Volia **que cada tasca pertanyés al projecte on es treballa**, no al xat, i que el
  taulell seguís la sessió activa.
decisions:
  - >-
    **Un taulell per projecte**: el plugin segueix la sessió enrutada, agrupa els identificadors
    que OpenCode crea per a la mateixa carpeta i guarda les targetes al seu magatzem `boards`;
    també hi ha una vista amb tots els projectes.
  - >-
    **Kanban complet en tres columnes**: To do, Doing i Done amb comptador per columna i
    progrés; les targetes s'arrosseguen, es mouen amb fletxes o menú contextual i es creen,
    editen o esborren sense sortir del panell.
  - >-
    **Sempre a un gest**: càpsula amb les tasques obertes a la barra de títol, `mod+shift+t`,
    comanda `/todo`, entrada a la barra lateral quan existeix i fila a pestanyes noves.
  - >-
    **S'adapta al forat**: en finestres estretes les tres columnes s'apilen; sense sessió, el
    taulell s'acobla a la vora dreta i, quan comença una, s'obre al panell lateral.
  - >-
    **Plugin sense dependències**: JavaScript i Psychoscript amb `plugin.toml`, `*.js` i locales,
    sense build ni dependències; un instal·lador per a Windows i un altre per a macOS i Linux
    descarreguen l'última release.
gallery:
  - view: web
    label: Web
    images:
      - src: /projects/todo-rune/kanban.webp
        alt: >-
          Sessió d'OpenCode amb el taulell Todo obert a la dreta, amb columnes To do, Doing i Done
          i la càpsula Todo a la barra lateral.
        caption: Taulell al panell lateral
      - src: /projects/todo-rune/kanban-panel.webp
        alt: >-
          Panell Todo amb el selector de projecte, comptador de completades i tres columnes amb
          targetes.
        caption: Panell del projecte
---
