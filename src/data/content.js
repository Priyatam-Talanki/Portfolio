// Single source of truth for all portfolio copy.

export const profile = {
  first: 'Priyatam',
  last: 'Talanki',
  roles: ['Creative Developer', 'CS Engineering Student', '3D Web Builder', 'Founder, Webwright Studio'],
  location: 'India',
  timezone: 'Asia/Kolkata',
  photo: '/assets/priyatam.jpg',
  avatar: '/assets/priyatam-pixel.svg',
  intro:
    'I design and engineer interactive web experiences — where clean software meets motion, 3D and a little bit of wonder.',
};

export const about = {
  statement:
    'I am a Computer Science Engineering student who treats the browser like a canvas. I build software that is technically rigorous and visually alive — from AI tools that make legal documents readable, to studio websites and platforms that connect people through what they know.',
  pillars: [
    { title: 'Core Computing', desc: 'Data structures, algorithms, systems and full-stack software development.' },
    { title: 'Creative Development', desc: 'Real-time 3D, WebGL / Three.js, shaders, motion and interface design.' },
    { title: 'Engineering & Aviation', desc: 'Aerospace concepts, autonomous systems, UAVs and VTOL aircraft.' },
    { title: 'Experimental Tech', desc: 'Artificial intelligence, generative systems and rapid prototyping.' },
  ],
};

export const skills = [
  {
    group: 'Creative & 3D',
    items: [
      { name: 'Three.js / WebGL', level: 4, note: 'Scenes, cameras, custom geometry, shaders' },
      { name: 'GLSL & Creative Coding', level: 3, note: 'Vertex / fragment shaders, procedural systems' },
      { name: 'UI / UX & Motion', level: 4, note: 'Design systems, micro-interactions, scroll motion' },
      { name: 'Blender & 3D Modelling', level: 2, note: 'Low-poly modelling, glTF pipeline' },
    ],
  },
  {
    group: 'Engineering',
    items: [
      { name: 'JavaScript / TypeScript', level: 4, note: 'Modern async architecture, strict typing' },
      { name: 'React', level: 4, note: 'Hooks, state, component architecture' },
      { name: 'HTML / CSS / Tailwind', level: 4, note: 'Responsive layout, animation' },
      { name: 'Node.js & Express', level: 3, note: 'APIs, server logic, databases' },
      { name: 'Python', level: 3, note: 'Scripting, algorithms, data' },
      { name: 'C / C++', level: 2, note: 'Memory fundamentals, problem solving' },
    ],
  },
  {
    group: 'Tools & Systems',
    items: [
      { name: 'Git & GitHub', level: 4, note: 'Version control, collaborative workflows' },
      { name: 'Vite & Build Tooling', level: 4, note: 'Bundling, optimisation, production builds' },
      { name: 'Web Audio API', level: 3, note: 'Procedural sound synthesis' },
      { name: 'Autonomous / UAV Concepts', level: 2, note: 'Flight dynamics, VTOL, robotics (research)' },
    ],
  },
];

export const projects = [
  {
    id: 'legal-demystifier',
    morph: 3,
    title: 'Legal Demystifier',
    category: 'AI · Legal Tech',
    year: '2024',
    summary:
      'An intelligent legal-document platform that turns dense contracts into plain language — extracting obligations, flagging risky clauses and answering questions about the document.',
    stack: ['React', 'TypeScript', 'NLP / AI', 'Node.js', 'Tailwind CSS'],
    features: [
      'Clause extraction with plain-language explanations',
      'Risk highlighting for ambiguous obligations',
      'Document-aware question answering',
    ],
    demo: '',
    code: 'https://github.com/priyatam-talanki',
  },
  {
    id: 'webwright-studio',
    morph: 4,
    title: 'Webwright Studio',
    category: 'Freelance Studio · Web',
    year: '2024',
    summary:
      'My freelance web studio. Bespoke, high-performance websites for brands — crafted layouts, fluid motion and engineering that loads fast.',
    stack: ['React', 'Vite', 'Motion Design', 'Tailwind CSS'],
    features: [
      'Custom responsive layouts for modern brands',
      'Scroll-driven reveals and micro-interactions',
      'Optimised production builds and fast loads',
    ],
    demo: 'https://webwright-studio.talanki.in',
    code: '',
  },
  {
    id: 'swaplyone',
    morph: 5,
    title: 'Swaplyone',
    category: 'Full-Stack · Skill Exchange',
    year: '2024',
    summary:
      'A peer-to-peer skill exchange platform. People trade what they know for what they want to learn — matched by interests and availability.',
    stack: ['React', 'Node.js', 'Express', 'Database', 'Tailwind CSS'],
    features: [
      'Skill matching by interests and availability',
      'Session scheduling and collaboration dashboard',
      'Reputation system with verifiable skill tags',
    ],
    demo: '',
    code: 'https://github.com/priyatam-talanki',
  },
];

export const interests = [
  {
    title: 'Technology & Computing',
    desc: 'Core computer science, systems, AI and experimental software architecture.',
    points: ['Full-stack systems', 'Artificial intelligence & ML', 'Emerging & future computing', 'Prototyping'],
  },
  {
    title: 'Creative Development',
    desc: 'Digital art, 3D web environments, creative coding and seamless micro-interactions.',
    points: ['Interactive 3D web', 'Generative math systems', 'Human-computer interfaces', 'Spatial storytelling'],
  },
  {
    title: 'Engineering & Aviation',
    desc: 'Aeronautical engineering, autonomous aerial robotics and VTOL aerodynamics.',
    points: ['Aerospace technology', 'Autonomous navigation', 'UAV & VTOL concepts', 'Flight mechanics'],
  },
];

export const journey = [
  {
    period: '2023 — Now',
    title: 'Founder & Creative Developer',
    place: 'Webwright Studio',
    desc: 'Designing and building websites for clients, and researching interactive 3D on the web with Three.js, shaders and Web Audio.',
  },
  {
    period: '2022 — Now',
    title: 'B.Tech, Computer Science & Engineering',
    place: 'Engineering University',
    desc: 'Data structures, algorithms, operating systems, networks and full-stack development. Active in technical clubs and creative engineering projects.',
  },
];

export const contact = {
  email: 'talankipriyatam2006@gmail.com',
  whatsapp: '918977442978',
  whatsappDisplay: '+91 89774 42978',
  github: 'https://github.com/priyatam-talanki',
  linkedin: 'https://linkedin.com/in/priyatam-talanki',
  studio: 'https://webwright-studio.talanki.in',
  status: 'Open to internships, freelance projects and collaborations',
};
