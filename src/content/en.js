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
        see: ['sigap'],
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
      { date: 'Sep 2026', title: 'Lobby Dashboard', text: 'Kiosk screen for the village office, in development' },
      { date: 'Nov 2026, ongoing', title: 'VirageAwie community service (PKM)', text: 'Project Manager and QA/QC. The IT team works with an accounting team on a cash and inventory web app for partner company VirageAwie Indonesia.' },
    ],
  },

  work: {
    title: 'Work',
    repoLabel: 'Repository',
    demoLabel: 'Live demo',
    moreTitle: 'More projects',
    seeAll: 'See all projects',
    openLabel: 'Details',
    closeLabel: 'Close',
    groups: {
      capstone: 'Capstone, Universitas Widyatama × Desa Cibenda',
      pkm: 'Community service (PKM), partner VirageAwie Indonesia',
      personal: 'Personal projects',
    },
    screenshotAlt: 'SIGAP resident dashboard showing the village status as safe and a map of recent BMKG earthquakes',
    projects: {
      sigap: {
        name: 'SIGAP',
        period: 'Jul to Dec 2026',
        summary: 'Disaster preparedness platform for residents of Desa Cibenda',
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
        period: 'Sep 2026',
        summary: 'Kiosk screen for the village office, bringing SIGAP, SID and Cibenda Mart together',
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
      virage: {
        name: 'VirageAwie',
        period: 'Nov 2026, ongoing',
        summary: 'Cash and inventory web app for partner company VirageAwie Indonesia',
        role: 'Project Manager and QA/QC, Nov 2026',
        status: 'Ongoing',
        description:
          'Community service (PKM): a cash and inventory web app for partner company VirageAwie Indonesia, built by the IT team together with an accounting team.',
        note: 'Private repository',
      },
      raft: {
        name: 'RaftCraft',
        period: 'Sep to Dec 2025',
        summary: 'Distributed key-value store on the Raft protocol',
        role: 'Personal project, Sep to Dec 2025',
        description: 'A fault-tolerant, distributed key-value store powered by the Raft consensus protocol.',
        points: ['Automatic leader election and log replication', 'Real-time React dashboard that visualizes the cluster'],
      },
      queue: {
        name: 'QueueNova Health',
        period: 'Feb to Jun 2026',
        summary: 'Queue management system',
        role: 'Personal project, Feb to Jun 2026',
        description: 'A queue management system.',
        note: 'Private repository',
      },
      family: {
        name: 'Family Tracker',
        period: 'Feb to Jun 2025',
        summary: 'Mobile app for sharing location within a family',
        role: 'Personal project, Feb to Jun 2025',
        description: "A mobile app for sharing location within a family, based on each member's consent.",
        note: 'Private repository',
      },
      movie: {
        name: 'Movie Catalogs',
        // TODO: add the period when known.
        period: null,
        summary: 'Movie catalog built on the TMDB API',
        role: 'Personal project',
        description: 'A movie catalog that shows popular movies in real time from The Movie Database (TMDB) API.',
        points: ['Responsive interface', 'Infinite scroll'],
      },
    },
  },

  projectsPage: {
    meta: {
      title: 'All projects, Muhamad Rival Maulana',
      description: 'Every project by Muhamad Rival Maulana: capstone, community service and personal work.',
    },
    title: 'All projects',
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
