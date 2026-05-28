// ── NAVIGATION ──────────────────────────────────────
export const NAV_LINKS = ['home', 'about', 'skills', 'projects', 'contact'];

// ── SKILLS ──────────────────────────────────────────
export const SKILLS = [
  {
    icon: '⚛️',
    name: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'HTML5', 'CSS3'],
    bars: [
      { label: 'React / Next.js', pct: 90 },
      { label: 'TypeScript', pct: 78 },
    ],
  },
  {
    icon: '🛠️',
    name: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'PostgreSQL', 'Firebase'],
    bars: [
      { label: 'Node / Express', pct: 82 },
      { label: 'Databases', pct: 74 },
    ],
  },
  {
    icon: '🎨',
    name: 'UI & Tools',
    items: ['Figma', 'Git', 'GitHub', 'Vite', 'Vercel', 'Netlify', 'VS Code'],
    bars: [
      { label: 'Design to Code', pct: 86 },
      { label: 'DevOps / Deploy', pct: 70 },
    ],
  },
];

// ── PROJECTS ─────────────────────────────────────────
export const PROJECTS = [
  {
    emoji: '💰',
    gradient: 'linear-gradient(135deg, #0a1628, #0d2040)',
    name: 'FinTracker',
    year: '2025',
    description:
      'Personal finance dashboard to track income, expenses and investments — with interactive charts, budget goals and monthly insights.',
    stack: ['React', 'Node.js', 'MongoDB', 'Chart.js', 'Tailwind'],
    demo: 'https://fintracker-demo.vercel.app',
    code: 'https://github.com/khushpatel0514/fintracker',
  },
  {
    emoji: '🛒',
    gradient: 'linear-gradient(135deg, #130a28, #200d40)',
    name: 'ShopNest',
    year: '2025',
    description:
      'Full-stack e-commerce platform with product search, cart, Razorpay integration and an admin dashboard for inventory management.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Razorpay', 'Prisma'],
    demo: 'https://shopnest-demo.vercel.app',
    code: 'https://github.com/khushpatel0514/shopnest',
  },
  {
    emoji: '📝',
    gradient: 'linear-gradient(135deg, #0a2218, #0d3020)',
    name: 'TaskFlow',
    year: '2024',
    description:
      'Kanban project management app with drag-and-drop boards, team collaboration, real-time updates via WebSockets and deadline tracking.',
    stack: ['React', 'Socket.io', 'Express', 'MongoDB', 'DnD Kit'],
    demo: 'https://taskflow-demo.vercel.app',
    code: 'https://github.com/khushpatel0514/taskflow',
  },
  {
    emoji: '🌤️',
    gradient: 'linear-gradient(135deg, #0a1a28, #122030)',
    name: 'WeatherNow',
    year: '2024',
    description:
      'Beautiful weather app with 7-day forecasts, hourly breakdowns, city search, geolocation and animated weather illustrations.',
    stack: ['React', 'OpenWeather API', 'Framer Motion', 'Tailwind'],
    demo: 'https://weathernow-kp.vercel.app',
    code: 'https://github.com/khushpatel0514/weathernow',
  },
];

// ── CONTACT ──────────────────────────────────────────
export const CONTACT_LINKS = [
  { icon: '✉️', label: 'khushpatel0514@gmail.com', href: 'mailto:khushpatel0514@gmail.com' },
  { icon: '📍', label: 'Gujarat, India', href: '#' },
  { icon: '🐙', label: 'github.com/khushpatel0514', href: 'https://github.com/khushpatel0514' },
  { icon: '💼', label: 'linkedin.com/in/khushpatel', href: 'https://linkedin.com/in/khushpatel' },
  { icon: '🐦', label: 'twitter.com/khushpatel_dev', href: 'https://twitter.com/khushpatel_dev' },
];

// ── HERO STATS ────────────────────────────────────────
export const HERO_STATS = [
  { num: '2+', label: 'Years Coding' },
  { num: '10+', label: 'Projects Built' },
  { num: '5+', label: 'Happy Clients' },
];

// ── ABOUT TAGS ────────────────────────────────────────
export const ABOUT_TAGS = [
  'React Enthusiast', 'Open Source', 'UI/UX Nerd',
  'Cricket Fan', 'Problem Solver', 'Fast Learner',
];
