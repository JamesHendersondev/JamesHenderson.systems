import type { en } from './en';

export const de: typeof en = {
  meta: {
    title: 'Systemarchitekt & Full-Stack-Entwickler',
    description: 'Edge-native Systems-Engineering-Portfolio und Live-Telemetrie-Dashboard.',
  },
  nav: [
    { label: 'KOMMANDO', href: '#biometric-overview' },
    { label: 'ARSENAL', href: '#arsenal-matrix' },
    { label: 'NACHWEIS', href: '#proof-of-build' },
    { label: 'ARCHIV', href: '/archive' },
  ] as const,
  hero: {
    headline: [
      'SYSTEME, DIE SKALIEREN',
      'SCHNITTSTELLEN, DIE SICH',
      'INEVITABEL ANFÜHLEN',
    ] as const,
    description:
      'Entwicklung von Hochleistungssystemen durch hochfrequente Backends und präzise Benutzeroberflächen. Aufbau des technischen Substrats des Webs von 2026. Fokussiert auf Ausführung, Leistung und kompromisslose Zuverlässigkeit.',
    telemetry: {
      initializing: 'INITIALISIERE_SYSTEMKERN',
      status: 'STATUS: STABIL',
      logs: [
        'INITIALISIERE_SYSTEMKERN...',
        'ARCHITEKTUR: DISTRIBUTED_EDGE',
        'STATUS: HOCHGESCHWINDIGKEIT',
        'MISSION: ENTWICKLUNG_ROBUSTER_BACKENDS',
      ] as const,
    },
  },
  arsenal: {
    header: {
      title: 'ARSENAL',
      subtitle: '[STATUS: VOLL_BETRIEBSBEREIT]',
    },
    cards: {
      backend: {
        sysRef: 'BACKEND_CORE_V1.0',
        title: 'VERTEILTE BACKENDS',
        description:
          'Entwicklung hochperformanter, modularer Monolithen und edge-nativer APIs mit strikter Typsicherheit und hexagonaler Architektur.',
      },
      security: {
        sysRef: 'SECURITY_LAYER_V1.0',
        title: 'SICHERHEITSPROTOKOLL',
        description:
          'Implementierung moderner Authentifizierungsstandards und kryptografischer Verfahren zur Gewährleistung von Datenintegrität.',
      },
      infra: {
        sysRef: 'INFRA_OPS_V1.0',
        title: 'EDGE-INFRASTRUKTUR',
        description: 'Robuste Deployment-Pipelines und hochfrequente Datenaufnahme-Layer.',
      },
      interfaces: {
        sysRef: 'UI_SUBSYSTEM_V1.0',
        title: 'PRÄZISE SCHNITTSTELLEN',
        description:
          'Übersetzung komplexer Daten in intuitive Tier-1-SaaS-Dashboards unter Verwendung moderner Rendering-Muster.',
      },
    },
  },
  proofOfBuild: {
    header: {
      title: 'BAUNACHWEIS',
      subtitle: '[ INTEGRITÄT: PRODUKTIONSREIF // SPEZ: 2026_V1 ]',
    },
  },
  productionEngine: {
    header: {
      title: 'DIE PRODUKTIONS-ENGINE',
      subtitle: 'VOM_DESIGN_ZUR_EDGE',
    },
  },
  engineer: {
    header: {
      title: 'DER INGENIEUR',
      subtitle: '[ CORE_ID: JAMES_ARMSTRONG ] [ SEC_LVL: 01_AUTODIDAKT ]',
    },
    logs: [
      {
        subtitle: '[ LOG_EINTRAG: 05_01_AUTODIDAKTEN_BURGFRIED ]',
        title: 'DER SYSTEMARCHITEKT',
        text: 'James:<B> Autodidaktischer Full-Stack-Systemingenieur</B>, spezialisiert auf<B> Hochgeschwindigkeitsanwendungen, verteilte Backend-Systeme</B> und <B>pixelgenaue Benutzeroberflächen</B>.\n\nMein Weg in die Technologie wurde nicht durch akademische Strukturen definiert. Bei frühen Rückschlägen übernahm ich die <B>volle Verantwortung</B> für meine Ausbildung und <B>tauschte den traditionellen Klassenraum gegen die Codebasis</B>. Meine Expertise entstand durch Beharrlichkeit, rigoroses Ausprobieren und <B>tausende Stunden disziplinierten, unabhängigen Lernens.</B>',
      },
      {
        subtitle: '[ LOG_EINTRAG: 05_02_URSPRUNG_DER_FUNKE ]',
        title: 'VOM KONSUMENTEN ZUM SCHÖPFER',
        text: 'Meine Reise begann in der 6. Klasse mit einem Mini-Laptop. Neugier entwickelte sich vom Nutzen von Software zum <B>Zerlegen von Hardware</B>. In der 8. Klasse öffnete ich Geräte, um <B>die zugrunde liegende Mechanik zu verstehen.</B>\n\nEin Spiel im FPS Creator zeigte mir, dass ich <B>digitale Produkte erschaffen</B> kann, statt sie nur zu konsumieren. Später bewies der Verkauf von Video-Intros, dass das Internet <B>Fähigkeit, Ausführung und Initiative belohnt</B>. Ich erkannte früh, dass ich Wert nach meinen eigenen Regeln schaffen konnte.',
      },
      {
        subtitle: '[ LOG_EINTRAG: 05_03_KOMPETENZ_METRIKEN ]',
        title: 'WARUM ICH EIN STRATEGISCHER VORTEIL BIN',
        text: 'Ich bringe einen <B>Autodidakten-Burgfried</B> in jedes Projekt ein. Durch das Überwinden persönlicher Herausforderungen wie der <B>Disziplinierung meiner Kommunikation</B> kann ich <B>komplexe technische Kompromisse</B> verständlich für Entwickler und Führungskräfte aufschlüsseln.\n\nMein Werdegang ist der Beweis, dass ich <B>unter Druck lerne, mich anpasse</B> und <B>herausragende Engineering- und Design-Ergebnisse</B> liefere, selbst wenn die Bedingungen anspruchsvoll sind.',
      },
    ] as const,
  },
  deployment: {
    header: {
      title: 'BEREITSTELLUNGS_INITIIERUNG',
      subtitle: '[ PROTOKOLL: SICHERER_HANDSHAKE ] [ STATUS: WARTE_AUF_NUTZLAST ]',
    },
  },
};
