import type { SiteContent } from './types';

export const EN_CONTENT: SiteContent = {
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
        kicker: '1-Minute Interactive Project Planner',
        title: 'Build your roadmap in 1 minute—tailored to any idea or business.',
        lead: 'Whether you are a solo founder, a local shop, a clinic, or a growing company—pick what fits you in plain language and get a clear build blueprint immediately.',
        stepLabel: 'Step',
        ofLabel: 'of',
        backLabel: 'Back',
        restartLabel: 'Start Over',
        nextStepLabel: 'Continue',
        stepTitles: [
          'What would you like to build?',
          'Who is this project for?',
          'Pick key features & languages',
          'Current stage & launch timeline',
        ],
        audienceLabel: 'Project Scale & Audience',
        featuresLabel: 'Select any capabilities you want (multi-select)',
        languageChoiceLabel: 'Preferred Site Languages',
        readinessLabel: 'Where are you starting from?',
        timelineLabel: 'When would you like to launch?',
        recommendationKicker: 'Your Tailored Project Blueprint',
        recommendedTrackLabel: 'Recommended Build Track',
        estimatedPaceLabel: 'Estimated Launch Pace',
        includedOutcomesLabel: 'Key Outcomes Included',
        selectedFeaturesLabel: 'Selected Capabilities',
        sendPlanCta: 'Continue with This Plan',
        copyPlanLabel: 'Copy Summary',
        copiedPlanLabel: 'Copied',
        goals: [
          {
            id: 'company-site',
            title: 'Brand, Company, or Personal Website',
            subtitle: 'Showcase your profile, services, or agency with crisp design & lead capture',
            projectType: 'website',
            recommendedTitle: 'Flagship Brand & Lead-Ready Website',
            paceBase: '2 – 4 Weeks',
            outcomes: [
              'Clear messaging tailored to your ideal customers',
              'Mobile-first speed & instant WhatsApp/form inquiries',
              'Modern design built for high credibility from day one',
            ],
          },
          {
            id: 'commerce-catalog',
            title: 'Online Store or Product Catalog',
            subtitle: 'Sell products, filter collections cleanly, and accept orders or inquiries on mobile',
            projectType: 'website',
            recommendedTitle: 'Interactive Digital Storefront & Catalog',
            paceBase: '3 – 6 Weeks',
            outcomes: [
              'Fast category browsing & quick product inspection',
              'Smooth mobile shopping & inquiry bag experience',
              'Bilingual product pages built for customer trust',
            ],
          },
          {
            id: 'portal-system',
            title: 'Custom Web App, Portal, or SaaS MVP',
            subtitle: 'Launch a software product, client portal, user accounts, or live cloud workspace',
            projectType: 'webapp',
            recommendedTitle: 'Custom Web Application & Cloud Workspace',
            paceBase: '4 – 8 Weeks',
            outcomes: [
              'User accounts, roles, and structured cloud database',
              'Clean interactive screens tailored to your workflow',
              'Modular TypeScript architecture built to scale',
            ],
          },
          {
            id: 'booking-ops',
            title: 'Booking, Clinic, Real Estate, or Team Ops',
            subtitle: 'Organize appointments, listings, service queues, or daily staff operations online',
            projectType: 'webapp',
            recommendedTitle: 'Booking & Operations Management System',
            paceBase: '3 – 6 Weeks',
            outcomes: [
              'Interactive scheduling, request tracking & approvals',
              'Replaces scattered spreadsheets and manual messages',
              'Clear operational dashboards on desktop & phones',
            ],
          },
          {
            id: 'ai-automation',
            title: 'AI Assistant or Smart Workflow Tool',
            subtitle: 'Automate repetitive tasks, summarize data, or add smart search & AI help to workflows',
            projectType: 'custom',
            recommendedTitle: 'Custom AI Integration & Smart Workflow Build',
            paceBase: '3 – 5 Weeks',
            outcomes: [
              'Practical AI capabilities integrated cleanly into your site',
              'Structured validation & reliable cloud API routing',
              'Saves manual team hours every week with clear UI controls',
            ],
          },
          {
            id: 'redesign-speed',
            title: 'Redesign, Speed Boost, or Mobile Fix',
            subtitle: 'Modernize a slow or outdated website, improve UI/UX, or add full Arabic/English parity',
            projectType: 'uiux',
            recommendedTitle: 'Modern UX Redesign & Performance Upgrade',
            paceBase: '2 – 4 Weeks',
            outcomes: [
              'Instant loading speed & smooth animations across devices',
              'Refined dark/light hierarchy & zero broken mobile layouts',
              'Preserves your brand core while elevating visual authority',
            ],
          },
        ],
        audienceOptions: [
          {
            id: 'personal',
            title: 'Personal / Solo Founder',
            subtitle: 'Freelancer, creator, portfolio, or early startup MVP',
          },
          {
            id: 'smb',
            title: 'Growing Local Business',
            subtitle: 'Store, clinic, studio, real estate office, or service brand',
          },
          {
            id: 'enterprise',
            title: 'Company / Organization',
            subtitle: 'Multi-team operations, corporate portals, or enterprise systems',
          },
        ],
        featureOptions: [
          {
            id: 'accounts',
            title: 'User Accounts & Sign-In',
            subtitle: 'Private customer workspaces & saved history',
          },
          {
            id: 'orders',
            title: 'Orders, Catalog & Payments',
            subtitle: 'Product browsing, cart & guided checkout',
          },
          {
            id: 'booking',
            title: 'Appointments & Booking',
            subtitle: 'Time slots, calendar sync & reservations',
          },
          {
            id: 'dashboard',
            title: 'Admin Dashboard & Reports',
            subtitle: 'Manage requests, approvals & live analytics',
          },
          {
            id: 'ai',
            title: 'AI & Smart Automation',
            subtitle: 'Smart search, recommendations & workflow help',
          },
          {
            id: 'custom-ui',
            title: 'Custom Animations & Brand UI',
            subtitle: 'Motion polish tailored to stand out visually',
          },
        ],
        readinessOptions: [
          {
            id: 'scratch',
            title: 'Starting from scratch',
            subtitle: 'Help us shape the structure, look, and copy from zero',
          },
          {
            id: 'brand-ready',
            title: 'We have our brand & idea',
            subtitle: 'We know what we offer and want it engineered cleanly',
          },
          {
            id: 'upgrade',
            title: 'Upgrading an existing platform',
            subtitle: 'Replacing a slow, outdated, or hard-to-use system',
          },
        ],
        languageOptions: [
          {
            id: 'bilingual',
            title: 'Arabic & English (Both)',
            subtitle: 'Synchronized RTL & LTR experience',
          },
          {
            id: 'arabic',
            title: 'Arabic Primarily',
            subtitle: 'Clean RTL typography for Arab audiences',
          },
          {
            id: 'english',
            title: 'English Primarily',
            subtitle: 'International clarity & reach',
          },
        ],
        timelineOptions: [
          {
            id: 'priority',
            title: 'As soon as possible',
            subtitle: 'Fast momentum toward a near-term launch',
            paceNote: 'Priority sprint scheduling',
          },
          {
            id: 'steady',
            title: 'Within 1 – 2 months',
            subtitle: 'Balanced pace with review at every milestone',
            paceNote: 'Balanced milestone rhythm',
          },
          {
            id: 'exploring',
            title: 'Exploring options & scope',
            subtitle: 'Clarifying structure and budget before kicking off',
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
      kicker: 'Interactive Showcase Templates',
      title: 'Explore real, interactive platform templates.',
      lead: 'Open any showcase below to test real UI workflows live in Desktop or Mobile mode—built purely as NERAVEM demonstration templates, never claimed as outside client work.',
      honestyNote:
        'Showcase Transparency: Every project here opens an interactive demonstration template crafted by NERAVEM so you can inspect our real engineering quality firsthand—without fabricated client claims.',
      filterAria: 'Filter showcase templates by category',
      filters: {
        all: 'All Templates',
        web: 'Web & SaaS',
        operations: 'Operations Systems',
        commerce: 'Stores & Catalogs',
      },
      labels: {
        problem: 'Workflow Solved',
        outcomeFocus: 'Interactive Highlights',
        architecture: 'Built With',
        inspect: 'Open Live Template',
      },
      projects: [
        {
          id: 'client-portal',
          category: 'web',
          title: 'B2B Client Portal & Approval Workspace',
          type: 'Interactive Web Template',
          statusLabel: 'Live Showcase Template',
          summary:
            'A working multi-tab workspace where teams and clients track milestones, approve deliverables live, and follow progress in real time.',
          problemExplored:
            'Demonstrates how service teams replace messy email chains and static sheets with a structured, real-time client portal.',
          outcomeFocus:
            'Open it to switch between tabs and test live deliverable approvals across Desktop and Mobile views.',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Live State'],
          imageAlt:
            'Dark frameless monitor displaying a refined modular B2B client portal interface',
        },
        {
          id: 'operations-console',
          category: 'operations',
          title: 'Operations & Dispatch Queue Console',
          type: 'Interactive Operations Template',
          statusLabel: 'Live Showcase Template',
          summary:
            'An operational console featuring instant search, status filtering, and one-click approval toggles designed for calm high-volume review.',
          problemExplored:
            'Solves visual overload in internal operations software by combining high contrast with snappy keyboard-friendly filtering.',
          outcomeFocus:
            'Open it to search dispatch codes, filter statuses, and toggle live clearance states.',
          technologies: ['React', 'TypeScript', 'IBM Plex Mono', 'Responsive Grid'],
          imageAlt:
            'Ultrawide studio display presenting a structured dark-mode operational dashboard',
        },
        {
          id: 'bilingual-commerce',
          category: 'commerce',
          title: 'Bilingual Storefront & Digital Catalog',
          type: 'Interactive E-Commerce Template',
          statusLabel: 'Live Showcase Template',
          summary:
            'A modern Arabic (RTL) and English (LTR) storefront template with category filtering, instant locale switching, and a working inquiry bag.',
          problemExplored:
            'Demonstrates equal typographic polish and fast mobile shopping flow in both Arabic and English.',
          outcomeFocus:
            'Open it to add products to the bag, filter categories, and switch RTL/LTR live.',
          technologies: ['React', 'TypeScript', 'RTL/LTR Parity', 'Cart State'],
          imageAlt:
            'Laptop and smartphone showing synchronized Arabic and English storefront layouts',
        },
        {
          id: 'booking-saas',
          category: 'web',
          title: 'Smart Booking & Analytics SaaS Hub',
          type: 'Interactive SaaS Template',
          statusLabel: 'Live Showcase Template',
          summary:
            'An appointment scheduling and growth dashboard template combining live SVG trend charts with interactive consultation time-slot booking.',
          problemExplored:
            'Tailored for clinics, studios, and SaaS teams wanting instant slot booking alongside clean executive reporting.',
          outcomeFocus:
            'Open it to switch 7D/30D/90D analytics ranges and reserve interactive appointment slots.',
          technologies: ['React', 'TypeScript', 'SVG Charts', 'Booking Flow'],
          imageAlt:
            'Modern glass display presenting a dark-mode booking calendar and performance chart',
        },
      ],
      ctaTitle: 'Want a custom platform tailored like these templates?',
      ctaDescription:
        'Share your requirements with NERAVEM and let’s build an authentic system customized around your own brand.',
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
};
