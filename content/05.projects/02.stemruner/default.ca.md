---
slug: stemruner
name: StemRuner
kind: propio
year: '2026'
summary: >-
  **Reproductor de pràctica musical per a escriptori**: marca un tram A-B, repeteix-lo, baixa la
  velocitat sense canviar el to i separa la cançó en pistes per practicar un instrument.
tags:
  - Rust
  - Rune
  - cpal
  - Symphonia
  - signalsmith-stretch
  - yt-dlp
  - MSIX
period: 2 — 11 desembre 2026
links:
  - label: Repositori de StemRuner
    href: 'https://github.com/BarbarianTarkus/StemRuner'
    kind: repo
problem: >-
  Els reproductors normals estan fets per escoltar una cançó sencera, no per repetir un compàs
  fins a dominar-lo. Volia **una eina on cada control servís per practicar**: bucles que
  sobreviuen al salt, velocitat sense perdre el to i separació de pistes a la mateixa finestra.
decisions:
  - >-
    **Bucles A-B i fragments amb nom**: es marquen i ajusten sobre la forma d'ona, es guarden com
    a fragments amb la seva velocitat, etiquetes, tall i unió, i el metrònom s'alinea amb la
    cançó i detecta tempo i compàs.
  - >-
    **Velocitat que respecta el to**: de 0,25× a 2× en passos de 0,05 amb signalsmith-stretch,
    global entre cançons i recordada per fragment; la descodificació és Rust pur amb Symphonia
    per a mp3, flac, wav, m4a i vídeo.
  - >-
    **Separació de pistes i mesclador**: instal·la un entorn portàtil amb audio-separator, tria
    model Demucs, MDX23C o BS-Roformer i separa en 2, 4 o 6 pistes; cada pista té la seva ona,
    volum, mute i solo i es mesclen en directe.
  - >-
    **Escrit en Rust amb Rune**: Rust 2024 sense `unsafe` al codi propi, interfície nativa GPU
    amb Rune i sortida d'àudio de Windows amb cpal; mode clar, fosc i OLED, espanyol i anglès i
    dreceres reasignables.
  - >-
    **Sense dependències externes per començar**: descarrega vídeo o àudio de YouTube amb yt-dlp
    instal·lat i verificat per SHA-256 dins de l'app, i s'empaqueta com a MSIX per a Windows 10
    1809 o posterior.
gallery:
  - view: web
    label: Web
    images:
      - src: /projects/stemruner/preview.webp
        alt: >-
          Finestra de StemRuner practicant una cançó: forma d'ona estèreo, marcadors A-B,
          biblioteca lateral, metrònom i control de velocitat.
        caption: Pràctica amb bucle A-B
      - src: /projects/stemruner/multitrack.webp
        alt: >-
          Mesclador multipista amb sis pistes separades (veus, bateria, baix, altres, guitarra i
          piano), cadascuna amb volum, mute i solo.
        caption: Mesclador de pistes
---
