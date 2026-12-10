// ============================================================
//  TU CONTENIDO — EDITA ESTE ARCHIVO Y LA WEB ENTERA SE ACTUALIZA
// ============================================================
//  Todo lo personal de la web vive aquí: tu nombre, tu historia,
//  tus proyectos, tus metas y tus redes. Cambia los textos entre
//  comillas y guarda: la web se recarga sola.
//
//  Cada texto tiene dos versiones: `es` (español) y `en` (inglés).
// ============================================================

export type Lang = 'es' | 'en'
export type Localized = Record<Lang, string>

// ------------------------------------------------------------
// 1. TU IDENTIDAD
//    `handle` es tu nombre de marca: aparece en la portada, el
//    menú, el pie de página y las redes. Cuando decidas el tuyo,
//    cámbialo aquí una sola vez y se actualiza en todas partes.
// ------------------------------------------------------------
export const identity = {
  handle: 'gomezz.exe',
  nombre: 'Adrián',
  tagline: {
    es: 'Programando mi futuro.',
    en: 'Coding my future.',
  },
  lemaSecundario: {
    es: 'El futuro se construye.',
    en: 'The future is built.',
  },
  intro: {
    es: 'Soy un adolescente de España que construye tecnología de verdad: herramientas con IA, apps y webs — mientras estudio. Estoy documentando todo el camino, de cero a algo grande, para demostrar que la edad es solo un número.',
    en: 'I am a teenager from Spain building real technology: AI tools, apps and websites — while still in school. I am documenting the whole journey, from zero to something big, to prove age is just a number.',
  },
  terminalLines: {
    es: [
      '> whoami',
      'adrián — builder adolescente',
      '> cat sueño.txt',
      'construir algo grande. documentarlo todo.',
      '> ./empezar --ahora',
    ],
    en: [
      '> whoami',
      'adrián — teenage builder',
      '> cat dream.txt',
      'build something big. document everything.',
      '> ./start --now',
    ],
  },
}

// ------------------------------------------------------------
// 2. TU HISTORIA — la línea de tiempo de la sección "Mi historia"
//    Cada etapa tiene año/época (etiqueta pequeña), título y texto.
// ------------------------------------------------------------
export interface StoryStep {
  tag: Localized
  title: Localized
  text: Localized
}

export const story: StoryStep[] = [
  {
    tag: { es: 'El principio', en: 'The beginning' },
    title: { es: 'Destornillador en mano', en: 'Screwdriver in hand' },
    text: {
      es: 'De pequeño desmontaba todo lo que caía en mis manos. Necesitaba entender cómo funcionaban las cosas por dentro — y esa curiosidad nunca se fue.',
      en: 'As a kid I took apart everything I could get my hands on. I needed to understand how things worked inside — and that curiosity never left.',
    },
  },
  {
    tag: { es: 'La chispa', en: 'The spark' },
    title: { es: 'Un creator me lo enseñó', en: 'A creator showed me' },
    text: {
      es: 'Un día vi a alguien en YouTube construyendo cosas increíbles con código. Pensé: "si él puede, yo también". Esa noche escribí mis primeras líneas.',
      en: 'One day I saw someone on YouTube building incredible things with code. I thought: "if he can, so can I". That night I wrote my first lines.',
    },
  },
  {
    tag: { es: 'Ahora', en: 'Now' },
    title: { es: 'Construyo de verdad', en: 'I build for real' },
    text: {
      es: 'Herramientas con IA, apps móviles, webs — proyectos reales que la gente puede usar. Todo mientras estudio, aprendiendo en público, enseñando los errores también.',
      en: 'AI tools, mobile apps, websites — real projects people can use. All while studying, learning in public, showing the mistakes too.',
    },
  },
  {
    tag: { es: 'El sueño', en: 'The dream' },
    title: { es: 'De cero a algo grande', en: 'From zero to big' },
    text: {
      es: 'Fundar mi propia empresa. Trabajar en la gran tecnología. Y sobre todo: animar a otros a perseguir sus sueños como yo persigo los míos. Este canal es la prueba.',
      en: 'Found my own company. Work in big tech. And above all: push others to chase their dreams like I chase mine. This channel is the proof.',
    },
  },
]

// ------------------------------------------------------------
// 3. TUS PROYECTOS — cada uno tiene su propia página con el porqué.
//    Para añadir uno nuevo copia un bloque entero y edítalo.
//    `estado`: 'activo' | 'construyendo' | 'idea'
//    `url`: enlace al proyecto (o null si aún no es público)
//    `descargas`: enlaces de descarga del proyecto. Cuando subas
//    el ejecutable/APK a GitHub Releases, Drive o donde sea, pega
//    aquí la URL real. Mientras la url sea '#', el botón aparece
//    como "próximamente" — así los visitantes saben que viene.
// ------------------------------------------------------------
export interface Download {
  label: Localized
  url: string
}

export interface Project {
  id: string
  emoji: string
  nombre: string
  estado: 'activo' | 'construyendo' | 'idea'
  url: string | null
  queEs: Localized
  porQue: Localized
  tech: string[]
  descargas: Download[]
  // Capturas reales del proyecto — archivos en `public/proyectos/`.
  // Se muestran en la página individual dentro de un marco de navegador.
  capturas: string[]
}

export const projects: Project[] = [
  {
    id: 'cliplab',
    emoji: '🎬',
    nombre: 'ClipLab',
    estado: 'activo',
    url: null,
    queEs: {
      es: 'Mi editor de clips con IA: convierte videos largos en shorts verticales automáticamente — encuentra los mejores momentos, les pone subtítulos, efectos de sonido, voz de gancho y los renderiza listos para subir.',
      en: 'My AI clip editor: turns long videos into vertical shorts automatically — finds the best moments, adds captions, sound effects, hook voiceover and renders them ready to upload.',
    },
    porQue: {
      es: 'Porque editar shorts a mano consume horas, y quería que una máquina entendiera qué momentos importan de verdad. Es la herramienta que edita los clips de mi propio canal — la uso yo antes que nadie.',
      en: 'Because editing shorts by hand eats hours, and I wanted a machine that understands which moments actually matter. It is the tool that edits my own channel clips — I use it before anyone else.',
    },
    tech: ['Python', 'FastAPI', 'Whisper', 'LangGraph', 'FFmpeg', 'React'],
    descargas: [
      { label: { es: 'Descargar para Windows', en: 'Download for Windows' }, url: '#' },
      { label: { es: 'Ver código fuente', en: 'View source code' }, url: '#' },
    ],
    capturas: ['/proyectos/cliplab.png'],
  },
  {
    id: 'apps',
    emoji: '📱',
    nombre: 'Apps de aprendizaje',
    estado: 'activo',
    url: null,
    queEs: {
      es: 'Apps móviles para aprender idiomas de forma distinta: práctica real en el bolsillo en lugar de fichas aburridas.',
      en: 'Mobile apps to learn languages differently: real practice in your pocket instead of boring flashcards.',
    },
    porQue: {
      es: 'Porque aprendo mejor construyendo la herramienta que usando la de otros. Si la necesito yo, la construyo yo — y de paso le sirve a más gente.',
      en: 'Because I learn better by building the tool than by using someone else\'s. If I need it, I build it — and it ends up helping more people.',
    },
    tech: ['Kotlin', 'Android', 'IA'],
    descargas: [
      { label: { es: 'Descargar APK Android', en: 'Download Android APK' }, url: '#' },
    ],
    capturas: [],
  },
  {
    id: 'webs',
    emoji: '🌐',
    nombre: 'StudyOS y herramientas web',
    estado: 'activo',
    url: null,
    queEs: {
      es: 'Herramientas web para organizar el estudio y el trabajo: sistemas que convierten caos en plan.',
      en: 'Web tools to organize study and work: systems that turn chaos into a plan.',
    },
    porQue: {
      es: 'Porque compaginar instituto y proyectos exige un sistema — y los que existían no me servían. Así que me hice el mío.',
      en: 'Because balancing school and projects demands a system — and the existing ones did not work for me. So I built my own.',
    },
    tech: ['React', 'TypeScript', 'Node'],
    descargas: [
      { label: { es: 'Abrir StudyOS', en: 'Open StudyOS' }, url: '#' },
    ],
    capturas: ['/proyectos/studyos.png'],
  },
  {
    id: 'ingles',
    emoji: '🎧',
    nombre: 'Curso de inglés interactivo',
    estado: 'activo',
    url: null,
    queEs: {
      es: 'Herramientas interactivas de listening y conversación para dominar el inglés de verdad, no solo aprobarlo.',
      en: 'Interactive listening and conversation tools to actually master English, not just pass it.',
    },
    porQue: {
      es: 'Porque el inglés es el idioma de la tecnología — y si quiero llegar grande, tiene que ser una ventaja, no una barrera.',
      en: 'Because English is the language of technology — and if I want to go big, it has to be an advantage, not a barrier.',
    },
    tech: ['JavaScript', 'Web Audio', 'IA'],
    descargas: [
      { label: { es: 'Abrir las herramientas', en: 'Open the tools' }, url: '#' },
    ],
    capturas: [],
  },
]

// ------------------------------------------------------------
// 4. TUS METAS PÚBLICAS — el roadmap que se va tachando.
//    Cuando cumplas una, cambia `hecho` a true y celebra.
//    `progreso` (0-100) dibuja la barra de las que están en camino.
// ------------------------------------------------------------
export interface Goal {
  texto: Localized
  hecho: boolean
  progreso: number
}

export const goals: Goal[] = [
  {
    texto: { es: 'Lanzar mi primer video en YouTube', en: 'Launch my first YouTube video' },
    hecho: false,
    progreso: 60,
  },
  {
    texto: { es: 'Conseguir mis primeros 100 suscriptores', en: 'Reach my first 100 subscribers' },
    hecho: false,
    progreso: 0,
  },
  {
    texto: { es: 'Crear mi primer video viral', en: 'Make my first viral video' },
    hecho: false,
    progreso: 0,
  },
  {
    texto: { es: 'Llegar a 1.000 suscriptores', en: 'Reach 1,000 subscribers' },
    hecho: false,
    progreso: 0,
  },
  {
    texto: { es: 'Construir 10 proyectos reales', en: 'Build 10 real projects' },
    hecho: false,
    progreso: 40,
  },
  {
    texto: { es: 'Vivir de lo que construyo', en: 'Make a living from what I build' },
    hecho: false,
    progreso: 0,
  },
]

// ------------------------------------------------------------
// 5. TUS REDES — pon tu usuario real en `handle` y la URL entera.
//    Las que aún no existan: deja la url como está y cámbiala
//    cuando abras la cuenta.
// ------------------------------------------------------------
export interface Social {
  id: string
  nombre: string
  handle: string
  url: string
  descripcion: Localized
}

export const socials: Social[] = [
  {
    id: 'youtube',
    nombre: 'YouTube',
    handle: '@tu_canal',
    url: 'https://youtube.com',
    descripcion: {
      es: 'El centro de todo: mi journey construyendo tech',
      en: 'The center of it all: my journey building tech',
    },
  },
  {
    id: 'tiktok',
    nombre: 'TikTok',
    handle: '@tu_usuario',
    url: 'https://tiktok.com',
    descripcion: {
      es: 'Clips cortos del proceso — editados con ClipLab',
      en: 'Short clips of the process — edited with ClipLab',
    },
  },
  {
    id: 'instagram',
    nombre: 'Instagram',
    handle: '@tu_usuario',
    url: 'https://instagram.com',
    descripcion: {
      es: 'Reels y el día a día detrás de las cámaras',
      en: 'Reels and everyday behind the scenes',
    },
  },
  {
    id: 'x',
    nombre: 'X / Twitter',
    handle: '@tu_usuario',
    url: 'https://x.com',
    descripcion: {
      es: 'Lo que aprendo, en público y en directo',
      en: 'What I learn, in public and live',
    },
  },
  {
    id: 'github',
    nombre: 'GitHub',
    handle: 'tu-usuario',
    url: 'https://github.com',
    descripcion: {
      es: 'El código de todo lo que construyo',
      en: 'The code behind everything I build',
    },
  },
]

// ------------------------------------------------------------
// 6. TEXTOS DE LA INTERFAZ — menús, botones y cabeceras de sección
// ------------------------------------------------------------
export const ui = {
  nav: {
    historia: { es: 'Historia', en: 'Story' },
    proyectos: { es: 'Proyectos', en: 'Projects' },
    metas: { es: 'Metas', en: 'Goals' },
    redes: { es: 'Redes', en: 'Socials' },
  },
  hero: {
    botonPrincipal: { es: 'Sígueme el viaje', en: 'Follow the journey' },
    botonSecundario: { es: 'Ver proyectos', en: 'See projects' },
    scrollHint: { es: 'desliza', en: 'scroll' },
  },
  secciones: {
    historia: {
      titulo: { es: 'Mi historia', en: 'My story' },
      sub: {
        es: 'De desmontar cacharros a construir el futuro',
        en: 'From taking things apart to building the future',
      },
    },
    proyectos: {
      titulo: { es: 'Lo que he construido', en: 'What I have built' },
      sub: {
        es: 'Cada proyecto con su porqué — porque el motivo importa más que el código',
        en: 'Every project with its why — because the reason matters more than the code',
      },
    },
    metas: {
      titulo: { es: 'Las metas, en público', en: 'The goals, in public' },
      sub: {
        es: 'Aquí no se esconde nada: esto es lo que persigo y cómo va',
        en: 'Nothing hidden here: this is what I am chasing and how it is going',
      },
    },
    redes: {
      titulo: { es: 'Encuéntrame en todas partes', en: 'Find me everywhere' },
      sub: {
        es: 'El journey se cuenta mejor donde estás tú',
        en: 'The journey is better told where you are',
      },
    },
  },
  proyectos: {
    porQue: { es: '¿Por qué existe?', en: 'Why does it exist?' },
    verProyecto: { es: 'Ver proyecto', en: 'View project' },
    verMas: { es: 'Conocer el proyecto', en: 'Explore the project' },
    descargas: { es: 'Descargas', en: 'Downloads' },
    proximamente: { es: 'Próximamente', en: 'Coming soon' },
    volver: { es: 'Volver a proyectos', en: 'Back to projects' },
    estados: {
      activo: { es: 'En activo', en: 'Active' },
      construyendo: { es: 'Construyendo', en: 'Building' },
      idea: { es: 'Idea', en: 'Idea' },
    } as Record<Project['estado'], Localized>,
  },
  home: {
    explora: { es: 'Explora la web', en: 'Explore the site' },
    teaserHistoria: {
      es: 'De cacharreo de pequeño a builder adolescente',
      en: 'From childhood tinkering to teenage builder',
    },
    teaserProyectos: {
      es: 'Herramientas reales construidas con IA y código',
      en: 'Real tools built with AI and code',
    },
    teaserMetas: {
      es: 'El roadmap público: lo que persigo y cómo va',
      en: 'The public roadmap: what I chase and how it goes',
    },
    teaserRedes: {
      es: 'Sígueme el viaje donde estés',
      en: 'Follow the journey wherever you are',
    },
  },
  metas: {
    cumplida: { es: 'cumplida', en: 'done' },
    enCamino: { es: 'en camino', en: 'in progress' },
    pendiente: { es: 'pendiente', en: 'pending' },
  },
  footer: {
    linea: {
      es: 'Hecho con código, café y mucha ambición.',
      en: 'Made with code, coffee and a lot of ambition.',
    },
    derechos: {
      es: 'Construyendo en público desde España',
      en: 'Building in public from Spain',
    },
  },
}
