export const siteConfig = {
  name: 'James Henderson',
  coordinates: '6.9271° N, 79.8612° E',
  timezoneLabel: 'CMB_UTC+05:30',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://james-systems.pages.dev',
  links: {
    github: 'https://github.com/JamesHendersondev',
    linkedin: 'https://www.linkedin.com/in/jameshendersondev',
    resume: '/James_Henderson_Resume.pdf',
    repoSource: 'https://github.com/JamesHendersondev/JamesHenderson.systems',
    email: 'jameshendersondev@gmail.com',
  },
  projects: {
    axiomAuth: {
      id: 'AX-01',
      name: 'AXIOM_AUTH',
      github: 'https://github.com/JamesHendersondev/axiom-auth',
      caseStudyHref: '/axiom',
    },
    sonderixCore: {
      id: 'SX-01',
      name: 'SONDERIX_CORE',
      github: 'https://github.com/JamesHendersondev/Sonderix-backend',
      caseStudyHref: '/sonderix',
    },
    aiCommitGen: {
      id: 'CG-01',
      name: 'AI_COMMIT_GEN',
      github: 'https://github.com/JamesHendersondev/ai-commit-generator',
      caseStudyHref: 'https://github.com/JamesHendersondev/ai-commit-generator',
    },
    jamesSystems: {
      id: 'JS-01',
      name: 'JAMES_SYSTEMS',
      github: 'https://github.com/JamesHendersondev/JamesHenderson.systems',
      caseStudyHref: '/substrate',
    },
  },
  systemEndpoints: [
    {
      id: '01',
      name: 'GITHUB_NODE',
      urlDisplay: 'github.com/JamesHendersondev',
      href: 'https://github.com/JamesHendersondev',
    },
    {
      id: '02',
      name: 'LINKEDIN_NODE',
      urlDisplay: 'linkedin.com/in/jameshendersondev',
      href: 'https://www.linkedin.com/in/jameshendersondev',
    },
    {
      id: '03',
      name: 'REPO_SOURCE',
      urlDisplay: 'github.com/JamesHendersondev/JamesHenderson.systems',
      href: 'https://github.com/JamesHendersondev/JamesHenderson.systems',
    },
  ] as const,
  systemMetadata: {
    sysRef: '1360_800_V1',
    sysLoad: '0.004%',
    encryption: 'PASETO_V4',
    latency: '0.004MS',
    scale: '1.0',
    ipAddress: '127.0.0.1 (LOCALHOST)',
  },
} as const;
