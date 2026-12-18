// @ts-check
import { defineConfig } from 'astro/config';

// En GitLab CI existe CI_PAGES_URL (p. ej. https://usuario.gitlab.io/presentacion-mx).
// De ahí salen el dominio y la ruta base. En tu computadora se usa la raíz.
const pagesUrl = process.env.CI_PAGES_URL ?? process.env.SITE_URL;
const parsed = pagesUrl ? new URL(pagesUrl) : null;

export default defineConfig({
  site: parsed ? parsed.origin : 'http://localhost:4321',
  base: parsed && parsed.pathname !== '/' ? parsed.pathname : '/',
  trailingSlash: 'ignore',
});
