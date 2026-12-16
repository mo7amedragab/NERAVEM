import { Language, PageId, ProjectCategory } from '../types';

export type CapabilityIconKey =
  | 'compass'
  | 'globe'
  | 'appWindow'
  | 'code2'
  | 'penTool'
  | 'gauge'
  | 'wrench'
  | 'shieldCheck'
  | 'briefcase'
  | 'landmark'
  | 'shoppingBag'
  | 'graduationCap'
  | 'layers';

export type TechCategoryId =
  | 'all'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'cloud'
  | 'ai'
  | 'tools';

export interface CapabilityItem {
  index: string;
  icon: CapabilityIconKey;
  title: string;
  description: string;
  clientValue: string;
  accentHex: string;
}

export interface WhatWeDoItem {
  index: string;
  icon: CapabilityIconKey;
  title: string;
  summary: string;
  deliverables: string[];
  clientValue: string;
  accentHex: string;
  visualVariant:
    | 'discovery'
    | 'websites'
    | 'webapps'
    | 'custom'
    | 'uiux'
    | 'performance'
    | 'maintenance';
}

export interface TechExpertiseItem {
  id: string;
  name: string;
  category: Exclude<TechCategoryId, 'all'>;
  categoryLabel: string;
  iconId: string;
  accentHex: string;
  role: string;
  scopeNote: string;
}

export interface IndustryItem {
  index: string;
  icon: CapabilityIconKey;
  title: string;
  description: string;
  focusOutcome: string;
  accentHex: string;
  ctaLabel: string;
}

export interface ApproachStage {
  index: string;
  title: string;
  summary: string;
  clientReceives: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  summary: string;
  businessImpact: string;
}

export interface EngagementModelItem {
  index: string;
  title: string;
  audience: string;
  pace: string;
  summary: string;
  includes: string[];
  accentHex: string;
  projectType: string;
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ScopePlannerContent {
  kicker: string;
  title: string;
  lead: string;
  stepLabel: string;
  ofLabel: string;
  backLabel: string;
  restartLabel: string;
  recommendationKicker: string;
  recommendedTrackLabel: string;
  estimatedPaceLabel: string;
  includedOutcomesLabel: string;
  sendPlanCta: string;
  goals: {
    id: string;
    title: string;
    subtitle: string;
    projectType: string;
    recommendedTitle: string;
    paceBase: string;
    outcomes: string[];
  }[];
  readinessOptions: {
    id: string;
    title: string;
    subtitle: string;
  }[];
  languageOptions: {
    id: string;
    title: string;
    subtitle: string;
  }[];
  timelineOptions: {
    id: string;
    title: string;
    subtitle: string;
    paceNote: string;
  }[];
}

export interface ProjectContent {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: string;
  type: string;
  statusLabel: string;
  summary: string;
  problemExplored: string;
  outcomeFocus: string;
  technologies: string[];
  imageAlt: string;
}

export interface SiteContent {
  brand: {
    name: string;
    otherScriptName: string;
    tagline: string;
    supporting: string;
  };
  seo: Record<PageId, { title: string; description: string }>;
  nav: {
    skipToContent: string;
    home: string;
    about: string;
    services: string;
    expertise: string;
    company: string;
    software: string;
    security: string;
    neri: string;
    work: string;
    contact: string;
    startProject: string;
    switchLanguageLabel: string;
    switchLanguageAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    primaryNavAria: string;
    mobileNavAria: string;
    dropdowns: {
      softwareDesc: string;
      whatWeDoLabel: string;
      whatWeDoDesc: string;
      approachLabel: string;
      approachDesc: string;
      techLabel: string;
      techDesc: string;
      industriesLabel: string;
      industriesDesc: string;
      aboutDesc: string;
      securityDesc: string;
      neriDesc: string;
    };
  };
  home: {
    heroKicker: string;
    heroHeadlineLine1: string;
    heroHeadlineLine2: string;
    heroDescription: string;
    heroImageAlt: string;
    primaryCta: string;
    secondaryCta: string;
    planProjectCta: string;
    clickCueLabel: string;
    heroPillars: { id: PageId; index: string; label: string; status?: string }[];
    introHeading: string;
    introTitle: string;
    introLead: string;
    introBody: string;
    introLinkLabel: string;
    selectedWorkHeading: string;
    selectedWorkTitle: string;
    selectedWorkLead: string;
    selectedWorkCta: string;
    inspectProjectLabel: string;
    whatWeDo: {
      kicker: string;
      title: string;
      lead: string;
      deliverablesLabel: string;
      clientValueLabel: string;
      exploreServiceLabel: string;
      items: WhatWeDoItem[];
    };
    engagementModels: {
      kicker: string;
      title: string;
      lead: string;
      paceLabel: string;
      includesLabel: string;
      items: EngagementModelItem[];
    };
    scopePlanner: ScopePlannerContent;
    techExpertise: {
      kicker: string;
      title: string;
      lead: string;
      categories: { id: TechCategoryId; label: string }[];
      items: TechExpertiseItem[];
    };
    industries: {
      kicker: string;
      title: string;
      lead: string;
      disclaimer: string;
      items: IndustryItem[];
    };
    approachHeading: string;
    approachTitle: string;
    approachLead: string;
    clientReceivesLabel: string;
    approachJourney: ApproachStage[];
    principlesTitle: string;
    principles: PrincipleItem[];
    faq: {
      kicker: string;
      title: string;
      lead: string;
      items: FaqItem[];
    };
    securityDivision: {
      kicker: string;
      status: string;
      title: string;
      description: string;
      imageAlt: string;
      cta: string;
    };
    neriDivision: {
      kicker: string;
      status: string;
      title: string;
      positioning: string;
      description: string;
      imageAlt: string;
      cta: string;
    };
    closingCtaKicker: string;
    closingCtaTitle: string;
    closingCtaBody: string;
    closingCtaButton: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    studioImageAlt: string;
    whoWeAreTitle: string;
    whoWeAreParagraphs: string[];
    philosophyTitle: string;
    philosophyLead: string;
    philosophyPillars: {
      index: string;
      title: string;
      detail: string;
    }[];
    qualityTitle: string;
    qualityBody: string;
    visionTitle: string;
    visionBody: string;
    ctaTitle: string;
    ctaButton: string;
  };
  software: {
    kicker: string;
    status: string;
    title: string;
    lead: string;
    overviewParagraph: string;
    assetSlotTitle: string;
    assetSlotDescription: string;
    assetSlotMeta: string;
    capabilitiesTitle: string;
    capabilitiesLead: string;
    clientValueLabel: string;
    capabilities: CapabilityItem[];
    processTitle: string;
    processSteps: {
      index: string;
      title: string;
      description: string;
    }[];
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  security: {
    kicker: string;
    status: string;
    title: string;
    lead: string;
    vaultImageAlt: string;
    overviewTitle: string;
    overviewParagraphs: string[];
    scopeTitle: string;
    scopeBoundaries: {
      index: string;
      title: string;
      explanation: string;
    }[];
    roadmapTitle: string;
    roadmapDescription: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  neri: {
    kicker: string;
    status: string;
    title: string;
    positioning: string;
    lead: string;
    coreImageAlt: string;
    clarityNotice: string;
    directionTitle: string;
    directionLead: string;
    pillars: {
      index: string;
      title: string;
      description: string;
    }[];
    architectureCaption: string;
    workflowLabels: string[];
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  work: {
    kicker: string;
    title: string;
    lead: string;
    honestyNote: string;
    filterAria: string;
    filters: Record<ProjectCategory, string>;
    labels: {
      problem: string;
      outcomeFocus: string;
      architecture: string;
      inspect: string;
    };
    projects: ProjectContent[];
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    guidanceTitle: string;
    guidanceItems: {
      index: string;
      title: string;
      detail: string;
    }[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyOptional: string;
      companyPlaceholder: string;
      projectTypeLabel: string;
      projectTypePlaceholder: string;
      projectTypes: { value: string; label: string }[];
      budgetLabel: string;
      budgetOptional: string;
      budgetPlaceholder: string;
      budgetRanges: { value: string; label: string }[];
      descriptionLabel: string;
      descriptionPlaceholder: string;
      submitLabel: string;
      requiredNote: string;
      errors: {
        nameRequired: string;
        nameShort: string;
        emailRequired: string;
        emailInvalid: string;
        projectTypeRequired: string;
        descriptionRequired: string;
        descriptionShort: string;
      };
      confirmation: {
        title: string;
        notice: string;
        summaryHeading: string;
        copyButton: string;
        copiedButton: string;
        resetButton: string;
      };
    };
  };
  footer: {
    description: string;
    companyHeading: string;
    divisionsHeading: string;
    inquiryHeading: string;
    inquiryNote: string;
    languageLabel: string;
    copyright: string;
    honestyFootNote: string;
  };
}

export const CONTENT: Record<Language, SiteContent> = {
  en: {
    brand: {
      name: 'NERAVEM',
      otherScriptName: 'نيرافيم',
      tagline: 'Engineering the Future. Building with Purpose.',
      supporting:
        'We design and build digital solutions with precision, reliability, and security in mind — helping organizations turn complex ideas into meaningful business outcomes.',
    },
    seo: {
      home: {
        title: 'NERAVEM — Engineering the Future. Building with Purpose.',
        description:
          'We design and build digital solutions with precision, reliability, and security in mind — helping organizations turn complex ideas into meaningful business outcomes.',
      },
      about: {
        title: 'About NERAVEM — Engineering Philosophy & Purpose',
        description:
          'Learn about NERAVEM, our engineering philosophy, commitment to thoughtful software development, and long-term vision.',
      },
      software: {
        title: 'Software Development — NERAVEM',
        description:
          'Websites, web applications, custom software, interface design, and performance optimization focused on business outcomes.',
      },
      security: {
        title: 'NERAVEM Security (Coming Soon) — Security-Minded Engineering',
        description:
          'Discover the upcoming NERAVEM Security division and how security-minded thinking informs our software development.',
      },
      neri: {
        title: 'NERI AI (Under Development) — Your AI Development Partner',
        description:
          'Explore NERI AI, an AI-powered development assistant currently under development by NERAVEM for coding and workflow support.',
      },
      work: {
        title: 'Our Work — Demonstration Projects | NERAVEM',
        description:
          'Explore demonstration software projects showcasing NERAVEM engineering structure, interface clarity, and architectural discipline.',
      },
      contact: {
        title: 'Start a Project — Contact NERAVEM',
        description:
          'Outline your digital product or software requirements through our structured project inquiry workflow.',
      },
    },
    nav: {
      skipToContent: 'Skip to main content',
      home: 'Home',
      about: 'About',
      services: 'Services',
      expertise: 'Expertise',
      company: 'Company',
      software: 'Software Development',
      security: 'NERAVEM Security',
      neri: 'NERI AI',
      work: 'Our Work',
      contact: 'Contact',
      startProject: 'Start a Project',
      switchLanguageLabel: 'العربية',
      switchLanguageAria: 'Switch language to Arabic',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      primaryNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      dropdowns: {
        softwareDesc: 'Websites, web applications, custom software, UI/UX, and optimization.',
        whatWeDoLabel: 'What We Do',
        whatWeDoDesc: 'Interactive overview of engineering disciplines from discovery to care.',
        approachLabel: 'How We Deliver',
        approachDesc: 'Six structured stages taking projects from alignment to launch.',
        techLabel: 'Technology Stack',
        techDesc: 'Modern frontend, backend, data, and AI capabilities we engineer with.',
        industriesLabel: 'Industry Applications',
        industriesDesc: 'Operational domains where custom software creates measurable clarity.',
        aboutDesc: 'Our engineering philosophy, standards, and long-term direction.',
        securityDesc: 'Upcoming cybersecurity division — currently in preparation.',
        neriDesc: 'Your AI Development Partner — currently under internal development.',
      },
    },
    home: {
      heroKicker: 'Websites · Business Portals · Custom Software',
      heroHeadlineLine1: 'Engineering the Future.',
      heroHeadlineLine2: 'Building with Purpose.',
      heroDescription:
        'We turn your business goals into fast websites, online catalogs, and custom web platforms — guiding every step clearly from idea to launch with zero technical headaches.',
      heroImageAlt:
        'Dark basalt monolith and smoked glass architectural centerpiece lit by copper precision lines',
      primaryCta: 'Start a Project',
      secondaryCta: 'Plan Project in 1 Min',
      planProjectCta: 'Explore Our Services',
      clickCueLabel: 'View Details',
      heroPillars: [
        { id: 'software', index: '01', label: 'Software Development' },
        { id: 'work', index: '02', label: 'Architecture Showcases' },
        { id: 'security', index: '03', label: 'NERAVEM Security', status: 'Coming Soon' },
        { id: 'neri', index: '04', label: 'NERI AI', status: 'Under Development' },
      ],
      introHeading: 'Built for Business Clarity',
      introTitle: 'You do not need to speak code to launch something extraordinary.',
      introLead:
        'Most businesses know what outcome they want—more trust, smoother operations, and higher client conversions—without wanting to manage technical jargon.',
      introBody:
        'NERAVEM handles strategy, bilingual design, and dependable engineering end-to-end, keeping every milestone transparent and aligned with your company goals.',
      introLinkLabel: 'Explore our philosophy',
      selectedWorkHeading: 'Selected Work',
      selectedWorkTitle: 'Interactive blueprints of platforms we build.',
      selectedWorkLead:
        'Preview how NERAVEM structures client portals, operational consoles, and bilingual storefronts. Click any card below to inspect live interface previews alongside its architectural breakdown.',
      selectedWorkCta: 'Explore All Showcases',
      inspectProjectLabel: 'Open Live Preview',
      whatWeDo: {
        kicker: 'What We Do',
        title: 'Engineering capabilities structured around business outcomes.',
        lead: 'Select a numbered discipline to inspect deliverables, technical depth, and how it supports your organization.',
        deliverablesLabel: 'Core Deliverables',
        clientValueLabel: 'Client Outcome',
        exploreServiceLabel: 'View Software Division',
        items: [
          {
            index: '00',
            icon: 'compass',
            title: 'Digital Product Discovery',
            summary:
              'Before writing production code, we clarify user journeys, operational bottlenecks, and technical scope so teams build the right system with zero wasted effort.',
            deliverables: [
              'Information architecture & sitemap',
              'User flow & scope blueprint',
              'Technical feasibility & stack plan',
            ],
            clientValue:
              'Eliminates costly mid-build pivots and aligns stakeholders around measurable goals.',
            accentHex: '#3B82F6',
            visualVariant: 'discovery',
          },
          {
            index: '01',
            icon: 'globe',
            title: 'Website Development',
            summary:
              'Flagship corporate websites and product platforms built with semantic HTML, modern React architecture, responsive precision, and search-ready structure.',
            deliverables: [
              'Responsive desktop & mobile pages',
              'Native Arabic RTL & English LTR parity',
              'Structured metadata & SEO hygiene',
            ],
            clientValue:
              'Commands immediate credibility across markets and turns visitors into qualified conversations.',
            accentHex: '#F97316',
            visualVariant: 'websites',
          },
          {
            index: '02',
            icon: 'appWindow',
            title: 'Web Application Development',
            summary:
              'Interactive client portals, internal consoles, and multi-view browser workspaces engineered for predictable state, calm density, and fast daily use.',
            deliverables: [
              'Modular TypeScript React workspaces',
              'Accessible forms & client-side validation',
              'Role-aware interface structure',
            ],
            clientValue:
              'Replaces fragmented spreadsheets and manual follow-ups with dependable workflows.',
            accentHex: '#8B5CF6',
            visualVariant: 'webapps',
          },
          {
            index: '03',
            icon: 'code2',
            title: 'Custom Software Development',
            summary:
              'Tailored software systems engineered around your real operational logic where generic off-the-shelf platforms introduce friction and rigid workarounds.',
            deliverables: [
              'Domain-modeled data structures',
              'API & integration architecture',
              'Maintainable modular codebases',
            ],
            clientValue:
              'Adapts technology directly to how your organization operates as requirements evolve.',
            accentHex: '#10B981',
            visualVariant: 'custom',
          },
          {
            index: '04',
            icon: 'penTool',
            title: 'UI/UX Design',
            summary:
              'Editorial typographic hierarchy, restraint in spacing, dark/light precision surfaces, and accessible interactive flows designed for human comprehension.',
            deliverables: [
              'Design system & token foundations',
              'Keyboard & screen-reader accessibility',
              'Interactive component specifications',
            ],
            clientValue:
              'Makes sophisticated digital services intuitive for customers and teams to adopt.',
            accentHex: '#EC4899',
            visualVariant: 'uiux',
          },
          {
            index: '05',
            icon: 'gauge',
            title: 'Performance Optimization',
            summary:
              'Disciplined bundle sizing, route code-splitting, optimized image delivery, and layout stability tuned for responsive interaction on real devices.',
            deliverables: [
              'Lazy route splitting & lean bundles',
              'Media sizing & loading prioritization',
              'Reduced motion & layout shift audit',
            ],
            clientValue:
              'Respects user time across networks and keeps attention focused on your product.',
            accentHex: '#F59E0B',
            visualVariant: 'performance',
          },
          {
            index: '06',
            icon: 'wrench',
            title: 'Software Maintenance & Improvement',
            summary:
              'Structured refactoring, dependency hygiene, accessibility refinements, and iterative enhancements that keep existing software reliable after launch.',
            deliverables: [
              'Component refactoring & TypeScript hardening',
              'Cross-device regression verification',
              'Incremental capability expansion',
            ],
            clientValue:
              'Protects your engineering investment and keeps releases predictable over time.',
            accentHex: '#06B6D4',
            visualVariant: 'maintenance',
          },
        ],
      },
      engagementModels: {
        kicker: 'Ways to Work Together',
        title: 'Choose the starting track that fits your business today.',
        lead: 'No confusing technical bundles—start with what your company needs right now and scale smoothly later.',
        paceLabel: 'Typical Pace',
        includesLabel: 'What Is Included',
        items: [
          {
            index: '01',
            title: 'Flagship Brand Website',
            audience: 'Best for companies establishing instant credibility',
            pace: '2 – 4 Weeks',
            summary:
              'A fast, authoritative bilingual website designed to explain your value clearly and turn visitors into inquiries.',
            includes: [
              'Custom dark or light brand design',
              'Arabic (RTL) & English (LTR) pages',
              'Inquiry form & Google Cloud Workspace sync',
            ],
            accentHex: '#F97316',
            projectType: 'website',
            ctaLabel: 'Start with a Website',
          },
          {
            index: '02',
            title: 'Client Portal or Custom Platform',
            audience: 'Best for teams replacing messy spreadsheets or launching a product',
            pace: '4 – 8 Weeks',
            summary:
              'An interactive web application, booking portal, or internal operations hub tailored strictly to how your team works.',
            includes: [
              'Accounts, roles & structured database',
              'Custom workflows & live status tracking',
              'Mobile & desktop operational polish',
            ],
            accentHex: '#3B82F6',
            projectType: 'webapp',
            ctaLabel: 'Scope a Custom Platform',
          },
          {
            index: '03',
            title: 'Digital Storefront & Redesign',
            audience: 'Best for brands upgrading an outdated or slow website',
            pace: '2 – 5 Weeks',
            summary:
              'Transform slow legacy pages into a modern, effortless catalog and brand showcase tuned for mobile conversion.',
            includes: [
              'UX clarity & visual identity upgrade',
              'Speed optimization & clean mobile layout',
              'Search-ready metadata & guided inquiries',
            ],
            accentHex: '#10B981',
            projectType: 'uiux',
            ctaLabel: 'Upgrade My Experience',
          },
        ],
      },
      scopePlanner: {
        kicker: '1-Minute Interactive Guide',
        title: 'Not sure where to start? Map your project in 4 simple clicks.',
        lead: 'Answer four plain-language questions about your business goals—no technical background required—and get an instant roadmap ready to send.',
        stepLabel: 'Step',
        ofLabel: 'of',
        backLabel: 'Back',
        restartLabel: 'Start Over',
        recommendationKicker: 'Your Tailored Project Blueprint',
        recommendedTrackLabel: 'Recommended Track',
        estimatedPaceLabel: 'Estimated Launch Pace',
        includedOutcomesLabel: 'Key Business Outcomes',
        sendPlanCta: 'Continue with This Plan',
        goals: [
          {
            id: 'company-site',
            title: 'Company Website',
            subtitle: 'Showcase our brand, services, and convert visitors into clients',
            projectType: 'website',
            recommendedTitle: 'Flagship Bilingual Brand Website',
            paceBase: '2 – 4 Weeks',
            outcomes: [
              'Clear messaging tailored to decision-makers',
              'Mobile-first speed & instant inquiry capture',
              'Modern brand presence worthy of global partners',
            ],
          },
          {
            id: 'commerce-catalog',
            title: 'Online Store / Catalog',
            subtitle: 'Display products cleanly and let customers browse or order easily',
            projectType: 'website',
            recommendedTitle: 'Interactive Digital Storefront & Catalog',
            paceBase: '3 – 6 Weeks',
            outcomes: [
              'Fast product discovery across categories',
              'Seamless shopping/inquiry experience on phones',
              'Bilingual product pages built for trust',
            ],
          },
          {
            id: 'portal-system',
            title: 'Client Portal or Team System',
            subtitle: 'Organize requests, bookings, approvals, or daily operations online',
            projectType: 'webapp',
            recommendedTitle: 'Custom Web Application & Cloud Workspace',
            paceBase: '4 – 8 Weeks',
            outcomes: [
              'User accounts with structured Cloud Firestore storage',
              'Clear dashboards replacing scattered spreadsheets',
              'Built to scale as your customer volume grows',
            ],
          },
          {
            id: 'guidance',
            title: 'I Have an Idea — Guide Me',
            subtitle: 'Not sure yet whether we need a website, app, or redesign',
            projectType: 'general',
            recommendedTitle: 'Discovery Blueprint & Strategy Track',
            paceBase: '1 – 2 Weeks Discovery + Build',
            outcomes: [
              'Plain-language architecture & priority roadmap',
              'Clear scope avoiding wasted budget or guesswork',
              'Clickable concept aligned around your core goal',
            ],
          },
        ],
        readinessOptions: [
          {
            id: 'scratch',
            title: 'Starting from scratch',
            subtitle: 'We need help shaping the look, structure, and wording from zero',
          },
          {
            id: 'brand-ready',
            title: 'We have our brand & idea',
            subtitle: 'We know our business services and want an elevated digital platform',
          },
          {
            id: 'upgrade',
            title: 'Upgrading an existing site',
            subtitle: 'Our current site feels outdated, slow, or hard for clients to use',
          },
        ],
        languageOptions: [
          {
            id: 'bilingual',
            title: 'Arabic & English (Both)',
            subtitle: 'Synchronized RTL & LTR experience for local and global reach',
          },
          {
            id: 'arabic',
            title: 'Arabic Primarily',
            subtitle: 'Clean right-to-left typography tuned for Arab audiences',
          },
          {
            id: 'english',
            title: 'English Primarily',
            subtitle: 'International brand voice and global client clarity',
          },
        ],
        timelineOptions: [
          {
            id: 'priority',
            title: 'As soon as possible',
            subtitle: 'We have a clear launch target and want fast momentum',
            paceNote: 'Priority sprint scheduling',
          },
          {
            id: 'steady',
            title: 'Within 1 – 2 months',
            subtitle: 'Standard structured pace with thorough review at every step',
            paceNote: 'Balanced milestone rhythm',
          },
          {
            id: 'exploring',
            title: 'Still exploring options',
            subtitle: 'Gathering clarity on scope and next steps before committing',
            paceNote: 'Flexible discovery pace',
          },
        ],
      },
      techExpertise: {
        kicker: 'Engineering Stack',
        title: 'Proven technologies powering speed and reliability.',
        lead: 'Click any technology below to see in plain terms how it keeps your platform fast, secure, and easy to grow.',
        categories: [
          { id: 'all', label: 'All Technologies' },
          { id: 'frontend', label: 'Frontend' },
          { id: 'backend', label: 'Backend' },
          { id: 'databases', label: 'Databases' },
          { id: 'cloud', label: 'Cloud & Delivery' },
          { id: 'ai', label: 'AI Engineering' },
          { id: 'tools', label: 'Tooling' },
        ],
        items: [
          {
            id: 'react',
            name: 'React',
            category: 'frontend',
            categoryLabel: 'Frontend',
            iconId: 'react',
            accentHex: '#3B82F6',
            role: 'Modular component interfaces and responsive interactive web applications.',
            scopeNote: 'Active Production Stack',
          },
          {
            id: 'typescript',
            name: 'TypeScript',
            category: 'frontend',
            categoryLabel: 'Frontend',
            iconId: 'typescript',
            accentHex: '#38BDF8',
            role: 'Strict type safety across UI state, domain models, and API contracts.',
            scopeNote: 'Core Engineering Standard',
          },
          {
            id: 'tailwind',
            name: 'Tailwind CSS',
            category: 'frontend',
            categoryLabel: 'Frontend',
            iconId: 'tailwind',
            accentHex: '#06B6D4',
            role: 'Precision design-token styling with native RTL/LTR logical layout control.',
            scopeNote: 'Bilingual Design System',
          },
          {
            id: 'nodejs',
            name: 'Node.js & Express',
            category: 'backend',
            categoryLabel: 'Backend',
            iconId: 'nodejs',
            accentHex: '#10B981',
            role: 'Server-side API boundaries, request validation, and application routing.',
            scopeNote: 'Backend Architecture',
          },
          {
            id: 'python',
            name: 'Python',
            category: 'backend',
            categoryLabel: 'Backend',
            iconId: 'python',
            accentHex: '#F59E0B',
            role: 'Automation scripts, data processing workflows, and AI prototyping.',
            scopeNote: 'Data & Tooling',
          },
          {
            id: 'postgresql',
            name: 'PostgreSQL',
            category: 'databases',
            categoryLabel: 'Databases',
            iconId: 'postgresql',
            accentHex: '#8B5CF6',
            role: 'Structured relational data modeling for dependable multi-user systems.',
            scopeNote: 'Relational Storage',
          },
          {
            id: 'cloud',
            name: 'Cloud Hosting & HTTPS',
            category: 'cloud',
            categoryLabel: 'Cloud & Delivery',
            iconId: 'cloud',
            accentHex: '#EC4899',
            role: 'Static edge distribution, environment isolation, and modern web deployment.',
            scopeNote: 'Reliable Delivery',
          },
          {
            id: 'gemini-ai',
            name: 'AI & LLM Integration',
            category: 'ai',
            categoryLabel: 'AI Engineering',
            iconId: 'ai',
            accentHex: '#A855F7',
            role: 'Powering internal R&D for NERI AI code comprehension and developer support.',
            scopeNote: 'NERI AI · Under Development',
          },
          {
            id: 'vite-git',
            name: 'Vite & Git Workflows',
            category: 'tools',
            categoryLabel: 'Tooling',
            iconId: 'vite',
            accentHex: '#F97316',
            role: 'Fast builds, strict linting, and reproducible version-controlled releases.',
            scopeNote: 'Quality & Build Discipline',
          },
        ],
      },
      industries: {
        kicker: 'Sectors We Build For',
        title: 'Where thoughtful digital platforms create real leverage.',
        lead: 'Click any sector below to explore how we tailor websites and systems for that industry.',
        disclaimer:
          'Architecture Scope: Each sector card outlines how NERAVEM structures tailored solutions—without exaggerated claims or fabricated case studies.',
        items: [
          {
            index: '01',
            icon: 'briefcase',
            title: 'Business Operations & B2B',
            description:
              'Client portals, approval consoles, and internal workflow tools that consolidate scattered spreadsheets into structured clarity.',
            focusOutcome: 'Faster stakeholder visibility and lower administrative friction.',
            accentHex: '#F97316',
            ctaLabel: 'Discuss an operations platform',
          },
          {
            index: '02',
            icon: 'landmark',
            title: 'Financial & Advisory Platforms',
            description:
              'High-trust corporate interfaces, structured reporting views, and careful input validation designed with precision.',
            focusOutcome: 'Clear presentation of complex figures with disciplined UI hygiene.',
            accentHex: '#3B82F6',
            ctaLabel: 'Explore advisory architecture',
          },
          {
            index: '03',
            icon: 'shoppingBag',
            title: 'Digital Commerce & Catalogs',
            description:
              'Fast-loading bilingual product showcases and inquiry storefronts tuned for responsive conversion on mobile and desktop.',
            focusOutcome: 'Effortless product discovery across Arabic and English audiences.',
            accentHex: '#10B981',
            ctaLabel: 'Plan a digital storefront',
          },
          {
            index: '04',
            icon: 'graduationCap',
            title: 'Education & Knowledge Systems',
            description:
              'Accessible learning portals, structured curriculum navigation, and clean documentation hubs built for everyday clarity.',
            focusOutcome: 'Consistent reading comfort and intuitive progress organization.',
            accentHex: '#8B5CF6',
            ctaLabel: 'Design an education portal',
          },
          {
            index: '05',
            icon: 'layers',
            title: 'Digital Platforms & SaaS',
            description:
              'Modular multi-view web products engineered with TypeScript foundations ready for iterative growth.',
            focusOutcome: 'Maintainable foundations that support long-term product evolution.',
            accentHex: '#EC4899',
            ctaLabel: 'Start a product conversation',
          },
        ],
      },
      approachHeading: 'How We Deliver',
      approachTitle: 'Six structured stages from alignment to lasting evolution.',
      approachLead:
        'A transparent engineering rhythm so you always know what is being built, why each decision is made, and what you receive at every stage.',
      clientReceivesLabel: 'What you receive',
      approachJourney: [
        {
          index: '01',
          title: 'Discovery',
          summary: 'Align on business goals, target users, operational bottlenecks, and honest technical constraints.',
          clientReceives: 'Defined scope document & clear priority roadmap',
        },
        {
          index: '02',
          title: 'Planning',
          summary: 'Map information hierarchy, bilingual navigation structure, data boundaries, and delivery milestones.',
          clientReceives: 'Interactive sitemap & modular architecture plan',
        },
        {
          index: '03',
          title: 'Design',
          summary: 'Craft typographic hierarchy, dark/light surfaces, RTL/LTR parity, and accessible interactive flows.',
          clientReceives: 'Responsive UI system & verified UX prototypes',
        },
        {
          index: '04',
          title: 'Development',
          summary: 'Engineer modular React and TypeScript components with clean validation, performance care, and zero bloat.',
          clientReceives: 'Production-grade source code & interactive staging build',
        },
        {
          index: '05',
          title: 'Testing',
          summary: 'Verify navigation paths, form validation, Arabic/English layouts, keyboard focus, and build hygiene.',
          clientReceives: 'Cross-device verification & linted release candidate',
        },
        {
          index: '06',
          title: 'Delivery & Improvement',
          summary: 'Launch cleanly with clear documentation and continue refining features as your organization grows.',
          clientReceives: 'Deployed platform & structured evolution path',
        },
      ],
      principlesTitle: 'Five Engineering Standards',
      principles: [
        {
          index: '01',
          title: 'Design that serves people',
          summary:
            'Intuitive interfaces and clear hierarchy help users act with confidence from their first interaction.',
          businessImpact: 'Higher user clarity and stronger trust in your brand.',
        },
        {
          index: '02',
          title: 'Performance that respects time',
          summary:
            'Disciplined asset loading, lean bundles, and responsive interactions keep every screen effortless.',
          businessImpact: 'Eliminates unnecessary waiting across desktop and mobile.',
        },
        {
          index: '03',
          title: 'Engineering built for growth',
          summary:
            'Modular TypeScript architecture and clean code organization make future expansion predictable.',
          businessImpact: 'Protects your investment as your products evolve.',
        },
        {
          index: '04',
          title: 'Quality through testing',
          summary:
            'Critical user journeys, validation rules, and responsive breakpoints are verified systematically before launch.',
          businessImpact: 'Steadier releases and lower operational friction.',
        },
        {
          index: '05',
          title: 'Security-minded development',
          summary:
            'Input hygiene, clean data boundaries, and responsible engineering habits are embedded from day one.',
          businessImpact: 'Dependable foundations built without hollow guarantees.',
        },
      ],
      faq: {
        kicker: 'Common Questions',
        title: 'Clear answers before we start.',
        lead: 'Everything non-technical founders and managers usually ask before starting a project with NERAVEM.',
        items: [
          {
            id: 'no-tech-bg',
            question: 'Do I need any technical background to work with NERAVEM?',
            answer:
              'Not at all. We translate your business goals into clear visual steps, show you interactive previews early, and handle every engineering detail without overwhelming you with jargon.',
          },
          {
            id: 'timeline',
            question: 'How long does it typically take to launch?',
            answer:
              'A focused company website typically takes 2 to 4 weeks from scope alignment, while custom portals or multi-workflow applications generally take 4 to 8 weeks depending on features and content readiness.',
          },
          {
            id: 'ownership',
            question: 'Do I fully own my website, design, and codebase?',
            answer:
              'Yes. Once delivered, your organization retains full ownership of its brand assets, domain, deployed interfaces, and source code—with clean structure so nothing locks you in.',
          },
          {
            id: 'tracking',
            question: 'How do I follow progress and submit updates?',
            answer:
              'You can sign in with Google directly into your NERAVEM Client Workspace to save briefs, review project stages, and keep everything organized in one place.',
          },
          {
            id: 'post-launch',
            question: 'What happens after the website launches?',
            answer:
              'We verify cross-device performance before launch and remain available for ongoing maintenance, speed tuning, and adding new capabilities as your company grows.',
          },
        ],
      },
      securityDivision: {
        kicker: 'Future Specialized Division',
        status: 'Coming Soon',
        title: 'NERAVEM Security',
        description:
          'Security informs how we write every line of software today. Behind the scenes, NERAVEM is preparing a dedicated cybersecurity division for future specialized services once full operational readiness is established.',
        imageAlt:
          'Dark titanium enterprise security hardware racks framed by brushed copper optical lines',
        cta: 'Explore Security Roadmap',
      },
      neriDivision: {
        kicker: 'Product Initiative',
        status: 'Under Development',
        title: 'NERI AI',
        positioning: 'Your AI Development Partner.',
        description:
          'An AI-powered development assistant currently in internal development—engineered to help teams understand complex codebases, trace bugs faster, and streamline engineering workflows.',
        imageAlt:
          'Precision smoked glass prisms and copper structural filaments representing NERI AI architecture',
        cta: 'Explore NERI AI',
      },
      closingCtaKicker: 'Start a Conversation',
      closingCtaTitle: 'Build something worthy of your ambition.',
      closingCtaBody:
        'Tell us what you are building and discover how NERAVEM combines engineering discipline with flagship product design.',
      closingCtaButton: 'Start a Project',
    },
    about: {
      kicker: 'About NERAVEM',
      title: 'Engineering with discipline, clarity, and enduring purpose.',
      lead: 'NERAVEM is a technology company focused on building thoughtful digital solutions through modern software engineering, web architecture, and purposeful product design.',
      studioImageAlt:
        'Modern dark architectural engineering environment framed in obsidian stone and warm copper light',
      whoWeAreTitle: 'Who We Are',
      whoWeAreParagraphs: [
        'NERAVEM was built around a clear conviction: technology only creates value when design, engineering quality, and business clarity move together. Too many digital products fall short because user experience, performance, and maintainability are treated as secondary concerns.',
        'Whether designing a flagship corporate presence or engineering a custom web application, we build every interface as a direct reflection of our client’s standards.',
      ],
      philosophyTitle: 'Engineering Philosophy',
      philosophyLead:
        'Restraint, precision, and long-term care over short-lived visual trends.',
      philosophyPillars: [
        {
          index: '01',
          title: 'Business-Outcome Architecture',
          detail:
            'Every technical decision follows a human and operational purpose—prioritizing clarity, dependability, and clean growth.',
        },
        {
          index: '02',
          title: 'Global Brand Craft',
          detail:
            'Typography, spacing, visuals, and motion work together so digital products feel authoritative and intuitive from the first impression.',
        },
        {
          index: '03',
          title: 'Modular Longevity',
          detail:
            'Clean codebases and component systems keep testing, iteration, and future capabilities straightforward long after launch.',
        },
        {
          index: '04',
          title: 'Uncompromising Honesty',
          detail:
            'We speak transparently about scope, product readiness, and engineering trade-offs—earning trust through substance rather than exaggeration.',
        },
      ],
      qualityTitle: 'Quality & Verification Discipline',
      qualityBody:
        'Every navigation path, form validation flow, bilingual RTL/LTR transition, and responsive breakpoint is checked systematically before delivery to reduce friction in real-world operation.',
      visionTitle: 'Long-Term Vision',
      visionBody:
        'Anchored by our active Software Development division, NERAVEM is steadily building toward specialized security capabilities through NERAVEM Security (Coming Soon) and developer intelligence through NERI AI (Under Development).',
      ctaTitle: 'Ready to discuss your next digital platform?',
      ctaButton: 'Start a Project',
    },
    software: {
      kicker: 'Primary Active Division',
      status: 'Active Practice',
      title: 'Software Development',
      lead: 'We design and engineer websites, web applications, and custom digital platforms built to elevate how your organization operates and communicates.',
      overviewParagraph:
        'Every capability below is structured around measurable client clarity—from responsive customer experiences to maintainable engineering foundations.',
      assetSlotTitle: 'Owner-Supplied Visual Slot · services-reference-03',
      assetSlotDescription:
        'Reserved architectural showcase frame for the third owner-supplied Services reference visual. No stock or unrelated imagery has been substituted.',
      assetSlotMeta: 'Awaiting Asset · services-reference-03',
      capabilitiesTitle: 'Capabilities & Business Value',
      capabilitiesLead:
        'Seven integrated disciplines engineered for performance, usability, and longevity.',
      clientValueLabel: 'Client Value',
      capabilities: [
        {
          index: '00',
          icon: 'compass',
          title: 'Digital Product Discovery',
          description:
            'Structured requirement clarification, scope mapping, and information architecture before engineering commitments begin.',
          clientValue:
            'Aligns technical execution directly with business outcomes and prevents expensive rework.',
          accentHex: '#3B82F6',
        },
        {
          index: '01',
          icon: 'globe',
          title: 'Website Development',
          description:
            'Flagship corporate websites and product platforms built with clean semantic HTML, modern React architecture, and refined typography.',
          clientValue:
            'Responsive websites help businesses reach customers across every device and establish immediate credibility.',
          accentHex: '#F97316',
        },
        {
          index: '02',
          icon: 'appWindow',
          title: 'Web Applications',
          description:
            'Interactive client portals, operational consoles, and browser workspaces engineered for predictable state and responsive speed.',
          clientValue:
            'Replaces fragmented spreadsheets and manual follow-ups with structured digital workflows.',
          accentHex: '#8B5CF6',
        },
        {
          index: '03',
          icon: 'code2',
          title: 'Custom Software Solutions',
          description:
            'Tailored software systems designed around unique organizational logic when generic tools slow teams down.',
          clientValue:
            'Aligns software directly with how your business operates for smoother daily execution.',
          accentHex: '#10B981',
        },
        {
          index: '04',
          icon: 'penTool',
          title: 'UI & UX Design',
          description:
            'Intentional information hierarchy, native Arabic RTL and English LTR layouts, and accessible interactive flows.',
          clientValue:
            'Well-designed interfaces make sophisticated digital services effortless to understand and adopt.',
          accentHex: '#EC4899',
        },
        {
          index: '05',
          icon: 'gauge',
          title: 'Performance Optimization',
          description:
            'Optimized media delivery, lean JavaScript bundles, minimal layout shift, and GPU-friendly motion.',
          clientValue:
            'Reduces unnecessary waiting and friction so visitors stay focused on your offering.',
          accentHex: '#F59E0B',
        },
        {
          index: '06',
          icon: 'wrench',
          title: 'Software Maintenance & Improvement',
          description:
            'Structured refactoring, dependency care, accessibility refinements, and iterative feature evolution.',
          clientValue:
            'Maintainable software makes future improvements faster, safer, and easier to scale.',
          accentHex: '#06B6D4',
        },
      ],
      processTitle: 'How NERAVEM Delivers',
      processSteps: [
        {
          index: '01',
          title: 'Align on Outcomes',
          description:
            'Define audience needs, operational bottlenecks, and clear business objectives before architecture begins.',
        },
        {
          index: '02',
          title: 'Architect & Design',
          description:
            'Craft visual hierarchy, bilingual RTL/LTR parity, and responsive layouts across all screen sizes.',
        },
        {
          index: '03',
          title: 'Build & Verify',
          description:
            'Develop modular TypeScript components with clean validation and systematic cross-device review.',
        },
        {
          index: '04',
          title: 'Refine & Evolve',
          description:
            'Optimize loading behavior, resolve edge cases, and keep documentation ready for future growth.',
        },
      ],
      ctaTitle: 'Let’s scope your digital platform together.',
      ctaDescription:
        'Share your goals and explore how NERAVEM can translate them into a refined, reliable digital product.',
      ctaButton: 'Start a Project',
    },
    security: {
      kicker: 'Future Specialized Division',
      status: 'Coming Soon',
      title: 'NERAVEM Security',
      lead: 'Security is fundamental to responsible engineering. NERAVEM Security is currently being developed as a dedicated division for future specialized services.',
      vaultImageAlt:
        'Dark titanium security vault and enterprise infrastructure corridor lit by linear copper accents',
      overviewTitle: 'Security Discipline Today—Specialized Division Ahead',
      overviewParagraphs: [
        'Strong digital systems begin with disciplined development: validating every user input, separating sensitive boundaries, and writing clean, predictable code across our active Software Development practice.',
        'Dedicated security engagements demand formal operational readiness and verified governance. NERAVEM is preparing NERAVEM Security deliberately so that every future service meets uncompromising standards.',
      ],
      scopeTitle: 'Current Scope & Transparency',
      scopeBoundaries: [
        {
          index: '01',
          title: 'Upcoming Service Availability',
          explanation:
            'NERAVEM Security is not yet open for commercial engagements and does not currently accept penetration-testing or audit requests.',
        },
        {
          index: '02',
          title: 'Verified Readiness First',
          explanation:
            'We make no claims of external certifications or an active security operations team prior to official launch.',
        },
        {
          index: '03',
          title: 'Security-Minded Software Builds',
          explanation:
            'While no system can promise absolute protection, our software team embeds careful validation and defensive habits throughout development.',
        },
      ],
      roadmapTitle: 'Preparing for Launch',
      roadmapDescription:
        'Full details on NERAVEM Security’s service scope and methodology will be announced when the division reaches operational readiness.',
      ctaTitle: 'Building a new web platform or application today?',
      ctaDescription:
        'Our active Software Development division applies security-minded coding practices across every build.',
      ctaButton: 'Explore Software Development',
    },
    neri: {
      kicker: 'Product Initiative',
      status: 'Under Development',
      title: 'NERI AI',
      positioning: 'Your AI Development Partner.',
      lead: 'NERI is an AI-powered development assistant under active internal development at NERAVEM—built to help engineers comprehend complex software projects, debug clearly, and accelerate workflows.',
      coreImageAlt:
        'Smoked obsidian glass prisms suspended in brushed copper structural filaments representing NERI AI',
      clarityNotice:
        'Development Status: NERI AI is currently in internal development and is not yet available as a public commercial product or subscription.',
      directionTitle: 'Four Core Engineering Pillars',
      directionLead:
        'Designed around real software comprehension and debugging workflows rather than generic chat.',
      pillars: [
        {
          index: '01',
          title: 'Coding Assistance',
          description:
            'Context-aware implementation guidance and structured refactoring aligned with maintainable engineering patterns.',
        },
        {
          index: '02',
          title: 'Understanding Software Projects',
          description:
            'Mapping module boundaries, dependencies, and data flows so teams orient inside unfamiliar repositories rapidly.',
        },
        {
          index: '03',
          title: 'Code Explanation & Debugging',
          description:
            'Pinpointing likely failure paths and explaining complex logic in direct, actionable engineering language.',
        },
        {
          index: '04',
          title: 'Development Workflow Support',
          description:
            'Supporting test structuring, architectural documentation, and pre-review checks across daily builds.',
        },
      ],
      architectureCaption: 'NERI AI Conceptual Workflow · Under Development',
      workflowLabels: [
        'Repository Context',
        'Structural Analysis',
        'Root-Cause Debugging',
        'Workflow Support',
      ],
      ctaTitle: 'Looking to partner with our engineering team today?',
      ctaDescription:
        'While NERI AI continues development, our Software Development division is ready to discuss your custom web or application project.',
      ctaButton: 'Start a Project',
    },
    work: {
      kicker: 'Selected Work',
      title: 'Flagship Demonstrations',
      lead: 'Explore how NERAVEM designs, structures, and engineers digital platforms—from B2B portals to high-contrast bilingual experiences.',
      honestyNote:
        'Demonstration Note: The showcases below are clearly labeled Demonstration Projects illustrating NERAVEM’s design and architectural craft rather than fabricated client claims.',
      filterAria: 'Filter demonstration projects by category',
      filters: {
        all: 'All Showcases',
        web: 'Web Platforms',
        operations: 'Operations Systems',
        commerce: 'Digital Presence',
      },
      labels: {
        problem: 'Challenge Explored',
        outcomeFocus: 'Business Value Focus',
        architecture: 'Architectural Stack',
        inspect: 'Inspect Architecture',
      },
      projects: [
        {
          id: 'client-portal',
          category: 'web',
          title: 'Unified B2B Client & Project Portal',
          type: 'Web Application',
          statusLabel: 'Demonstration Project',
          summary:
            'A cohesive enterprise workspace designed to centralize milestones, deliverable reviews, and stakeholder approvals in one structured interface.',
          problemExplored:
            'Explores how service organizations can replace scattered email chains and static spreadsheets with a crisp, single-source portal.',
          outcomeFocus:
            'Reduces onboarding friction and makes operational progress immediately legible to executive stakeholders.',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Modular Routing'],
          imageAlt:
            'Dark frameless monitor displaying a refined modular B2B client portal interface in graphite and copper',
        },
        {
          id: 'operations-console',
          category: 'operations',
          title: 'Modular Operations & Workflow Console',
          type: 'Enterprise Interface',
          statusLabel: 'Demonstration Project',
          summary:
            'An operational console engineered for scanning structured queues, filtering states, and reviewing records with calm visual discipline.',
          problemExplored:
            'Solves visual overload in internal operations software by combining strong contrast hierarchy with keyboard-friendly navigation.',
          outcomeFocus:
            'Enables teams to identify workflow bottlenecks faster and complete multi-step reviews with minimal fatigue.',
          technologies: ['React', 'TypeScript', 'IBM Plex Mono', 'Responsive Grid'],
          imageAlt:
            'Ultrawide architectural studio display presenting a structured dark-mode operational dashboard',
        },
        {
          id: 'bilingual-commerce',
          category: 'commerce',
          title: 'Bilingual Global Brand & Catalog Experience',
          type: 'Responsive Web Platform',
          statusLabel: 'Demonstration Project',
          summary:
            'A synchronized English (LTR) and Arabic (RTL) product showcase and structured inquiry platform built for seamless desktop and mobile discovery.',
          problemExplored:
            'Demonstrates how international organizations can deliver equal typographic polish in both Arabic and English without layout compromises.',
          outcomeFocus:
            'Broadens reach across bilingual markets while maintaining brand authority and fast browsing.',
          technologies: ['React', 'TypeScript', 'RTL/LTR Architecture', 'Bilingual i18n'],
          imageAlt:
            'Sleek black laptop and smartphone resting on dark basalt stone showing synchronized editorial brand layouts',
        },
      ],
      ctaTitle: 'Ready to build a platform of this caliber?',
      ctaDescription:
        'Share your requirements with NERAVEM and let’s plan a digital product tailored to your organization.',
      ctaButton: 'Start a Project',
    },
    contact: {
      kicker: 'Project Inquiry',
      title: 'Start a Project with NERAVEM',
      lead: 'Tell us about your organization, goals, and timeline using the structured project brief below.',
      demoBannerTitle: 'Direct Cloud Inquiry & Client Workspace',
      demoBannerBody:
        'Fill out your brief below or use our 1-Minute Scope Planner. Sign in with Google to save your project brief permanently to our cloud database and track its status anytime.',
      guidanceTitle: 'What Helps Us Prepare Your Proposal',
      guidanceItems: [
        {
          index: '01',
          title: 'Your Business Goal',
          detail:
            'Tell us in your own words what you want customers or your team to achieve—no technical terms needed.',
        },
        {
          index: '02',
          title: 'Platform Scope',
          detail:
            'Whether it is a flagship website, digital catalog, client portal, or speed & design upgrade.',
        },
        {
          index: '03',
          title: 'Transparent Roadmap',
          detail:
            'We respond with a structured plan, realistic timeline, and clear milestones from day one.',
        },
      ],
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Work Email',
        emailPlaceholder: 'name@company.com',
        companyLabel: 'Company or Organization',
        companyOptional: 'Optional',
        companyPlaceholder: 'Organization name',
        projectTypeLabel: 'Project Type',
        projectTypePlaceholder: 'Select a category',
        projectTypes: [
          { value: 'website', label: 'Flagship Website Development' },
          { value: 'webapp', label: 'Web Application or Client Portal' },
          { value: 'custom', label: 'Custom Software Solution' },
          { value: 'uiux', label: 'Product Design & Bilingual UX' },
          { value: 'optimization', label: 'Performance & Architecture Upgrade' },
          { value: 'general', label: 'General Partnership Inquiry' },
        ],
        budgetLabel: 'Estimated Investment Range',
        budgetOptional: 'Optional',
        budgetPlaceholder: 'Select an approximate range (optional)',
        budgetRanges: [
          { value: 'exploring', label: 'Still defining scope' },
          { value: 'under-5k', label: 'Under $5,000' },
          { value: '5k-15k', label: '$5,000 – $15,000' },
          { value: '15k-35k', label: '$15,000 – $35,000' },
          { value: '35k-plus', label: '$35,000+' },
        ],
        descriptionLabel: 'Project Overview',
        descriptionPlaceholder:
          'Describe what you are looking to build, who will use it, and the key outcomes you want to achieve...',
        submitLabel: 'Submit Project Brief',
        requiredNote: 'Required fields are marked clearly. Sign in with Google to sync briefs to your Cloud Workspace.',
        errors: {
          nameRequired: 'Please enter your name.',
          nameShort: 'Name should be at least 2 characters.',
          emailRequired: 'Please enter an email address.',
          emailInvalid: 'Please enter a valid email address (e.g., name@company.com).',
          projectTypeRequired: 'Please select a project type.',
          descriptionRequired: 'Please provide an overview of your project.',
          descriptionShort: 'Please include at least 20 characters so the project context is clear.',
        },
        confirmation: {
          title: 'Project Brief Prepared',
          notice:
            'Your project brief is validated and formatted below. Sign in with Google in one click to save it permanently to your NERAVEM Cloud Workspace.',
          summaryHeading: 'Formatted Inquiry Brief',
          copyButton: 'Copy Project Brief',
          copiedButton: 'Copied to Clipboard',
          resetButton: 'Create Another Brief',
        },
      },
    },
    footer: {
      description:
        'Engineering thoughtful digital products, web platforms, and software systems built for clarity, performance, and lasting business value.',
      companyHeading: 'Company',
      divisionsHeading: 'Divisions & Work',
      inquiryHeading: 'Start Your Project',
      inquiryNote:
        'Use the 1-minute Scope Planner or submit a brief inside your signed-in Client Workspace to receive a tailored roadmap.',
      languageLabel: 'Language',
      copyright: '© 2026 NERAVEM. All rights reserved.',
      honestyFootNote: 'Engineering the Future. Building with Purpose.',
    },
  },
  ar: {
    brand: {
      name: 'نيرافيم',
      otherScriptName: 'NERAVEM',
      tagline: 'نهندس المستقبل. نبني بهدف.',
      supporting:
        'نصمّم ونطوّر حلولًا رقمية بدقة وموثوقية ووعيٍ أمني، لمساعدة المؤسسات على تحقيق نتائج أعمال حقيقية ومستدامة، لا مجرد كتابة أسطر برمجية.',
    },
    seo: {
      home: {
        title: 'نيرافيم (NERAVEM) — نهندس المستقبل. نبني بهدف.',
        description:
          'نصمّم ونطوّر حلولًا رقمية بدقة وموثوقية ووعيٍ أمني، لمساعدة المؤسسات على تحقيق نتائج أعمال حقيقية ومستدامة، لا مجرد كتابة أسطر برمجية.',
      },
      about: {
        title: 'عن نيرافيم (NERAVEM) — الفلسفة الهندسية والرؤية',
        description:
          'تعرّف على نيرافيم وفلسفتنا الهندسية والتزامنا بالتطوير المدروس وجودة الأنظمة ورؤيتنا طويلة المدى.',
      },
      software: {
        title: 'تطوير البرمجيات — نيرافيم (NERAVEM)',
        description:
          'تطوير المواقع وتطبيقات الويب والحلول البرمجية المخصصة وتصميم واجهات الاستخدام وتحسين الأداء لتحقيق نتائج أعمال ملموسة.',
      },
      security: {
        title: 'أمن نيرافيم (قريباً) — هندسة برمجية واعية بالأمان',
        description:
          'استكشف قسم الأمن السيبراني المستقبلي في نيرافيم وكيف ينعكس التفكير الأمني على ممارساتنا في تطوير البرمجيات.',
      },
      neri: {
        title: 'ذكاء NERI (قيد التطوير) — شريكك الذكي في التطوير',
        description:
          'تعرّف على NERI AI، مساعد التطوير البرمجي المدعوم بالذكاء الاصطناعي وقيد التطوير حالياً في نيرافيم.',
      },
      work: {
        title: 'أعمالنا — مشاريع استعراضية | نيرافيم (NERAVEM)',
        description:
          'استعرض نماذج لمشاريع برمجية استعراضية توضح نهج نيرافيم في البنية الهندسية ووضوح الواجهات وتجربة المستخدم.',
      },
      contact: {
        title: 'ابدأ مشروعاً — تواصل مع نيرافيم (NERAVEM)',
        description:
          'شارك متطلبات مشروعك أو منصتك الرقمية عبر نموذج الاستفسار المنظم في نيرافيم.',
      },
    },
    nav: {
      skipToContent: 'انتقل إلى المحتوى الرئيسي',
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'الخدمات',
      expertise: 'الخبرات',
      company: 'الشركة',
      software: 'تطوير البرمجيات',
      security: 'أمن نيرافيم',
      neri: 'ذكاء NERI',
      work: 'أعمالنا',
      contact: 'تواصل معنا',
      startProject: 'ابدأ مشروعاً',
      switchLanguageLabel: 'English',
      switchLanguageAria: 'التبديل إلى اللغة الإنجليزية',
      openMenuAria: 'فتح قائمة التنقل',
      closeMenuAria: 'إغلاق قائمة التنقل',
      primaryNavAria: 'التنقل الرئيسي',
      mobileNavAria: 'قائمة التنقل للجوال',
      dropdowns: {
        softwareDesc: 'المواقع وتطبيقات الويب والبرمجيات المخصصة وتصميم الواجهات وتحسين الأداء.',
        whatWeDoLabel: 'ماذا نبني',
        whatWeDoDesc: 'استعراض تفاعلي للقدرات الهندسية من مرحلة الاكتشاف حتى الصيانة.',
        approachLabel: 'كيف نُسلّم العمل',
        approachDesc: 'ست مراحل منظمة تنقل المشروع من الفهم إلى الإطلاق والتطوير المستمر.',
        techLabel: 'التقنيات المستخدمة',
        techDesc: 'منظومة الواجهات والخوادم وقواعد البيانات والذكاء الاصطناعي الهندسي.',
        industriesLabel: 'القطاعات والتطبيقات',
        industriesDesc: 'مجالات تشغيلية تصنع فيها البرمجيات المخصصة وضوحاً وقيمة ملموسة.',
        aboutDesc: 'فلسفتنا الهندسية ومعايير الجودة ورؤيتنا طويلة المدى.',
        securityDesc: 'قسم الأمن السيبراني المستقبلي — قيد التحضير قبل الإطلاق.',
        neriDesc: 'شريكك الذكي في التطوير — قيد التطوير الداخلي حالياً.',
      },
    },
    home: {
      heroKicker: 'مواقع الشركات · المتاجر الرقمية · الأنظمة المخصصة',
      heroHeadlineLine1: 'نهندس المستقبل.',
      heroHeadlineLine2: 'نبني بهدف.',
      heroDescription:
        'نحوّل فكرة شركتك إلى موقع إلكتروني سريع، أو متجر رقمي، أو نظام عمل متكامل — بلغة واضحة وخطوات مدروسة من البداية حتى الإطلاق دون أي تعقيد تقني عليك.',
      heroImageAlt:
        'تكوين معماري داكن من الحجر البازلتي والزجاج المدخن بإضاءة نحاسية هندسية دقيقة',
      primaryCta: 'ابدأ مشروعاً',
      secondaryCta: 'خطط مشروعك في دقيقة',
      planProjectCta: 'استكشف خدماتنا',
      clickCueLabel: 'عرض التفاصيل',
      heroPillars: [
        { id: 'software', index: '01', label: 'تطوير البرمجيات' },
        { id: 'work', index: '02', label: 'معرض التصورات' },
        { id: 'security', index: '03', label: 'أمن نيرافيم', status: 'قريباً' },
        { id: 'neri', index: '04', label: 'ذكاء NERI', status: 'قيد التطوير' },
      ],
      introHeading: 'هندسة بلغة الأعمال',
      introTitle: 'لست بحاجة لفهم البرمجة لتطلق منصة رقمية تليق بشركتك.',
      introLead:
        'معظم أصحاب الشركات يعرفون النتيجة المطلوبة—ثقة أكبر من العملاء وتنظيم أسرع للعمل—دون رغبة في الغرق وسط مصطلحات تقنية معقدة.',
      introBody:
        'تتولى نيرافيم التخطيط وتصميم التجربة بالعربية والإنجليزية والبناء الهندسي المتكامل، مع رؤية واضحة لكل مرحلة حتى لحظة الإطلاق.',
      introLinkLabel: 'اقرأ عن فلسفتنا',
      selectedWorkHeading: 'أعمال مختارة',
      selectedWorkTitle: 'نماذج تفاعلية لما نبنيه لشركتك.',
      selectedWorkLead:
        'تصفح كيف نبني بوابات العملاء ولوحات التشغيل والمتاجر ثنائية اللغة. اضغط على أي مشروع لاستعراض شاشات التفاعل الحية إلى جانب شرحه المبسط.',
      selectedWorkCta: 'استكشف جميع النماذج',
      inspectProjectLabel: 'معاينة الواجهة الحية',
      whatWeDo: {
        kicker: 'ماذا نقدم',
        title: 'قدرات هندسية متكاملة موجّهة نحو نتائج الأعمال.',
        lead: 'اختر التخصص المرقّم أدناه لاستعراض المخرجات، والبنية الهندسية، والقيمة التي تضيفها لمؤسستك.',
        deliverablesLabel: 'المخرجات الأساسية',
        clientValueLabel: 'النتيجة للأعمال',
        exploreServiceLabel: 'استعراض قسم البرمجيات',
        items: [
          {
            index: '00',
            icon: 'compass',
            title: 'استكشاف المنتج الرقمي',
            summary:
              'قبل كتابة الشيفرة البرمجية، نوضّح رحلة المستخدم ونقاط الاحتكاك التشغيلية ونطاق التنفيذ لتبني الفرق النظام الصحيح دون هدر للوقت.',
            deliverables: [
              'هندسة المعلومات وخريطة المنصة',
              'مسارات المستخدم ومخطط النطاق',
              'خطة البنية التقنية والاختيار الهندسي',
            ],
            clientValue:
              'يمنع التعديلات المكلفة في منتصف البناء ويوحّد الفريق حول أهداف واضحة.',
            accentHex: '#3B82F6',
            visualVariant: 'discovery',
          },
          {
            index: '01',
            icon: 'globe',
            title: 'تطوير المواقع الإلكترونية',
            summary:
              'مواقع مؤسسية رائدة ومنصات منتجات مبنية بشيفرة دلالية نظيفة ومعمارية React حديثة ودقة استجابة على كل شاشة.',
            deliverables: [
              'صفحات متجاوبة لسطح المكتب والجوال',
              'تكافؤ أصيل بين العربية RTL والإنجليزية LTR',
              'بيانات منظمة وصديقة لمحركات البحث',
            ],
            clientValue:
              'يرسخ مصداقية علامتك من النظرة الأولى ويحول الزوار إلى محادثات عمل جادة.',
            accentHex: '#F97316',
            visualVariant: 'websites',
          },
          {
            index: '02',
            icon: 'appWindow',
            title: 'تطوير تطبيقات الويب',
            summary:
              'بوابات عملاء تفاعلية ولوحات تشغيل ومساحات عمل عبر المتصفح مصممة لاستقرار الحالة وسهولة الاستخدام اليومي.',
            deliverables: [
              'مساحات عمل React و TypeScript معيارية',
              'نماذج تفاعلية وتحقق منظم من المدخلات',
              'بنية واجهات واضحة الأدوار',
            ],
            clientValue:
              'يستبدل الجداول المتفرقة والمتابعات اليدوية بمسارات عمل رقمية موثوقة.',
            accentHex: '#8B5CF6',
            visualVariant: 'webapps',
          },
          {
            index: '03',
            icon: 'code2',
            title: 'تطوير البرمجيات المخصصة',
            summary:
              'أنظمة برمجية مصممة خصيصاً لمنطق عمل مؤسستك عندما تفرض الحلول الجاهزة قيوداً تبطئ حركة فريقك.',
            deliverables: [
              'نمذجة بيانات متوافقة مع عملياتك',
              'تصميم واجهات الربط والتكامل',
              'قواعد شيفرة نظيفة قابلة للتوسع',
            ],
            clientValue:
              'يطوّع التقنية لخدمة أسلوب عملك الفعلي مع نمو متطلبات مؤسستك.',
            accentHex: '#10B981',
            visualVariant: 'custom',
          },
          {
            index: '04',
            icon: 'penTool',
            title: 'تصميم واجهات وتجربة المستخدم',
            summary:
              'تسلسل طباعي رصين وتوازن في المساحات ودعم أصيل للغتين وتفاعلات مدروسة لتيسير الفهم من الاستخدام الأول.',
            deliverables: [
              'نظام تصميم موحد ومتغيرات قياسية',
              'إتاحة الوصول ولوحة المفاتيح وتباين واضح',
              'مواصفات تفاعلية للمكونات والأنماط',
            ],
            clientValue:
              'يجعل الخدمات الرقمية المتقدمة بديهية وسريعة الاعتماد لدى العملاء والفرق.',
            accentHex: '#EC4899',
            visualVariant: 'uiux',
          },
          {
            index: '05',
            icon: 'gauge',
            title: 'تحسين الأداء والسرعة',
            summary:
              'ضبط أحجام الحزم البرمجية وتقسيم المسارات وتحميل الوسائط واستقرار التخطيط لضمان سرعة واستجابة على الأجهزة الحقيقية.',
            deliverables: [
              'تقسيم التحميل وتخفيف حجم الحزم',
              'ترتيب أولوية تحميل الصور والأصول',
              'مراجعة ثبات التخطيط وتقليل الحركة',
            ],
            clientValue:
              'يحترم وقت المستخدم ويبقي تركيزه على خدماتك عبر مختلف الشبكات.',
            accentHex: '#F59E0B',
            visualVariant: 'performance',
          },
          {
            index: '06',
            icon: 'wrench',
            title: 'صيانة البرمجيات وتطويرها',
            summary:
              'إعادة هيكلة منظمة وتحديث الاعتماديات وتحسين إتاحة الوصول وإضافة التحسينات المستمرة لاستدامة جودة المنصة بعد الإطلاق.',
            deliverables: [
              'تعزيز TypeScript وإعادة هيكلة المكونات',
              'مراجعة شاملة للتوافق عبر الأجهزة',
              'توسيع المزايا بخطوات منضبطة',
            ],
            clientValue:
              'يحمي استثمارك البرمجي ويحافظ على موثوقية الإطلاقات المستمرة.',
            accentHex: '#06B6D4',
            visualVariant: 'maintenance',
          },
        ],
      },
      engagementModels: {
        kicker: 'كيف نبدأ معاً',
        title: 'اختر مسار البداية المناسب لمرحلة شركتك الآن.',
        lead: 'بدون تعقيد أو حزم غامضة—ابدأ بما تحتاجه أعمالك اليوم وتوسّع بسلاسة في أي وقت.',
        paceLabel: 'المدة المعتادة',
        includesLabel: 'ماذا يشمل المسار',
        items: [
          {
            index: '01',
            title: 'موقع تعريفي رائد للشركة',
            audience: 'الأنسب للشركات الباحثة عن حضور قوي وثقة فورية أمام العملاء',
            pace: '2 – 4 أسابيع',
            summary:
              'موقع سريع بتصميم عالمي يعرض خدماتك بوضوح ويحوّل الزوار إلى طلبات تواصل منظمة.',
            includes: [
              'تصميم خاص يعكس هوية علامتك',
              'نسخة عربية (RTL) وإنجليزية متكاملة',
              'ربط الطلبات ببوابة العملاء السحابية',
            ],
            accentHex: '#F97316',
            projectType: 'website',
            ctaLabel: 'ابدأ بموقع شركتك',
          },
          {
            index: '02',
            title: 'بوابة عملاء أو نظام مخصص',
            audience: 'الأنسب للفرق التي تريد استبدال الجداول اليدوية بمنصة منظمة',
            pace: '4 – 8 أسابيع',
            summary:
              'تطبيق ويب تفاعلي، بوابة حجوزات وطلبات، أو لوحة إدارة عمليات مصممة على مقاس أسلوب عملك.',
            includes: [
              'تسجيل دخول وصلاحيات وقاعدة بيانات سحابية',
              'متابعة حالات الطلبات وسير العمل يومياً',
              'استخدام سلس على الجوال وسطح المكتب',
            ],
            accentHex: '#3B82F6',
            projectType: 'webapp',
            ctaLabel: 'خطط لمنصتك الخاصة',
          },
          {
            index: '03',
            title: 'متجر رقمي أو تطوير موقع حالي',
            audience: 'الأنسب للمشاريع التي تريد تحديث واجهة قديمة أو بطيئة',
            pace: '2 – 5 أسابيع',
            summary:
              'ترقية موقعك أو كتالوج منتجاتك لتجربة سريعة وجذابة ترفع تفاعل العملاء على الهاتف.',
            includes: [
              'إعادة تصميم حديثة وتحسين رحلة العميل',
              'رفع سرعة التصفح وتجاوب الشاشات',
              'تهيئة محركات البحث وتسهيل طلب الخدمة',
            ],
            accentHex: '#10B981',
            projectType: 'uiux',
            ctaLabel: 'طوّر واجهتك الحالية',
          },
        ],
      },
      scopePlanner: {
        kicker: 'مساعد التخطيط في دقيقة',
        title: 'لست متأكداً من أين تبدأ؟ رتّب فكرة مشروعك في 4 خطوات بسيطة.',
        lead: 'أجب عن أربعة أسئلة بلغة الأعمال العادية—دون أي خبرة برمجية—واحصل فوراً على تصور جاهز للإرسال.',
        stepLabel: 'الخطوة',
        ofLabel: 'من',
        backLabel: 'السابق',
        restartLabel: 'إعادة الاختيار',
        recommendationKicker: 'التصور المقترح لمشروعك',
        recommendedTrackLabel: 'المسار الأنسب لك',
        estimatedPaceLabel: 'المدة التقديرية للتنفيذ',
        includedOutcomesLabel: 'أبرز ما ستحصل عليه',
        sendPlanCta: 'أكمل بهذه الخطة إلى نموذج الطلب',
        goals: [
          {
            id: 'company-site',
            title: 'موقع تعريفي لشركتي',
            subtitle: 'عرض خدماتنا وهويتنا باحترافية وجذب عملاء جدد',
            projectType: 'website',
            recommendedTitle: 'موقع مؤسسي ثنائي اللغة عالي الثقة',
            paceBase: '2 – 4 أسابيع',
            outcomes: [
              'رسالة واضحة تقنع صاحب القرار خلال ثوانٍ',
              'سرعة فائقة على الجوال وتسهيل إرسال الطلبات',
              'تصميم عالمي يرفع قيمة علامتك أمام المنافسين',
            ],
          },
          {
            id: 'commerce-catalog',
            title: 'متجر إلكتروني أو كتالوج منتجات',
            subtitle: 'عرض المنتجات بشكل مرتب وتسهيل تصفحها وطلبها من الجوال',
            projectType: 'website',
            recommendedTitle: 'واجهة متجر وكتالوج رقمي تفاعلي',
            paceBase: '3 – 6 أسابيع',
            outcomes: [
              'تصفح سريع وفرز واضح للأقسام والمنتجات',
              'تجربة طلب واستفسار سلسة على الهواتف',
              'عرض متكافئ بالعربية والإنجليزية بدون أخطاء',
            ],
          },
          {
            id: 'portal-system',
            title: 'نظام إدارة أو بوابة عملاء خاصة',
            subtitle: 'تنظيم الطلبات أو الحجوزات أو شغل الفريق اليومي أونلاين',
            projectType: 'webapp',
            recommendedTitle: 'تطبيق ويب مخصص وبوابة عملاء سحابية',
            paceBase: '4 – 8 أسابيع',
            outcomes: [
              'حسابات مستخدمين وقاعدة بيانات سحابية آمنة',
              'لوحة متابعة واضحة تغنيك عن ملفات الإكسل المتفرقة',
              'بنية مرنة تكبر مع زيادة عدد عملائك',
            ],
          },
          {
            id: 'guidance',
            title: 'لدي فكرة وأحتاج مساعدة لاختيار الأنسب',
            subtitle: 'غير متأكد هل أبدأ بموقع أم تطبيق أم تطوير فكرة قائمة',
            projectType: 'general',
            recommendedTitle: 'جلسة استكشاف وخارطة طريق مبدئية',
            paceBase: 'أسبوع استكشاف + تنفيذ مرن',
            outcomes: [
              'ترتيب أولويات المشروع بلغة واضحة ومباشرة',
              'تحديد النطاق الصحيح لتفادي أي تكلفة أو وقت مهدر',
              'تصور تفاعلي واضح قبل الالتزام بالبناء الكامل',
            ],
          },
        ],
        readinessOptions: [
          {
            id: 'scratch',
            title: 'نبدأ من الصفر تماماً',
            subtitle: 'نحتاج مساعدتكم في ترتيب الشكل والهيكل والمحتوى من البداية',
          },
          {
            id: 'brand-ready',
            title: 'لدينا فكرة وهوية أولية',
            subtitle: 'نحن نعرف خدماتنا جيداً ونريد منصة احترافية تعبر عنا',
          },
          {
            id: 'upgrade',
            title: 'تطوير موقع أو نظام قائم',
            subtitle: 'لدينا موقع حالي لكنه بطيء أو قديم أو لا يعكس مستوانا',
          },
        ],
        languageOptions: [
          {
            id: 'bilingual',
            title: 'العربية والإنجليزية معاً',
            subtitle: 'نسختان متزامنتان للوصول للسوق المحلي والعالمي',
          },
          {
            id: 'arabic',
            title: 'العربية بشكل أساسي',
            subtitle: 'تصميم أصيل من اليمين لليسار بخطوط عربية مريحة',
          },
          {
            id: 'english',
            title: 'الإنجليزية بشكل أساسي',
            subtitle: 'واجهة موجهة للأسواق الدولية والشركاء العالميين',
          },
        ],
        timelineOptions: [
          {
            id: 'priority',
            title: 'في أقرب وقت ممكن',
            subtitle: 'لدينا موعد إطلاق قريب ونحتاج سرعة في الإنجاز',
            paceNote: 'أولوية في جدولة التنفيذ',
          },
          {
            id: 'steady',
            title: 'خلال شهر إلى شهرين',
            subtitle: 'إيقاع متوازن يسمح بمراجعة كل خطوة بهدوء وإتقان',
            paceNote: 'إيقاع تسليم قياسي متوازن',
          },
          {
            id: 'exploring',
            title: 'ما زلت أستكشف الخيارات',
            subtitle: 'أجمع صورة واضحة عن النطاق والخطوات قبل البدء الفعلي',
            paceNote: 'نطاق مرن للاستكشاف والتخطيط',
          },
        ],
      },
      techExpertise: {
        kicker: 'التقنيات المستخدمة',
        title: 'تقنيات حديثة تضمن سرعة موقعك واستقراره.',
        lead: 'اضغط على أي تقنية أدناه لتعرف ببساطة كيف تخدم سرعة منصتك وأمانها وسهولة تطويرها مستقبلاً.',
        categories: [
          { id: 'all', label: 'جميع التقنيات' },
          { id: 'frontend', label: 'الواجهات الأمامية' },
          { id: 'backend', label: 'الأنظمة الخلفية' },
          { id: 'databases', label: 'قواعد البيانات' },
          { id: 'cloud', label: 'السحابة والنشر' },
          { id: 'ai', label: 'هندسة الذكاء الاصطناعي' },
          { id: 'tools', label: 'أدوات البناء' },
        ],
        items: [
          {
            id: 'react',
            name: 'React',
            category: 'frontend',
            categoryLabel: 'الواجهات الأمامية',
            iconId: 'react',
            accentHex: '#3B82F6',
            role: 'واجهات مكونات معيارية وتطبيقات ويب تفاعلية سريعة الاستجابة.',
            scopeNote: 'بيئة الإنتاج النشطة',
          },
          {
            id: 'typescript',
            name: 'TypeScript',
            category: 'frontend',
            categoryLabel: 'الواجهات الأمامية',
            iconId: 'typescript',
            accentHex: '#38BDF8',
            role: 'انضباط صارم للأنواع البرمجية عبر حالة الواجهة ونماذج البيانات.',
            scopeNote: 'المعيار الهندسي الأساسي',
          },
          {
            id: 'tailwind',
            name: 'Tailwind CSS',
            category: 'frontend',
            categoryLabel: 'الواجهات الأمامية',
            iconId: 'tailwind',
            accentHex: '#06B6D4',
            role: 'تنسيق دقيق بمتغيرات التصميم مع دعم منطقي أصيل لـ RTL و LTR.',
            scopeNote: 'نظام تصميم ثنائي اللغة',
          },
          {
            id: 'nodejs',
            name: 'Node.js و Express',
            category: 'backend',
            categoryLabel: 'الأنظمة الخلفية',
            iconId: 'nodejs',
            accentHex: '#10B981',
            role: 'حدود واجهات برمجة التطبيقات والتحقق من الطلبات وتوجيه الخادم.',
            scopeNote: 'معمارية الخادم',
          },
          {
            id: 'python',
            name: 'Python',
            category: 'backend',
            categoryLabel: 'الأنظمة الخلفية',
            iconId: 'python',
            accentHex: '#F59E0B',
            role: 'مسارات الأتمتة ومعالجة البيانات وبناء النماذج الذكية.',
            scopeNote: 'البيانات والأتمتة',
          },
          {
            id: 'postgresql',
            name: 'PostgreSQL',
            category: 'databases',
            categoryLabel: 'قواعد البيانات',
            iconId: 'postgresql',
            accentHex: '#8B5CF6',
            role: 'نمذجة بيانات علائقية منظمة للأنظمة المؤسسية متعددة المستخدمين.',
            scopeNote: 'التخزين العلائقي',
          },
          {
            id: 'cloud',
            name: 'الاستضافة السحابية و HTTPS',
            category: 'cloud',
            categoryLabel: 'السحابة والنشر',
            iconId: 'cloud',
            accentHex: '#EC4899',
            role: 'توزيع سريع للواجهات وعزل متغيرات البيئة ونشر الويب الحديث.',
            scopeNote: 'اعتمادية التشغيل',
          },
          {
            id: 'gemini-ai',
            name: 'تكامل الذكاء الاصطناعي والنماذج اللغوية',
            category: 'ai',
            categoryLabel: 'هندسة الذكاء الاصطناعي',
            iconId: 'ai',
            accentHex: '#A855F7',
            role: 'يدعم البحث والتطوير الداخلي لمساعد NERI AI في فهم الشيفرة ودعم المطورين.',
            scopeNote: 'NERI AI · قيد التطوير',
          },
          {
            id: 'vite-git',
            name: 'Vite ومسارات Git',
            category: 'tools',
            categoryLabel: 'أدوات البناء',
            iconId: 'vite',
            accentHex: '#F97316',
            role: 'بناء سريع وفحص صارم للأخطاء وإصدارات قابلة للتتبع والتوثيق.',
            scopeNote: 'انضباط الجودة والبناء',
          },
        ],
      },
      industries: {
        kicker: 'مجالات نخدمها',
        title: 'تصاميم وأنظمة مخصصة حسب طبيعة نشاطك التجاري.',
        lead: 'اضغط على أي مجال لتفهم كيف نصمّم المنصة المناسبة لطبيعة عملائك وفريقك.',
        disclaimer:
          'نطاق التنفيذ: توضح هذه البطاقات التصورات الهندسية التي تبنيها نيرافيم لكل قطاع بشفافية تامة دون ادعاءات غير حقيقية.',
        items: [
          {
            index: '01',
            icon: 'briefcase',
            title: 'العمليات المؤسسية والأعمال (B2B)',
            description:
              'بوابات عملاء ولوحات اعتماد وأدوات سير عمل داخلية تحوّل الجداول المتفرقة إلى وضوح تنظيمي.',
            focusOutcome: 'رؤية أوضح لصناع القرار وتقليل الاحتكاك الإداري.',
            accentHex: '#F97316',
            ctaLabel: 'ناقش منصة عمليات',
          },
          {
            index: '02',
            icon: 'landmark',
            title: 'المنصات المالية والاستشارية',
            description:
              'واجهات شركات عالية الموثوقية وتقارير منظمة وتحقق دقيق من المدخلات بدقة هندسية.',
            focusOutcome: 'عرض واضح للأرقام الحساسة مع انضباط بصري عالٍ.',
            accentHex: '#3B82F6',
            ctaLabel: 'استكشف البنية الاستشارية',
          },
          {
            index: '03',
            icon: 'shoppingBag',
            title: 'التجارة الرقمية والكتالوجات',
            description:
              'معارض منتجات ثنائية اللغة سريعة التحميل ومسارات استفسار متجاوبة على الجوال وسطح المكتب.',
            focusOutcome: 'تصفح سلس للمنتجات عبر الأسواق العربية والإنجليزية.',
            accentHex: '#10B981',
            ctaLabel: 'خطط لواجهة متجر رقمية',
          },
          {
            index: '04',
            icon: 'graduationCap',
            title: 'التعليم والأنظمة المعرفية',
            description:
              'بوابات تعليمية سهلة الوصول وهيكلة واضحة للمحتوى والمناهج ومراكز التوثيق المؤسسي.',
            focusOutcome: 'تجربة قراءة مريحة وتنظيم بديهي لتقدم المتعلمين.',
            accentHex: '#8B5CF6',
            ctaLabel: 'صمم بوابة تعليمية',
          },
          {
            index: '05',
            icon: 'layers',
            title: 'المنصات الرقمية والبرمجيات السحابية',
            description:
              'منتجات ويب متعددة الوحدات مبنية على أسس TypeScript مرنة وجاهزة للتوسع التدريجي.',
            focusOutcome: 'بنية قابلة للصيانة تدعم تطور المنتج على المدى الطويل.',
            accentHex: '#EC4899',
            ctaLabel: 'ابدأ حواراً حول منتجك',
          },
        ],
      },
      approachHeading: 'كيف نعمل',
      approachTitle: 'ست مراحل واضحة من التوافق حتى التطوير المستمر.',
      approachLead:
        'إيقاع هندسي شفاف يضمن معرفتك الدائمة بما يُبنى، والغاية من كل قرار، وما تستلمه في كل مرحلة.',
      clientReceivesLabel: 'ما الذي تستلمه',
      approachJourney: [
        {
          index: '01',
          title: 'الاكتشاف',
          summary: 'التوافق حول أهداف الأعمال واحتياجات المستخدمين ونقاط الاحتكاك والحدود التقنية الواقعية.',
          clientReceives: 'وثيقة نطاق محددة وخارطة أولويات واضحة',
        },
        {
          index: '02',
          title: 'التخطيط',
          summary: 'رسم التسلسل المعلوماتي وبنية التنقل ثنائية اللغة وحدود البيانات ومراحل التسليم.',
          clientReceives: 'خريطة موقع تفاعلية ومخطط بنية معيارية',
        },
        {
          index: '03',
          title: 'التصميم',
          summary: 'صياغة التسلسل الطباعي والأسطح المتباينة وتكافؤ العربية والإنجليزية ومسارات التفاعل.',
          clientReceives: 'نظام واجهات متجاوب ونماذج تجربة مستخدم',
        },
        {
          index: '04',
          title: 'التطوير',
          summary: 'هندسة مكونات React و TypeScript مع التحقق المنظم من المدخلات والأداء السريع.',
          clientReceives: 'شيفرة مصدرية متينة ومعاينة تفاعلية مكتملة',
        },
        {
          index: '05',
          title: 'الاختبار',
          summary: 'فحص مسارات التنقل، ونماذج الإدخال، واتجاهات RTL/LTR، وإتاحة الوصول، ونظافة البناء.',
          clientReceives: 'تحقق شامل عبر الشاشات وإصدار خالٍ من الأخطاء',
        },
        {
          index: '06',
          title: 'التسليم والتحسين',
          summary: 'إطلاق منظم مع توثيق واضح ومسار مستمر لتطوير المزايا مع نمو مؤسستك.',
          clientReceives: 'منصة منشورة وخطة تطور وتوسع واضحة',
        },
      ],
      principlesTitle: 'خمسة معايير هندسية',
      principles: [
        {
          index: '01',
          title: 'تصميم يخدم الإنسان',
          summary:
            'واجهات بديهية وتسلسل بصري واضح يمنحان المستخدم ثقة كاملة منذ التفاعل الأول.',
          businessImpact: 'وضوح أعلى للتجربة وثقة أكبر في علامتك.',
        },
        {
          index: '02',
          title: 'أداء يحترم الوقت',
          summary:
            'تحميل منضبط للأصول البرمجية واستجابة سلسة تحافظ على انسيابية كل شاشة.',
          businessImpact: 'يلغي الانتظار غير المبرر عبر الجوال وسطح المكتب.',
        },
        {
          index: '03',
          title: 'هندسة مبنية للنمو',
          summary:
            'بنية TypeScript معيارية وشيفرة منظمة تجعل التوسع المستقبلي آمناً ومنضبطاً.',
          businessImpact: 'يحمي استثمارك التقني مع تطور احتياجات مؤسستك.',
        },
        {
          index: '04',
          title: 'الجودة عبر الاختبار',
          summary:
            'مراجعة شاملة لمسارات الاستخدام الأساسية والتحقق من المدخلات ونقاط التجاوب قبل التسليم.',
          businessImpact: 'إطلاقات أكثر استقراراً واحتكاك تشغيلي أقل.',
        },
        {
          index: '05',
          title: 'تطوير واعٍ بالأمان',
          summary:
            'التحقق الصارم من المدخلات وحماية الحدود البرمجية ممارسة أساسية منذ اليوم الأول.',
          businessImpact: 'أساس تقني مسؤول مبني دون وعود مبالغ فيها.',
        },
      ],
      faq: {
        kicker: 'أسئلة شائعة',
        title: 'إجابات صريحة لكل ما يدور في بالك قبل أن نبدأ.',
        lead: 'أكثر الأسئلة التي يطرحها أصحاب الشركات والمشاريع ممن ليست لديهم خلفية برمجية.',
        items: [
          {
            id: 'no-tech-bg',
            question: 'هل أحتاج لأي معرفة بالبرمجة أو المصطلحات التقنية لأبدأ معكم؟',
            answer:
              'إطلاقاً. دورنا أن نسمع أهدافك بلغة البيزنس العادية، ونرتب معك الأفكار ونريك تصورات مرئية واضحة خطوة بخطوة دون إغراقك في تفاصيل تقنية معقدة.',
          },
          {
            id: 'timeline',
            question: 'كم يستغرق بناء الموقع أو المنصة تقريباً؟',
            answer:
              'الموقع التعريفي المتقن يستغرق عادةً من أسبوعين إلى 4 أسابيع بعد الاتفاق على النطاق، بينما تستغرق بوابات العملاء والأنظمة المخصصة من 4 إلى 8 أسابيع حسب المزايا المطلوبة وجاهزية المحتوى.',
          },
          {
            id: 'ownership',
            question: 'هل أمتلك الموقع والكود بالكامل بعد التسليم؟',
            answer:
              'نعم بالكامل. بمجرد التسليم تمتلك شركتك كامل التصاميم والملفات والمنصة المنشورة والشيفرة المصدرية بنظام مرتب لا يقيدك بأي طرف.',
          },
          {
            id: 'tracking',
            question: 'كيف أتابع حالة طلبي وأحفظ تفاصيل مشروعي؟',
            answer:
              'يمكنك تسجيل الدخول بحساب Google مباشرة إلى بوابة عملاء نيرافيم لحفظ ملخص مشروعك في قاعدة البيانات السحابية ومتابعة حالته في أي وقت.',
          },
          {
            id: 'post-launch',
            question: 'ماذا يحدث إذا احتجت تعديلات أو تطويرات بعد الإطلاق؟',
            answer:
              'نختبر كل شاشات الموقع عبر الجوال وسطح المكتب قبل الإطلاق، ونستمر معك في الصيانة وتحسين الأداء وإضافة المزايا الجديدة كلما توسعت أعمالك.',
          },
        ],
      },
      securityDivision: {
        kicker: 'قسم متخصص مستقبلي',
        status: 'قريباً',
        title: 'أمن نيرافيم (NERAVEM Security)',
        description:
          'الوعي الأمني يوجه كل سطر برمجي نكتبه اليوم. وتعمل نيرافيم حالياً على بناء قسم أمن سيبراني متخصص لإطلاق خدمات أمنية متقدمة فور اكتمال الجاهزية التشغيلية.',
        imageAlt: 'خزائن خوادم أمنية من التيتانيوم الداكن مؤطرة بخطوط إضاءة نحاسية دقيقة',
        cta: 'اطلع على مسار القسم الأمني',
      },
      neriDivision: {
        kicker: 'مبادرة منتج',
        status: 'قيد التطوير',
        title: 'ذكاء NERI (NERI AI)',
        positioning: 'شريكك الذكي في التطوير.',
        description:
          'مساعد تطوير برمجي مدعوم بالذكاء الاصطناعي وقيد التطوير الداخلي حالياً، يُصمَّم لمساعدة المطورين على فهم المشاريع المعقدة وتتبع الأعطال بسرعة وتيسير سير العمل الهندسي.',
        imageAlt: 'مكعبات ومنشورات زجاجية داكنة متصلة بخيوط نحاسية تجسد بنية ذكاء NERI',
        cta: 'تعرّف على ذكاء NERI',
      },
      closingCtaKicker: 'ابدأ الحوار',
      closingCtaTitle: 'لنبنِ منتجاً رقمياً يليق بطموح علامتك.',
      closingCtaBody:
        'شاركنا ما تسعى لبنائه، واكتشف كيف تجمع نيرافيم بين الانضباط الهندسي وجودة التصميم العالمي.',
      closingCtaButton: 'ابدأ مشروعاً',
    },
    about: {
      kicker: 'عن نيرافيم',
      title: 'هندسة برمجية تنطلق من الانضباط والوضوح والغاية المستدامة.',
      lead: 'نيرافيم شركة تقنية تركز على بناء حلول رقمية مدروسة عبر هندسة البرمجيات الحديثة وبنية الويب المتقدمة وتصميم المنتجات الهادف.',
      studioImageAlt: 'مساحة معمارية هندسية داكنة من الحجر البازلتي وإضاءة نحاسية دافئة',
      whoWeAreTitle: 'من نحن',
      whoWeAreParagraphs: [
        'تأسست رؤية نيرافيم على قناعة واضحة: التقنية لا تصنع قيمة حقيقية إلا عندما يتحرك التصميم وجودة الهندسة ووضوح أهداف العمل في اتجاه واحد. كثير من المنتجات الرقمية تتعثر لأن تجربة المستخدم والأداء وقابلية الصيانة تُعامل كأمور ثانوية.',
        'سواء كنا نصمم واجهة حضور مؤسسي رائدة أو نهندس تطبيق ويب مخصصاً، فإننا نبني كل تفصيلة باعتبارها انعكاساً مباشراً لمعايير عميلنا أمام العالم.',
      ],
      philosophyTitle: 'الفلسفة الهندسية',
      philosophyLead: 'الاتزان والدقة والعناية طويلة المدى بدلاً من الصيحات العابرة.',
      philosophyPillars: [
        {
          index: '01',
          title: 'عمارة تنطلق من نتائج الأعمال',
          detail:
            'كل قرار تقني يخدم غاية إنسانية وتشغيلية واضحة، مع إعطاء الأولوية للوضوح والاعتمادية وسهولة النمو.',
        },
        {
          index: '02',
          title: 'حِرفية بمستوى علامة عالمية',
          detail:
            'تتكامل الخطوط والمساحات والمرئيات والحركة الدقيقة لتمنح المنتج الرقمي حضوراً واثقاً وبديهياً من النظرة الأولى.',
        },
        {
          index: '03',
          title: 'استدامة معيارية',
          detail:
            'الشيفرة النظيفة والأنظمة المعيارية تجعل الاختبار والتطوير وإضافة المزايا المستقبلية واضحة ومنخفضة الكلفة.',
        },
        {
          index: '04',
          title: 'صدق مهني لا يقبل المساومة',
          detail:
            'نتحدث بشفافية كاملة عن النطاق وجاهزية المنتجات والخيارات التقنية، لنبني الثقة بالجوهر لا بالمبالغة.',
        },
      ],
      qualityTitle: 'انضباط الجودة والتحقق',
      qualityBody:
        'نراجع كل مسار تنقل وتحقق من المدخلات وانتقال بين العربية (RTL) والإنجليزية (LTR) وتجاوب الشاشات بشكل منهجي قبل التسليم للحد من العوائق التشغيلية.',
      visionTitle: 'الرؤية طويلة المدى',
      visionBody:
        'انطلاقاً من قسم تطوير البرمجيات النشط، ترسي نيرافيم أسساً متينة للتوسع نحو القدرات الأمنية المتخصصة عبر أمن نيرافيم (قريباً) وأدوات ذكاء المطورين عبر NERI AI (قيد التطوير).',
      ctaTitle: 'هل أنت مستعد لمناقشة منصتك الرقمية القادمة؟',
      ctaButton: 'ابدأ مشروعاً',
    },
    software: {
      kicker: 'القسم النشط الرئيسي',
      status: 'القسم النشط',
      title: 'تطوير البرمجيات',
      lead: 'نصمم ونهندس مواقع إلكترونية وتطبيقات ويب ومنصات رقمية مخصصة ترتقي بطريقة عمل مؤسستك وتواصلها مع عملائها.',
      overviewParagraph:
        'كل قدرة هندسية أدناه مصممة لتحقيق وضوح ملموس لعملائك، من التجارب المتجاوبة السريعة إلى البنية القابلة للتطوير المستمر.',
      assetSlotTitle: 'مساحة مخصصة للمرجع البصري · services-reference-03',
      assetSlotDescription:
        'إطار محفوظ لعنصر العرض البصري الثالث لقسم الخدمات عند تزويده من مالك العلامة، دون استخدام صور عشوائية بديلة.',
      assetSlotMeta: 'بانتظار الأصل البصري · services-reference-03',
      capabilitiesTitle: 'القدرات الهندسية والقيمة للأعمال',
      capabilitiesLead: 'سبعة تخصصات متكاملة تركز على الأداء وسهولة الاستخدام والاستدامة.',
      clientValueLabel: 'القيمة للعميل',
      capabilities: [
        {
          index: '00',
          icon: 'compass',
          title: 'استكشاف المنتج الرقمي',
          description:
            'توضيح المتطلبات ورسم خريطة النطاق وهندسة المعلومات بشكل منظم قبل الالتزام بالتنفيذ البرمجي.',
          clientValue:
            'يوائم البناء التقني مباشرة مع نتائج الأعمال ويمنع إعادة العمل المكلفة.',
          accentHex: '#3B82F6',
        },
        {
          index: '01',
          icon: 'globe',
          title: 'تطوير المواقع الإلكترونية',
          description:
            'مواقع مؤسسية رائدة ومنصات منتجات مبنية بشيفرة دلالية نظيفة ومعمارية React حديثة وخطوط تحريرية دقيقة.',
          clientValue:
            'تساعد المواقع المتجاوبة الأعمال على الوصول إلى العملاء عبر كل جهاز وبناء مصداقية فورية.',
          accentHex: '#F97316',
        },
        {
          index: '02',
          icon: 'appWindow',
          title: 'تطبيقات الويب',
          description:
            'بوابات عملاء ولوحات تشغيل ومساحات عمل عبر المتصفح مصممة لاستقرار الحالة وسرعة الاستجابة.',
          clientValue:
            'تستبدل الجداول المتفرقة والمتابعات اليدوية بمسارات عمل رقمية منظمة وموثوقة.',
          accentHex: '#8B5CF6',
        },
        {
          index: '03',
          icon: 'code2',
          title: 'الحلول البرمجية المخصصة',
          description:
            'أنظمة مصممة خصيصاً لمنطق عمل مؤسستك عندما تبطئ الحلول الجاهزة حركة فريقك.',
          clientValue:
            'توائم البرمجيات مباشرة مع أسلوب عمل شركتك الفعلي لتنفيذ يومي أكثر سلاسة.',
          accentHex: '#10B981',
        },
        {
          index: '04',
          icon: 'penTool',
          title: 'تصميم واجهات وتجربة المستخدم (UI/UX)',
          description:
            'هندسة معلومات دقيقة وتكافؤ أصيل بين العربية (RTL) والإنجليزية (LTR) وتفاعلات يسهل فهمها.',
          clientValue:
            'الواجهات المصممة بعناية تجعل الخدمات الرقمية المتقدمة سهلة الاستخدام والثقة.',
          accentHex: '#EC4899',
        },
        {
          index: '05',
          icon: 'gauge',
          title: 'تحسين الأداء والسرعة',
          description:
            'تحميل محسن للوسائط، وحزم JavaScript رشيقة، واستقرار تخطيطي، وحركة سلسة.',
          clientValue:
            'يقلل فترات الانتظار غير الضرورية ويبقي تركيز الزائر على رسالتك وخدماتك.',
          accentHex: '#F59E0B',
        },
        {
          index: '06',
          icon: 'wrench',
          title: 'صيانة البرمجيات وتطويرها',
          description:
            'إعادة هيكلة منظمة، وتحديث الاعتماديات، وتحسين إتاحة الوصول، وتوسيع المزايا تدريجياً.',
          clientValue:
            'البرمجيات القابلة للصيانة تجعل التطويرات المستقبلية أسرع وأكثر أماناً وتنظيماً.',
          accentHex: '#06B6D4',
        },
      ],
      processTitle: 'منهجية التنفيذ في نيرافيم',
      processSteps: [
        {
          index: '01',
          title: 'التوافق حول النتائج',
          description:
            'تحديد احتياجات الجمهور ونقاط الاحتكاك التشغيلية وأهداف العمل الواضحة قبل بدء البناء.',
        },
        {
          index: '02',
          title: 'المعمارية والتصميم',
          description:
            'صياغة التسلسل البصري والتكافؤ بين RTL وLTR والتصميم المتجاوب عبر جميع أحجام الشاشات.',
        },
        {
          index: '03',
          title: 'البناء والتحقق',
          description:
            'تطوير مكونات TypeScript معيارية مع التحقق من المدخلات والمراجعة المنهجية عبر الأجهزة.',
        },
        {
          index: '04',
          title: 'التحسين والتطوير',
          description:
            'تحسين سرعة التحميل ومعالجة الحالات الدقيقة وتجهيز البنية للنمو المستقبلي.',
        },
      ],
      ctaTitle: 'لنخطط معاً لمنصتك الرقمية القادمة.',
      ctaDescription:
        'شاركنا أهدافك واستكشف كيف تحولها نيرافيم إلى منتج رقمي متقن وموثوق.',
      ctaButton: 'ابدأ مشروعاً',
    },
    security: {
      kicker: 'قسم متخصص مستقبلي',
      status: 'قريباً',
      title: 'أمن نيرافيم',
      lead: 'الأمان جزء جوهري من الهندسة المسؤولة. وتعمل نيرافيم حالياً على بناء قسم أمن نيرافيم كذراع متخصص للخدمات الأمنية المستقبلية.',
      vaultImageAlt: 'ممر بنية تحتية أمنية من التيتانيوم الداكن مضاء بخطوط نحاسية دقيقة',
      overviewTitle: 'انضباط أمني اليوم — وقسم متخصص للمستقبل',
      overviewParagraphs: [
        'الأنظمة الرقمية القوية تبدأ بتطوير منضبط: التحقق من كل مدخل للمستخدم، وعزل الحدود الحساسة، وكتابة شيفرة واضحة وموثوقة عبر قسم تطوير البرمجيات النشط لدينا.',
        'أما خدمات الأمن السيبراني المتخصصة فتتطلب جاهزية تشغيلية رسمية ومنهجيات معتمدة؛ لذلك تجهز نيرافيم هذا القسم بتأنٍ قبل إطلاقه رسمياً.',
      ],
      scopeTitle: 'نطاق المرحلة الحالية والشفافية',
      scopeBoundaries: [
        {
          index: '01',
          title: 'توافر الخدمات مستقبلاً',
          explanation:
            'قسم أمن نيرافيم غير متاح حالياً للتعاقدات التجارية، ولا نستقبل في هذه المرحلة طلبات اختبار الاختراق أو تدقيق الأمان.',
        },
        {
          index: '02',
          title: 'الجاهزية الموثقة أولاً',
          explanation:
            'لا ندعي أي شهادات خارجية أو فريق عمليات أمنية متكاملاً قبل الإطلاق الرسمي الموثق.',
        },
        {
          index: '03',
          title: 'بناء برمجيات واعٍ بالأمان',
          explanation:
            'رغم عدم إمكانية ضمان حماية مطلقة لأي نظام، يلتزم فريقنا البرمجي بعادات التحقق والحماية المسؤولة في كل مشروع.',
        },
      ],
      roadmapTitle: 'التحضير للإطلاق',
      roadmapDescription:
        'سيتم نشر تفاصيل خدمات قسم أمن نيرافيم ومنهجيته فور بلوغ الجاهزية التشغيلية الكاملة.',
      ctaTitle: 'هل تبني منصة ويب أو تطبيقاً جديداً اليوم؟',
      ctaDescription:
        'يطبق قسم تطوير البرمجيات النشط لدينا ممارسات البرمجة الآمنة والتحقق السليم عبر جميع المشاريع.',
      ctaButton: 'استكشف تطوير البرمجيات',
    },
    neri: {
      kicker: 'مبادرة منتج',
      status: 'قيد التطوير',
      title: 'ذكاء NERI',
      positioning: 'شريكك الذكي في التطوير.',
      lead: 'NERI مساعد تطوير برمجي مدعوم بالذكاء الاصطناعي وقيد التطوير الداخلي في نيرافيم، يُصمَّم لمساعدة المهندسين على استيعاب المشاريع المعقدة وتصحيح الأخطاء وتسريع سير العمل.',
      coreImageAlt: 'منشورات زجاجية داكنة متصلة بخيوط نحاسية تجسد معمارية NERI AI',
      clarityNotice:
        'حالة التطوير: منتج NERI AI قيد التطوير الداخلي حالياً وغير متاح بعد كمنتج تجاري عام أو اشتراك.',
      directionTitle: 'أربعة ركائز هندسية أساسية',
      directionLead:
        'مصمم حول الفهم البرمجي الحقيقي ومسارات تصحيح الأخطاء لا كمجرد محادثة عامة.',
      pillars: [
        {
          index: '01',
          title: 'المساعدة البرمجية',
          description:
            'توجيه تنفيذي واعٍ بالسياق وإعادة هيكلة منظمة تنسجم مع الأنماط القابلة للصيانة.',
        },
        {
          index: '02',
          title: 'فهم المشاريع البرمجية',
          description:
            'رسم حدود الوحدات والاعتماديات وتدفق البيانات لمساعدة الفرق على استيعاب المستودعات الجديدة بسرعة.',
        },
        {
          index: '03',
          title: 'شرح الشيفرة وتصحيح الأخطاء',
          description:
            'تحديد مسارات الفشل المحتملة وتفسير المنطق البرمجي المعقد بلغة هندسية واضحة ومباشرة.',
        },
        {
          index: '04',
          title: 'دعم سير عمل التطوير',
          description:
            'مساندة هيكلة الاختبارات والتوثيق المعماري ومراجعات ما قبل الاعتماد اليومية.',
        },
      ],
      architectureCaption: 'المسار المفاهيمي لـ NERI AI · قيد التطوير',
      workflowLabels: ['سياق المستودع', 'التحليل الهيكلي', 'تحديد جذر العطل', 'دعم التنفيذ'],
      ctaTitle: 'هل تتطلع للعمل مع فريقنا الهندسي اليوم؟',
      ctaDescription:
        'بينما يتواصل تطوير NERI AI، يستعد قسم تطوير البرمجيات لدينا لمناقشة مشروعك الرقمي المخصص.',
      ctaButton: 'ابدأ مشروعاً',
    },
    work: {
      kicker: 'أعمالنا المختارة',
      title: 'نماذج استعراضية رائدة',
      lead: 'اكتشف كيف تصمم نيرافيم وتهندس المنصات الرقمية، من بوابات الأعمال إلى التجارب ثنائية اللغة عالية التباين.',
      honestyNote:
        'ملاحظة العرض: النماذج أدناه مصنفة بوضوح كمشاريع استعراضية توضح قدرات نيرافيم في التصميم والعمارة الهندسية دون اختلاق عملاء أو أرقام.',
      filterAria: 'تصفية المشاريع الاستعراضية حسب الفئة',
      filters: {
        all: 'جميع النماذج',
        web: 'منصات الويب',
        operations: 'أنظمة التشغيل',
        commerce: 'الحضور الرقمي',
      },
      labels: {
        problem: 'التحدي المستكشف',
        outcomeFocus: 'تركيز القيمة للأعمال',
        architecture: 'البنية التقنية',
        inspect: 'استعراض البنية الهندسية',
      },
      projects: [
        {
          id: 'client-portal',
          category: 'web',
          title: 'بوابة موحدة لإدارة العملاء والمشاريع (B2B)',
          type: 'تطبيق ويب',
          statusLabel: 'مشروع استعراضي',
          summary:
            'مساحة عمل مؤسسية تجمع مراحل التنفيذ ومراجعة المخرجات واعتمادات أصحاب المصلحة في واجهة منظمة.',
          problemExplored:
            'يستكشف كيفية استبدال سلاسل البريد المتفرقة والجداول الثابتة ببوابة مركزية واضحة.',
          outcomeFocus:
            'يقلل الاحتكاك الإداري ويجعل تقدم المشروع واضحاً فوراً لصناع القرار.',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'توجيه معياري'],
          imageAlt:
            'شاشة عرض داكنة تعرض واجهة بوابة عملاء معيارية بدرجات الغرافيت والنحاس',
        },
        {
          id: 'operations-console',
          category: 'operations',
          title: 'لوحة تحكم معيارية للعمليات وسير العمل',
          type: 'واجهة برمجيات مؤسسية',
          statusLabel: 'مشروع استعراضي',
          summary:
            'لوحة تشغيل مصممة لمراجعة القوائم المنظمة وتصفية الحالات وفحص السجلات بانضباط بصري هادئ.',
          problemExplored:
            'يعالج التكدس البصري في الأنظمة الداخلية عبر دمج التباين الواضح مع التحكم السلس بلوحة المفاتيح.',
          outcomeFocus:
            'يمكّن الفرق من رصد الاختناقات التشغيلية بسرعة أكبر وإنجاز المراجعات بأقل إجهاد.',
          technologies: ['React', 'TypeScript', 'IBM Plex Mono', 'شبكة متجاوبة'],
          imageAlt:
            'شاشة عريضة في استوديو هندسي تعرض لوحة تحكم تشغيلية داكنة متعددة الوحدات',
        },
        {
          id: 'bilingual-commerce',
          category: 'commerce',
          title: 'تجربة علامة تجارية وكتالوج رقمي ثنائي اللغة',
          type: 'منصة ويب متجاوبة',
          statusLabel: 'مشروع استعراضي',
          summary:
            'عرض متزامن للمنتجات والاستفسارات باللغتين العربية (RTL) والإنجليزية (LTR) عبر سطح المكتب والجوال.',
          problemExplored:
            'يوضح كيف تقدم المؤسسات العالمية جودة خطية وهندسية متكافئة في اللغتين العربية والإنجليزية.',
          outcomeFocus:
            'يوسع الوصول إلى الأسواق ثنائية اللغة مع الحفاظ على هيبة العلامة وسرعة التصفح.',
          technologies: ['React', 'TypeScript', 'عمارة RTL/LTR', 'ترجمة متكاملة'],
          imageAlt:
            'حاسوب محمول وهاتف ذكي داكنان فوق حجر البازلت يعرضان تصاميم متزامنة باللغتين',
        },
      ],
      ctaTitle: 'هل ترغب في بناء منصة بهذا المستوى لمؤسستك؟',
      ctaDescription:
        'شارك متطلباتك مع نيرافيم ولنضع معاً تصوراً هندسياً مصمماً خصيصاً لأعمالك.',
      ctaButton: 'ابدأ مشروعاً',
    },
    contact: {
      kicker: 'استفسار مشروع',
      title: 'ابدأ مشروعك مع نيرافيم',
      lead: 'أخبرنا عن مؤسستك وأهدافك ونطاق المشروع عبر النموذج المنظم أدناه.',
      demoBannerTitle: 'إرسال الطلب وحفظه في بوابة العملاء',
      demoBannerBody:
        'املأ تفاصيل فكرتك أدناه أو استخدم أداة التخطيط السريع. سجّل الدخول بحساب Google لحفظ طلبك مباشرة في قاعدة البيانات السحابية ومتابعته في أي وقت.',
      guidanceTitle: 'كيف تساعدنا على تجهيز تصورك',
      guidanceItems: [
        {
          index: '01',
          title: 'هدف مشروعك الأساسي',
          detail: 'اشرح بأسلوبك البسيط ما الذي تريد تحقيقه لعملائك أو لفريقك دون الحاجة لمصطلحات تقنية.',
        },
        {
          index: '02',
          title: 'شكل المنصة المطلوبة',
          detail: 'موقع تعريفي لشركتك، أم متجر منتجات، أم بوابة عملاء، أم تحديث لموقع قائم.',
        },
        {
          index: '03',
          title: 'خطة واضحة منذ اليوم الأول',
          detail: 'نرد عليك بتصور عملي مرتب ومراحل تسليم واضحة تناسب أهداف أعمالك.',
        },
      ],
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'اسمك الكامل',
        emailLabel: 'البريد الإلكتروني للعمل',
        emailPlaceholder: 'name@company.com',
        companyLabel: 'الشركة أو المؤسسة',
        companyOptional: 'اختياري',
        companyPlaceholder: 'اسم المؤسسة',
        projectTypeLabel: 'نوع المشروع',
        projectTypePlaceholder: 'اختر الفئة',
        projectTypes: [
          { value: 'website', label: 'تطوير موقع مؤسسي رائد' },
          { value: 'webapp', label: 'تطبيق ويب أو بوابة عملاء' },
          { value: 'custom', label: 'حل برمجي مخصص' },
          { value: 'uiux', label: 'تصميم منتجات وتجربة ثنائية اللغة' },
          { value: 'optimization', label: 'تحسين الأداء وترقية البنية' },
          { value: 'general', label: 'استفسار شراكة عام' },
        ],
        budgetLabel: 'نطاق الاستثمار التقديري',
        budgetOptional: 'اختياري',
        budgetPlaceholder: 'اختر نطاقاً تقريبياً (اختياري)',
        budgetRanges: [
          { value: 'exploring', label: 'ما زلنا نحدد النطاق' },
          { value: 'under-5k', label: 'أقل من 5,000 دولار' },
          { value: '5k-15k', label: '5,000 – 15,000 دولار' },
          { value: '15k-35k', label: '15,000 – 35,000 دولار' },
          { value: '35k-plus', label: 'أكثر من 35,000 دولار' },
        ],
        descriptionLabel: 'نبذة عن المشروع',
        descriptionPlaceholder:
          'صف ما تتطلع لبنائه، ومن سيستخدمه، والنتائج الأساسية التي ترغب في تحقيقها...',
        submitLabel: 'إرسال وحفظ ملخص المشروع',
        requiredNote: 'الحقول الإلزامية موضحة بوضوح. سجّل الدخول بحساب Google لحفظ طلبك في البوابة السحابية.',
        errors: {
          nameRequired: 'يرجى إدخال الاسم.',
          nameShort: 'يجب أن يتكون الاسم من حرفين على الأقل.',
          emailRequired: 'يرجى إدخال البريد الإلكتروني.',
          emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح (مثال: name@company.com).',
          projectTypeRequired: 'يرجى اختيار نوع المشروع.',
          descriptionRequired: 'يرجى كتابة نبذة موجزة عن المشروع.',
          descriptionShort: 'يرجى كتابة 20 حرفاً على الأقل لتوضيح سياق المشروع.',
        },
        confirmation: {
          title: 'تم تجهيز ملخص مشروعك بنجاح',
          notice:
            'تم التحقق من بياناتك وتنسيق ملخص المشروع أدناه. يمكنك تسجيل الدخول بحساب Google بضغطة واحدة لحفظه دائماً في بوابتك السحابية.',
          summaryHeading: 'ملخص الاستفسار المنسق',
          copyButton: 'نسخ ملخص المشروع',
          copiedButton: 'تم النسخ إلى الحافظة',
          resetButton: 'إعداد ملخص جديد',
        },
      },
    },
    footer: {
      description:
        'نهندس منتجات رقمية مدروسة ومنصات ويب وأنظمة برمجية مصممة للوضوح والأداء والقيمة المستدامة.',
      companyHeading: 'الشركة',
      divisionsHeading: 'الأقسام والأعمال',
      inquiryHeading: 'ابدأ مشروعك',
      inquiryNote: 'خطط لمشروعك في دقيقة واحدة أو أرسل ملخصك عبر بوابة العملاء السحابية لتحصل على تصور واضح.',
      languageLabel: 'اللغة',
      copyright: '© 2026 نيرافيم (NERAVEM). جميع الحقوق محفوظة.',
      honestyFootNote: 'نهندس المستقبل. نبني بهدف.',
    },
  },
};
