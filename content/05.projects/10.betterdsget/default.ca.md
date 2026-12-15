---
slug: betterdsget
name: BetterDSGet
kind: propio
year: '2026'
summary: >-
  **Client natiu d'Android per a Synology Download Station**: gestiona baixades, RSS, cerca BT i
  ajustos del NAS des del mòbil, sense l'app heretada.
tags:
  - Kotlin
  - Android
  - Jetpack Compose
  - Material 3
  - Synology NAS
  - OkHttp
  - Glance
period: 28 novembre — 14 desembre 2026
links:
  - label: Repositori de BetterDSGet
    href: 'https://github.com/BarbarianTarkus/BetterDSGet'
    kind: repo
problem: >-
  L'app oficial de Synology per a Download Station s'ha quedat enrere: sense notificacions, sense
  sincronització en segon pla i sense widgets. Volia **un client natiu que parlés directament amb
  l'API de DSM** i cobrís el dia a dia de gestionar baixades des del mòbil.
decisions:
  - >-
    **Client directe de l'API web de DSM**: un mòdul `:dsm` independent parla amb el NAS per
    OkHttp i kotlinx.serialization, amb verificació en dos passos, dispositiu de confiança i
    fixació del certificat.
  - >-
    **Control complet de les baixades**: llista de tasques amb refresc configurable, pausa,
    represa, esborrat, finalització forçada, canvi de destí i detall amb fitxers, trackers i
    parells; a més, alta des d'enllaços, magnets, eD2k i fitxers `.torrent` o `.nzb`.
  - >-
    **RSS, cerca BT i eMule**: els feeds i els seus elements envien tasques a la cua, la cerca BT
    consulta els índexs del NAS amb ordre i categories, i els ajustos cobreixen quotes de
    velocitat, eMule i carpetes.
  - >-
    **Pensat per a Android**: Compose i Material 3 amb temes Monet, disseny adaptatiu per a mòbil,
    plegables i tauleta, navegador integrat que captura enllaços, bloqueig amb codi o empremta,
    avisos en segon pla amb WorkManager i dos widgets de Glance.
  - >-
    **Sense núvol ni telemetria**: GPL-3.0, credencials només al dispositiu i connexió directa
    per LAN o DDNS, sense passar per QuickConnect; el mòdul DSM es prova contra un servidor HTTP
    simulat.
gallery:
  - view: web
    label: Tauleta
    images:
      - src: /projects/betterdsget/tablet-split.webp
        alt: >-
          Vista dividida en tauleta amb la llista de baixades a l'esquerra i el detall de Debian
          12 netinst a la dreta.
        caption: Tauleta en vista dividida
  - view: mobile
    label: Mòbil
    images:
      - src: /projects/betterdsget/downloads.webp
        alt: >-
          Llista de baixades amb filtres, resum de velocitat i tasques actives, finalitzades i en
          pausa.
        caption: Llista de baixades
      - src: /projects/betterdsget/task-detail.webp
        alt: >-
          Detall d'una tasca amb progrés, velocitat, ràtio, parells, destí i pestanyes.
        caption: Detall de la tasca
      - src: /projects/betterdsget/new-download.webp
        alt: Pantalla de nova baixada amb enllaços o magnet i pujada de fitxer.
        caption: Nova baixada
      - src: /projects/betterdsget/bt-search.webp
        alt: Cerca de torrents als índexs del NAS amb ordre i categories.
        caption: Cerca BT
---
