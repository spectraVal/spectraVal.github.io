// English text (default language). Keep the same shape as id.js.

export default {
  meta: {
    title: 'Muhamad Rival Maulana, web developer and security',
    description:
      'Muhamad Rival Maulana builds web apps and makes sure they stay secure. Informatics Engineering student at Universitas Widyatama.',
  },
  nav: { label: 'Main', about: 'About', story: 'Story', work: 'Work', skills: 'Skills', contact: 'Contact' },
  langLabel: 'Language',

  hero: {
    statement: 'I build web apps, and I make sure they stay secure.',
    // Update this one line when the current project changes.
    now: 'Right now: a disaster-preparedness platform for a village in Pangandaran.',
    who: 'Muhamad Rival Maulana. Web developer, application and network security. Informatics Engineering student at Universitas Widyatama.',
    emailCta: 'Email me',
    storyCta: 'Read the story',
  },

  about: {
    title: 'About',
    lead: 'I study Informatics Engineering at Universitas Widyatama. Most of what I know comes from building for a real client: Desa Cibenda, a village in Pangandaran, where my capstone team is digitizing village services.',
    seeLabel: 'See:',
    tracks: [
      {
        title: 'Web development',
        text: 'I build full-stack web apps with React, Node.js and PostgreSQL, and ship them with CI and Docker.',
        see: ['sigap', 'lobby'],
      },
      {
        title: 'Security',
        text: 'I secure what I build: authentication and access control, vulnerability assessment, and security standards a whole team can follow.',
        see: ['sigap', 'awg'],
      },
    ],
  },

  story: {
    title: 'How I got here',
    items: [
      { date: '2023', title: 'Started Informatics Engineering', text: 'Universitas Widyatama, Bandung' },
      { date: 'Feb to Jun 2025', title: 'Family Tracker', text: 'Mobile app for sharing location within a family, with each member\'s consent' },
      { date: 'Sep to Dec 2025', title: 'RaftCraft', text: 'Distributed key-value store on the Raft protocol, with a React dashboard' },
      {
        date: 'Feb 2026 to Jan 2027',
        title: 'Capstone with Desa Cibenda',
        text: 'Project Manager and DevOps Engineer for the whole program: SIGAP, SID and Cibenda Mart. Wrote the AWG Governance Standard.',
        major: true,
      },
      { date: 'Feb to Jun 2026', title: 'QueueNova Health', text: 'Queue management system, built with PHP' },
      { date: 'Feb to Jun 2026', title: 'DBS Foundation Coding Camp', text: 'Full-Stack Web Developer (JavaScript), Dicoding' },
      {
        date: '1 Jul 2026',
        title: 'Security Engineer for SIGAP',
        text: 'Secured the API, ran a vulnerability assessment, set up CI and deployment.',
        link: { label: 'See SIGAP in Work', project: 'sigap' },
        major: true,
      },
      { date: '2026', title: 'Lobby Dashboard', text: 'Kiosk screen for the village office, in development' },
      // Start month taken from the repository (Oct 2026); confirm with the owner.
      { date: 'Oct 2026, ongoing', title: 'VirageAwie community service (PKM)', text: 'Project Manager and QA/QC. The IT team works with an accounting team on a cash and inventory web app for partner company VirageAwie Indonesia.' },
    ],
  },

  work: {
    title: 'Work',
    repoLabel: 'Repository',
    demoLabel: 'Live demo',
    screenshotAlt: 'SIGAP resident dashboard showing the village status as safe and a map of recent BMKG earthquakes',
    projects: {
      sigap: {
        name: 'SIGAP',
        role: 'Security Engineer, Jul to Dec 2026',
        description:
          'A disaster preparedness platform that turns official BMKG earthquake, tsunami and weather data into a simple status for residents of Desa Cibenda, with evacuation maps, emergency contacts, web push alerts and a gateway for IoT indicator devices.',
        points: [
          'Security engineer for the system, and its largest code contributor',
          'Secured the API: JWT authentication with role-based access, session revocation, per-IP rate limiting, CORS allowlist and security headers',
          'Ran a vulnerability assessment of the application',
          'Startup configuration checks that fail fast without leaking secrets',
          'Set up CI and the Docker-based deployment',
        ],
      },
      lobby: {
        name: 'Lobby Dashboard',
        role: 'Developer, 2026',
        status: 'In development',
        description:
          'A kiosk screen for the village office lobby that brings SIGAP, SID and Cibenda Mart data together, with a mobile view by QR code.',
        points: [
          'Lead developer of the dashboard and its aggregator',
          'Typed data contracts between systems, validated at runtime',
          'End-to-end tests against mock versions of all three systems',
        ],
        note: 'Internal repository',
      },
      awg: {
        name: 'AWG Governance Standard',
        role: 'Author, 2026',
        description:
          "The quality, security and privacy standard shared by every system in the capstone program, with a validator tool that checks each system's compliance.",
        points: [
          'Wrote the standard and its security, observability and performance baselines',
          "Built the validator used by each system's team",
        ],
        note: 'Internal document',
      },
    },
  },

  skills: {
    title: 'Skills',
    areas: {
      languages: 'Languages',
      frontend: 'Frontend',
      backend: 'Backend',
      databases: 'Databases',
      mobile: 'Mobile',
      security: 'Security',
      networking: 'Networking',
      tools: 'Tools & DevOps',
    },
  },

  credentials: {
    educationTitle: 'Education',
    school: 'Universitas Widyatama',
    degree: 'Informatics Engineering, 2023 to 2027',
    certsTitle: 'Certifications',
    certs: [
      {
        name: 'Capstone Project: Project Manager and DevOps Engineer; Security Engineer (SIGAP)',
        issuer: 'Desa Cibenda (partner), validated by Universitas Widyatama Academic Bureau',
        period: '9 Feb 2026 to 31 Jan 2027',
      },
      {
        name: 'DBS Foundation Coding Camp: Full-Stack Web Developer (JavaScript)',
        issuer: 'Dicoding',
        period: '9 Feb to 13 Jun 2026',
      },
      {
        name: 'CCNA: Switching, Routing, and Wireless Essentials',
        issuer: 'Cisco Networking Academy',
        period: '9 Feb to 13 Jun 2026',
      },
    ],
  },

  contact: {
    title: 'Contact',
    lead: 'The quickest way to reach me is by email.',
    emailCta: 'Email me',
  },
}
