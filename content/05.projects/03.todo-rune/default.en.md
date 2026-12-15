---
slug: todo-rune
name: Todo for OpenCode
kind: propio
year: '2026'
summary: >-
  **Per-project kanban board inside OpenCode (Rune)**: tasks in To do, Doing and Done, scoped to
  the session's project and always at hand in the titlebar or side panel.
tags:
  - JavaScript
  - OpenCode
  - Rune
  - Psychoscript
period: 4 — 11 December 2026
links:
  - label: todo-rune repository
    href: 'https://github.com/BarbarianTarkus/todo-rune'
    kind: repo
problem: >-
  Tasks tend to live in a conversation or in a separate note and vanish when the session
  changes. I wanted **every task to belong to the project being worked on**, not to the chat, and
  the board to follow the active session.
decisions:
  - >-
    **One board per project**: the plugin follows the routed session, merges the ids OpenCode
    mints for the same folder and stores cards in its `boards` store; there is also a view with
    every project.
  - >-
    **A full three-column kanban**: To do, Doing and Done with a per-column count and progress;
    cards can be dragged, moved with arrows or a context menu and created, edited or deleted
    without leaving the panel.
  - >-
    **Always one gesture away**: a capsule with open tasks in the titlebar, `mod+shift+t`, the
    `/todo` command, a sidebar entry when the app shows one and a new-tab row.
  - >-
    **Fits the available space**: in narrow windows the three columns stack vertically; with no
    session open the board docks to the right edge and, once one starts, opens in the right
    drawer instead.
  - >-
    **Dependency-free plugin**: JavaScript and Psychoscript with `plugin.toml`, `*.js` and
    locales, no build step and no dependencies; one installer for Windows and another for macOS
    and Linux fetch the latest release.
gallery:
  - view: web
    label: Web
    images:
      - src: /projects/todo-rune/kanban.webp
        alt: >-
          OpenCode session with the Todo board open on the right, showing To do, Doing and Done
          columns and the Todo capsule in the sidebar.
        caption: Board in the side panel
      - src: /projects/todo-rune/kanban-panel.webp
        alt: >-
          Todo panel with the project selector, completed counter and three columns of cards.
        caption: Project panel
---
