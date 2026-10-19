// filepath: apps/web/src/config/site.ts
export const siteConfig = {
  name: "James Armstrong",
  role: "Full Stack Systems Engineer",
  location: "Colombo, LK // UTC+5:30",
  coordinates: "51.5074° N",
  links: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    resume: "/James_Armstrong_Resume.pdf",
  },
  navItems: [
    { label: "COMMAND", href: "#biometric-overview" },
    { label: "ARSENAL", href: "#arsenal-matrix" },
    { label: "PROOF", href: "#proof-of-build" },
    { label: "ARCHIVE", href: "/archive" },
  ],
  systemMetadata: {
    sysRef: "1360_800_V1",
    sysLoad: "0.004%",
    buffer: "STABLE",
    encryption: "PASETO_V4",
    latency: "0.004MS",
    scale: "1.0",
  },
} as const;

export type SiteConfig = typeof siteConfig;
