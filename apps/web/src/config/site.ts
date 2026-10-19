// SOME OF THE THINGS IN HERE ARE NOT YET ACCURATE UNTIL THIS ENTIRE WEBSITE FULLY BUILD. SOME OF THE THINGS ARE JUST PLACEHOLDERS FOR DEVELOPMENT PURPOSES.

export const siteConfig = {
  name: "James Armstrong",
  role: "Full Stack Systems Engineer",
  location: "Colombo, LK // UTC+5:30",
  coordinates: "51.5074° N",
  url: "https://jamesarmstrong.dev",
  description:
    "Edge-native systems engineering portfolio and live telemetry dashboard.",
  links: {
    github: "https://github.com/james",
    linkedin: "https://linkedin.com/in/james",
    resume: "/James_Armstrong_Resume.pdf",
    repoSource: "https://github.com/james/v1",
  },
  navItems: [
    { label: "COMMAND", href: "#biometric-overview" },
    { label: "ARSENAL", href: "#arsenal-matrix" },
    { label: "PROOF", href: "#proof-of-build" },
    { label: "ARCHIVE", href: "/archive" },
  ] as const,

  footerNodes: [
    { id: "01", label: "01_COMMAND_CENTER", href: "#biometric-overview" },
    { id: "02", label: "02_THE_ARSENAL", href: "#arsenal-matrix" },
    { id: "03", label: "03_PROOF_OF_BUILD", href: "#proof-of-build" },
    { id: "04", label: "04_THE_ENGINEER", href: "#the-spark" },
    {
      id: "05",
      label: "05_DEPLOYMENT_INIT",
      href: "#deployment-initiation",
      isLast: true,
    },
  ] as const,
  systemEndpoints: [
    {
      id: "01",
      name: "GITHUB_NODE",
      urlDisplay: "github.com/james",
      href: "https://github.com/james",
    },
    {
      id: "02",
      name: "LINKEDIN_NODE",
      urlDisplay: "linkedin.com/in/james",
      href: "https://linkedin.com/in/james",
    },
    {
      id: "03",
      name: "REPO_SOURCE",
      urlDisplay: "github.com/james/v1",
      href: "https://github.com/james/v1",
    },
  ] as const,
  systemMetadata: {
    sysRef: "1360_800_V1",
    sysLoad: "0.004%",
    buffer: "STABLE",
    encryption: "PASETO_V4",
    latency: "0.004MS",
    scale: "1.0",
    ipAddress: "127.0.0.1 (LOCALHOST)",
    gatewayStatus: "ACTIVE",
    systemIntegrity: "NOMINAL_100%",
  },
} as const;

export type SiteConfig = typeof siteConfig;
