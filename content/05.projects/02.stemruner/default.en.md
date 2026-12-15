---
slug: stemruner
name: StemRuner
kind: propio
year: '2026'
summary: >-
  **Desktop music practice player**: mark an A-B span, loop it, slow it down without touching the
  pitch, and split the song into stems to practise one instrument at a time.
tags:
  - Rust
  - Rune
  - cpal
  - Symphonia
  - signalsmith-stretch
  - yt-dlp
  - MSIX
period: 2 — 11 December 2026
links:
  - label: StemRuner repository
    href: 'https://github.com/BarbarianTarkus/StemRuner'
    kind: repo
problem: >-
  Regular players are made to listen to a whole song, not to repeat a bar until you own it. I
  wanted **a tool where every control served practice**: loops that survive seeks, speed without
  losing pitch and stem separation in the same window.
decisions:
  - >-
    **A-B loops and named fragments**: drag and adjust them on the waveform and save them as
    fragments with their own speed, tags, cut and merge, while the metronome locks to the song
    and detects tempo and time signature.
  - >-
    **Pitch-preserved speed**: 0.25× to 2× in 0.05 steps with signalsmith-stretch, global across
    songs and remembered per fragment; decoding is pure Rust with Symphonia for mp3, flac, wav,
    m4a and video.
  - >-
    **Stem separation and mixer**: install a portable audio-separator environment, pick Demucs,
    MDX23C or BS-Roformer and split into 2, 4 or 6 stems; each lane has its own wave, volume,
    mute and solo and the engine mixes them live.
  - >-
    **Written in Rust with Rune**: Rust 2024 with no `unsafe` in its own code, a native GPU UI
    with Rune and Windows audio output through cpal; light, dark and OLED themes, Spanish and
    English, and remappable shortcuts.
  - >-
    **No external dependencies to start**: download video or audio from YouTube with yt-dlp
    installed and SHA-256 verified inside the app, and install it as an MSIX package on Windows
    10 1809 or later.
gallery:
  - view: web
    label: Web
    images:
      - src: /projects/stemruner/preview.webp
        alt: >-
          StemRuner practising a song: stereo waveform, A-B markers, side library, metronome and
          speed control.
        caption: A-B loop practice
      - src: /projects/stemruner/multitrack.webp
        alt: >-
          Multitrack mixer with six separated stems (vocals, drums, bass, other, guitar and
          piano), each with volume, mute and solo.
        caption: Stem mixer
---
