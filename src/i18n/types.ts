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
  nextStepLabel: string;
  stepTitles: string[];
  audienceLabel: string;
  featuresLabel: string;
  languageChoiceLabel: string;
  readinessLabel: string;
  timelineLabel: string;
  recommendationKicker: string;
  recommendedTrackLabel: string;
  estimatedPaceLabel: string;
  includedOutcomesLabel: string;
  selectedFeaturesLabel: string;
  sendPlanCta: string;
  copyPlanLabel: string;
  copiedPlanLabel: string;
  goals: {
    id: string;
    title: string;
    subtitle: string;
    projectType: string;
    recommendedTitle: string;
    paceBase: string;
    outcomes: string[];
  }[];
  audienceOptions: {
    id: string;
    title: string;
    subtitle: string;
  }[];
  featureOptions: {
    id: string;
    title: string;
    subtitle: string;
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

