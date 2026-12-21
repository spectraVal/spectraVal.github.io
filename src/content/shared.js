// Data that is the same in every language: names, links, tech names.
// Page text lives in en.js and id.js.

export const person = {
  name: 'Muhamad Rival Maulana',
  email: 'muhammadrivalmau@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/spectraVal' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhamadrivalmaulana' },
    { label: 'Instagram', href: 'https://instagram.com/_mrvlana' },
  ],
}

export const projectLinks = {
  sigap: {
    repo: 'https://github.com/Vextronode/sigap_app',
    demo: 'https://sigap-berdampak.widyatama.ac.id',
  },
  raft: { repo: 'https://github.com/spectraVal/RaftCraft' },
  movie: { repo: 'https://github.com/spectraVal/Movie-Catalogs' },
}

export const stacks = {
  sigap: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'Docker', 'PWA'],
  lobby: ['React', 'TypeScript', 'Vite', 'Hono', 'Zod', 'Playwright'],
  virage: ['Laravel', 'Inertia', 'React', 'TypeScript', 'PostgreSQL'],
  raft: ['JavaScript', 'React'],
  queue: ['PHP'],
  movie: ['React', 'Tailwind CSS'],
}

// Where each project shows. Home page Work: one featured, up to two selected (one row), two rows in "more".
// The projects page lists every project by group. Keys match work.projects in en.js and id.js.
// Lobby stays on the home page because About links to it (#work-lobby).
export const workLayout = {
  featured: 'sigap',
  selected: ['virage', 'raft'],
  more: ['lobby', 'queue'],
  groups: [
    { key: 'capstone', items: ['sigap', 'lobby'] },
    { key: 'pkm', items: ['virage'] },
    { key: 'personal', items: ['raft', 'queue', 'family', 'movie'] },
  ],
}

// Keys match skills.areas in en.js and id.js.
export const skills = [
  { key: 'languages', items: ['C', 'JavaScript', 'TypeScript'] },
  { key: 'frontend', items: ['HTML', 'React', 'Tailwind CSS', 'Chart.js'] },
  { key: 'backend', items: ['Node.js', 'Express', 'Prisma', 'Firebase'] },
  { key: 'databases', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { key: 'mobile', items: ['Android'] },
  { key: 'security', items: ['OWASP Top 10', 'secure coding', 'vulnerability assessment', 'JWT and RBAC'] },
  { key: 'networking', items: ['Switching', 'routing', 'wireless'] },
  { key: 'tools', items: ['Linux', 'Bash', 'Git', 'GitHub Actions', 'Docker Compose', 'Caddy', 'Postman', 'Figma'] },
]
