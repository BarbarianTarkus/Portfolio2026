---
slug: stemruner
name: StemRuner
kind: propio
year: '2026'
summary: >-
  **Reproductor de práctica musical para escritorio**: marca un tramo A-B, repítelo, baja la
  velocidad sin cambiar el tono y separa la canción en pistas para practicar un instrumento.
tags:
  - Rust
  - Rune
  - cpal
  - Symphonia
  - signalsmith-stretch
  - yt-dlp
  - MSIX
period: 2 — 11 diciembre 2026
links:
  - label: Repositorio de StemRuner
    href: 'https://github.com/BarbarianTarkus/StemRuner'
    kind: repo
problem: >-
  Los reproductores normales están hechos para escuchar una canción entera, no para repetir un
  compás hasta dominarlo. Quería **una herramienta donde cada control sirviera para practicar**:
  bucles que sobreviven al salto, velocidad sin perder el tono y separación de pistas en la misma
  ventana.
decisions:
  - >-
    **Bucles A-B y fragmentos con nombre**: se marcan y ajustan sobre la forma de onda, se
    guardan como fragmentos con su velocidad, etiquetas, corte y unión, y el metrónomo se alinea
    con la canción y detecta tempo y compás.
  - >-
    **Velocidad que respeta el tono**: de 0,25× a 2× en pasos de 0,05 con signalsmith-stretch,
    global entre canciones y recordada por fragmento; la decodificación es Rust puro con
    Symphonia para mp3, flac, wav, m4a y vídeo.
  - >-
    **Separación de pistas y mezclador**: instala un entorno portátil con audio-separator, elige
    modelo Demucs, MDX23C o BS-Roformer y separa en 2, 4 o 6 pistas; cada pista tiene su onda,
    volumen, mute y solo y se mezclan en directo.
  - >-
    **Escrito en Rust con Rune**: Rust 2024 sin `unsafe` en el código propio, interfaz nativa GPU
    con Rune y salida de audio de Windows con cpal; modo claro, oscuro y OLED, español e inglés y
    atajos reasignables.
  - >-
    **Sin dependencias externas para empezar**: descarga vídeo o audio de YouTube con yt-dlp
    instalado y verificado por SHA-256 dentro de la app, y se empaqueta como MSIX para Windows 10
    1809 o posterior.
gallery:
  - view: web
    label: Web
    images:
      - src: /projects/stemruner/preview.webp
        alt: >-
          Ventana de StemRuner practicando una canción: forma de onda estéreo, marcadores A-B,
          biblioteca lateral, metrónomo y control de velocidad.
        caption: Práctica con bucle A-B
      - src: /projects/stemruner/multitrack.webp
        alt: >-
          Mezclador multipista con seis pistas separadas (voces, batería, bajo, otros, guitarra y
          piano), cada una con volumen, mute y solo.
        caption: Mezclador de pistas
---
