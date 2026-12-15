---
slug: betterdsget
name: BetterDSGet
kind: propio
year: '2026'
summary: >-
  **Cliente nativo de Android para Synology Download Station**: gestiona descargas, RSS, búsqueda
  BT y ajustes del NAS desde el móvil, sin la app heredada.
tags:
  - Kotlin
  - Android
  - Jetpack Compose
  - Material 3
  - Synology NAS
  - OkHttp
  - Glance
period: 28 noviembre — 14 diciembre 2026
links:
  - label: Repositorio de BetterDSGet
    href: 'https://github.com/BarbarianTarkus/BetterDSGet'
    kind: repo
problem: >-
  La app oficial de Synology para Download Station se ha quedado atrás: sin notificaciones, sin
  sincronización en segundo plano y sin widgets. Quería **un cliente nativo que hablara
  directamente con la API de DSM** y cubriera el día a día de gestionar descargas desde el móvil.
decisions:
  - >-
    **Cliente directo de la API web de DSM**: un módulo `:dsm` independiente habla con el NAS por
    OkHttp y kotlinx.serialization, con verificación en dos pasos, dispositivo de confianza y
    fijado del certificado.
  - >-
    **Control completo de las descargas**: lista de tareas con refresco configurable, pausa,
    reanudación, borrado, finalización forzada, cambio de destino y detalle con archivos,
    trackers y pares; además, alta desde enlaces, magnets, eD2k y archivos `.torrent` o `.nzb`.
  - >-
    **RSS, búsqueda BT y eMule**: los feeds y sus elementos envían tareas a la cola, la búsqueda
    BT consulta los índices del NAS con orden y categorías, y los ajustes cubren cuotas de
    velocidad, eMule y carpetas.
  - >-
    **Pensado para Android**: Compose y Material 3 con temas Monet, diseño adaptativo para móvil,
    plegables y tablet, navegador integrado que captura enlaces, bloqueo con código o huella,
    avisos en segundo plano con WorkManager y dos widgets de Glance.
  - >-
    **Sin nube ni telemetría**: GPL-3.0, credenciales solo en el dispositivo y conexión directa
    por LAN o DDNS, sin pasar por QuickConnect; el módulo DSM se prueba contra un servidor HTTP
    simulado.
gallery:
  - view: web
    label: Tablet
    images:
      - src: /projects/betterdsget/tablet-split.webp
        alt: >-
          Vista dividida en tablet con la lista de descargas a la izquierda y el detalle de Debian
          12 netinst a la derecha.
        caption: Tablet en vista dividida
  - view: mobile
    label: Móvil
    images:
      - src: /projects/betterdsget/downloads.webp
        alt: >-
          Lista de descargas con filtros, resumen de velocidad y tareas activas, finalizadas y en
          pausa.
        caption: Lista de descargas
      - src: /projects/betterdsget/task-detail.webp
        alt: >-
          Detalle de una tarea con progreso, velocidad, ratio, pares, destino y pestañas.
        caption: Detalle de la tarea
      - src: /projects/betterdsget/new-download.webp
        alt: Pantalla de nueva descarga con enlaces o magnet y subida de archivo.
        caption: Nueva descarga
      - src: /projects/betterdsget/bt-search.webp
        alt: Búsqueda de torrents en los índices del NAS con orden y categorías.
        caption: Búsqueda BT
---
