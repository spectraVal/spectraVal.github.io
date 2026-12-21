// Semua isi halaman ada di file ini. Edit di sini, bukan di komponen.

export const profile = {
  name: 'Muhamad Rival Maulana',
  role: 'Junior Web Application Developer',
  summary:
    'I build web applications across the front end and back end, with a strong interest in cybersecurity. I work with a basic understanding of application security, including the OWASP Top 10, secure coding practices, and basic vulnerability testing.',
  focus: ['OWASP Top 10', 'Secure coding', 'Vulnerability testing'],
  email: 'muhammadrivalmau@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/spectraVal' },
    // TODO: ganti dengan URL LinkedIn yang benar (URL di README berisi spasi).
    { label: 'LinkedIn', href: 'https://linkedin.com/in/' },
    { label: 'Instagram', href: 'https://instagram.com/_mrvlana' },
  ],
}

export const skills = [
  { area: 'Software engineering', items: ['C', 'JavaScript', 'TypeScript', 'HTML', 'Android'] },
  { area: 'Front end', items: ['React', 'Tailwind CSS', 'Figma', 'Chart.js'] },
  { area: 'Back end', items: ['Node.js', 'Express', 'Firebase'] },
  { area: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { area: 'DevOps and infrastructure', items: ['Linux', 'Bash', 'Docker', 'Git'] },
  { area: 'API development and testing', items: ['Postman'] },
]

// Tambahkan project lain dengan format yang sama.
export const projects = [
  {
    name: 'Capstone Project',
    status: 'In progress',
    description: 'My current capstone project, developed with the Vextronode team.',
    href: 'https://github.com/Vextronode',
  },
]
