export interface Service {
  id: string;
  nombre: string;
  tagline: string;
  descripcion: string;
  precio: number;
  unidad: string;
  incluye: string[];
}

export interface Project {
  id: string;
  nombre: string;
  descripcion: string;
  tags: string[];
  repoUrl: string | null;
}

export const CONTACT_EMAIL = 'contacto@katanacreacionesweb.cl';
export const GITHUB_URL = 'https://github.com/catau1625';

export const SERVICES: Service[] = [
  {
    id: 'pagina-web',
    nombre: 'Página Web',
    tagline: 'Tu presencia online con filo de katana',
    descripcion:
      'Diseño y desarrollo de sitios web personalizados, responsivos y optimizados para buscadores.',
    precio: 350000,
    unidad: 'proyecto',
    incluye: ['Dominio y hosting orientado', 'Panel autoadministrable', 'Optimización SEO', 'Diseño responsivo'],
  },
  {
    id: 'aplicaciones',
    nombre: 'Aplicaciones',
    tagline: 'Apps que cortan la competencia',
    descripcion:
      'Desarrollo de aplicaciones web y móviles a medida: sistemas de gestión, tiendas online y más.',
    precio: 800000,
    unidad: 'proyecto',
    incluye: ['Autenticación de usuarios', 'Pagos y notificaciones', 'Sistemas de gestión', 'Tiendas online'],
  },
  {
    id: 'mantenimiento',
    nombre: 'Mantenimiento',
    tagline: 'Tu sitio protegido, siempre afilado',
    descripcion:
      'Soporte mensual: actualizaciones de seguridad, respaldos, monitoreo y cambios de contenido.',
    precio: 80000,
    unidad: 'mes',
    incluye: ['Actualizaciones de seguridad', 'Respaldos periódicos', 'Monitoreo de rendimiento', 'Atención de incidentes'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'forestia',
    nombre: 'ForestIA',
    descripcion: 'Plataforma de inteligencia artificial para el monitoreo y gestión de bosques nativos.',
    tags: ['Python', 'IA'],
    repoUrl: 'https://github.com/catau1625/ForestIA',
  },
  {
    id: 'wisapp',
    nombre: 'Wisapp',
    descripcion: 'Aplicación de mensajería inteligente con asistente de IA integrado para equipos de trabajo.',
    tags: ['Mensajería', 'IA'],
    repoUrl: null,
  },
  {
    id: 'concetour3d',
    nombre: 'ConceTour3D',
    descripcion: 'Tour virtual 3D interactivo de la ciudad de Concepción con puntos de interés y realidad aumentada.',
    tags: ['3D', 'Turismo'],
    repoUrl: 'https://github.com/catau1625/conceTour3D',
  },
];
