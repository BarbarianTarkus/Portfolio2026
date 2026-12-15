---
slug: betterdsget
name: BetterDSGet
kind: propio
year: '2026'
summary: >-
  **Native Android client for Synology Download Station**: manage your NAS downloads, RSS, BT
  search and server settings from the phone, without the legacy app.
tags:
  - Kotlin
  - Android
  - Jetpack Compose
  - Material 3
  - Synology NAS
  - OkHttp
  - Glance
period: 28 November — 14 December 2026
links:
  - label: BetterDSGet repository
    href: 'https://github.com/BarbarianTarkus/BetterDSGet'
    kind: repo
problem: >-
  The official Synology app for Download Station has fallen behind: no notifications, no
  background sync and no widgets. I wanted **a native client that talked directly to the DSM
  API** and covered the everyday job of managing downloads from the phone.
decisions:
  - >-
    **Direct DSM Web API client**: a standalone `:dsm` module talks to the NAS over OkHttp and
    kotlinx.serialization, with two-factor verification, trusted devices and certificate pinning.
  - >-
    **Full download control**: a task list with configurable polling, pause, resume, delete,
    force complete, change destination and a detail view with files, trackers and peers; plus new
    tasks from links, magnets, eD2k and `.torrent` or `.nzb` uploads.
  - >-
    **RSS, BT search and eMule**: feeds and their items send tasks straight to the queue, BT
    search queries the NAS indexes with sorting and categories, and settings cover speed limits,
    eMule and folders.
  - >-
    **Built for Android**: Compose and Material 3 with Monet themes, an adaptive layout for
    phones, foldables and tablets, an in-app browser that catches links, passcode or fingerprint
    lock, WorkManager background notifications and two Glance widgets.
  - >-
    **No cloud or telemetry**: GPL-3.0, credentials stay on the device and connections go direct
    over LAN or DDNS, without QuickConnect; the DSM module is tested against a mock HTTP server.
gallery:
  - view: web
    label: Tablet
    images:
      - src: /projects/betterdsget/tablet-split.webp
        alt: >-
          Split view on a tablet with the download list on the left and the Debian 12 netinst
          task detail on the right.
        caption: Tablet split view
  - view: mobile
    label: Mobile
    images:
      - src: /projects/betterdsget/downloads.webp
        alt: >-
          Download list with filters, a speed summary and active, completed and paused tasks.
        caption: Download list
      - src: /projects/betterdsget/task-detail.webp
        alt: >-
          Task detail with progress, speed, ratio, peers, destination and tabs.
        caption: Task detail
      - src: /projects/betterdsget/new-download.webp
        alt: New download screen with links or magnets and file upload.
        caption: New download
      - src: /projects/betterdsget/bt-search.webp
        alt: Torrent search across the NAS indexes with sorting and categories.
        caption: BT search
---
