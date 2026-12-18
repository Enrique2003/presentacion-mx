---
# PLANTILLA para un video. Cópiala, cambia el nombre del archivo y pon draft: false para publicarla.
title: "Mi primer curso · Episodio 1: tema del episodio"
description: "Qué se aprende en este episodio y para quién es."
date: 2027-01-15
type: video
draft: true
youtubeId: "ID_DEL_VIDEO"        # lo que va después de watch?v= en el enlace de YouTube
duration: "18:40"
course: "mi-primer-curso"        # el mismo valor en todos los episodios del curso
episode: 1
chapters:
  - { time: "00:00", title: "Introducción" }
  - { time: "02:15", title: "Primer tema" }
  - { time: "07:40", title: "Segundo tema" }
resources:
  - { label: "Código del episodio", url: "https://gitlab.com/", kind: "Repositorio" }
---

Aquí van las notas del episodio: explicaciones extra, fragmentos de código y aclaraciones que no caben en el video.

```java
System.out.println("Hola desde el episodio 1");
```
