// Datos generales del sitio. Cambia aquí y se actualiza en todas las páginas.
export const SITE = {
  name: 'Enrique Montaño',
  fullName: 'Enrique Montaño Espinoza',
  title: 'Enrique Montaño · Desarrollador Java',
  description: 'Construyo aplicaciones, soluciones reales y comparto el proceso. Desarrollador Java backend con más de 11 años de experiencia.',
  linkedin: 'https://www.linkedin.com/in/enrique-montano-espinoza',
  // Déjalos vacíos hasta que existan; se muestran solos cuando tengan valor.
  youtube: '',
  tiktok: '',
  cvFile: 'descargas/CV-Enrique-Montano-Espinoza.pdf',
};

// Une la ruta base del sitio (GitLab Pages puede publicar en /presentacion-mx/) con una ruta interna.
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

export const TYPES = {
  video: { label: 'Video · Curso', filter: 'Videos y cursos', icon: 'play' },
  proyecto: { label: 'Proyecto', filter: 'Proyectos', icon: 'code' },
  tutorial: { label: 'Tutorial', filter: 'Tutoriales', icon: 'book' },
  nota: { label: 'Nota', filter: 'Notas', icon: 'note' },
  recomendacion: { label: 'Recomendación', filter: 'Recomendaciones', icon: 'star' },
} as const;

export function formatDate(d: Date) {
  return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
