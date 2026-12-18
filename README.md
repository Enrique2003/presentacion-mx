# presentacion-mx · Sitio personal de Enrique Montaño

Sitio estático hecho con [Astro](https://astro.build). Se publica gratis en GitHub Pages con cada `git push` a `main` (`.github/workflows/deploy.yml`).

## Probar en tu computadora

Requiere Node.js 22 o superior.

```bash
npm install
npm run dev        # abre http://localhost:4321
npm run build      # genera la versión final en dist/
```

## Estructura

```
src/
  content/blog/        ← una entrada .md por archivo (las plantillas tienen draft: true)
  data/site.ts         ← nombre, LinkedIn, YouTube, TikTok, ruta del CV
  data/experiencia.ts  ← experiencia profesional y productos
  pages/               ← inicio, acerca-de-mi, blog, ligas, 404
  pages/blog/[...id].astro ← página de cada entrada (videos con reproductor)
  layouts/Base.astro   ← menú y pie de página
  styles/global.css    ← colores y tipografía (azul profundo)
public/
  img/enrique.jpg      ← foto (cámbiala por una de 800 × 800 px o más)
  descargas/           ← CV en PDF
.github/workflows/deploy.yml ← construye y publica en GitHub Pages
```

## Publicar una entrada

1. Copia `src/content/blog/plantilla-articulo.md` (o `plantilla-video.md`) con un nombre nuevo, por ejemplo `mi-primer-tutorial.md`. El nombre del archivo será la dirección: `/blog/mi-primer-tutorial/`.
2. Llena el encabezado y cambia `draft: true` por `draft: false`.
3. `git add . && git commit -m "Nueva entrada" && git push`.

Para un video, pon en `youtubeId` el código que aparece después de `watch?v=` en el enlace de YouTube. El video se reproduce dentro del sitio y tiene el botón "Ver en YouTube".

## Activar YouTube, TikTok o Play Store

En `src/data/site.ts` llena `youtube` o `tiktok` con la URL. Aparecen solos en el pie de página y en Ligas de interés.
