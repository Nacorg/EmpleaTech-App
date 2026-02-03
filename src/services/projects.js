export const featuredProjects = [
  {
    id: 'salud-conecta',
    title: 'Salud Conecta',
    description:
      'App móvil y wearable de salud para Caixaforum con foco en seguimiento y bienestar.',
    tags: ['UX', 'Mobile', 'Wearables'],
    highlight: 'Experiencia de usuario + salud digital',
  },
  {
    id: 'crm-empresarial',
    title: 'CRM Empresarial Full Stack',
    description:
      'Plataforma CRM con Angular 18 y Spring Boot (Java 21) para equipos comerciales.',
    tags: ['Angular 18', 'Spring Boot', 'Java 21'],
    highlight: 'Arquitectura full stack',
  },
  {
    id: 'drs',
    title: 'DRS',
    description:
      'Interacción digital en Unity y ambientación 3D en mundo abierto.',
    tags: ['Unity', '3D', 'Experiencia interactiva'],
    highlight: 'Narrativa espacial + tiempo real',
  },
]

export const deepDiveProject = {
  title: 'DRS · Mundo abierto en Unity',
  subtitle: 'Interacción digital, vehículos y ambientación 3D',
  summary:
    'Experiencia en mundo abierto con personaje principal, coche, tanque y helicóptero. El jugador progresa desbloqueando piezas de puzle mientras explora y supera retos.',
  challenges: [
    'Diseñar controles intuitivos para personaje y vehículos diferentes.',
    'Mantener claridad visual entre cámaras y cambios de contexto.',
    'Guiar la progresión sin romper la exploración libre.',
  ],
  solutions: [
    'Controles consistentes con WASD + teclas de interacción.',
    'Sistema de cámaras alternables y menú de opciones rápido.',
    'Puzle progresivo con desbloqueo de vehículos.',
  ],
  features: [
    'Personaje con movimiento + ratón',
    'Coche y tanque con cámaras fijas o móviles',
    'Helicóptero con control avanzado de vuelo',
    'Menú de opciones y reinicio de circuito',
    'Easter egg oculto en exploración aérea',
  ],
  controls: [
    'Personaje: WASD + ratón, interactuar con E',
    'Coche/Tanque: WASD, cámaras con Q, disparo con clic izquierdo (tanque)',
    'Helicóptero: H entrar/salir, Enter motor, W/S acelerar',
    'Cámaras: 1 general, 2 centrada',
    'Menú: O abrir/cerrar',
  ],
  progression: [
    'Pieza 1: recta inicial con el personaje',
    'Pieza 2: completar vuelta en <2 min para desbloquear coche',
    'Pieza 3: carretera estrecha con el coche',
    'Pieza 4: montaña con tanque, disparando',
    'Pieza 5: montaña con helicóptero',
  ],
}

export const stack = [
  'Java',
  'Python',
  'Kotlin',
  'Spring Boot',
  'SQL (MySQL)',
  'Unity (C#)',
  'Angular (TypeScript)',
  'Svelte',
  'HTML, CSS, JavaScript',
  'D3',
  'Excel',
  'Trello',
  'Scrum',
  'Salesforce',
  'VirtualBox',
  'Power BI',
  'Figma',
  'Git y GitHub',
]

export const quickStats = [
  { label: 'Componentes', value: '18+' },
  { label: 'Tiempo de carga', value: '< 1s' },
  { label: 'Secciones', value: '4' },
]

export const categories = ['Todos', 'UI', 'Data', 'Product']

export const projectCategories = {
  'salud-conecta': 'Product',
  'crm-empresarial': 'Data',
  drs: 'UI',
}
