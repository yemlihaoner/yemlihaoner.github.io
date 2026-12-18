export type ExperienceCategory = 'work' | 'research' | 'education' | 'leadership';

export interface ExternalLink {
  label: string;
  url: string;
  kind?: 'company' | 'app' | 'code' | 'paper' | 'package' | 'docs' | 'live';
}

export type ExperienceVisualKind =
  | 'leo'
  | 'pki'
  | 'sdk'
  | 'apps'
  | 'siemens'
  | 'warehouse'
  | 'ulp'
  | 'tum'
  | 'itu'
  | 'stem';

export interface TimelineEntry {
  id: string;
  organization: string;
  shortOrg: string;
  orgUrl?: string;
  role: string;
  category: ExperienceCategory;
  lane: 'industry' | 'education' | 'leadership';
  location: string;
  city: 'Munich' | 'Istanbul';
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  periodLabel: string;
  summary: string;
  highlights: string[];
  tech: string[];
  links: ExternalLink[];
  visual: ExperienceVisualKind;
  metricBadge?: string;
}

export type ProjectDomain =
  | 'Research'
  | 'Security & DevOps'
  | 'Mobile & Apps'
  | 'SDK & Open Source'
  | 'Web & Bio';

export interface SubApp {
  name: string;
  stack: string;
  note: string;
  url?: string;
  status?: 'active' | 'inactive' | 'archived';
}

export interface ProjectItem {
  id: string;
  title: string;
  organization: string;
  organizationUrl?: string;
  period: string;
  domain: ProjectDomain;
  tagline: string;
  description: string;
  highlights: string[];
  impact?: string;
  tech: string[];
  links: ExternalLink[];
  visual: 'leo' | 'pki' | 'biocentral' | 'sdk' | 'apps' | 'ulp' | 'warehouse';
  featured?: boolean;
  subApps?: SubApp[];
}

export interface ImpactMetric {
  id: string;
  value: string;
  numeric: number; // 0-100 visual scale
  label: string;
  context: string;
  tone: 'accent' | 'teal' | 'sage';
  entryId: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  shortTitle: string;
  score: number; // 0-100 for radar visualization
  skills: string[];
}

export interface SkillLink {
  name: string;
  group: string;
  orgs: string[];
  projects: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
  segments: number; // out of 5
}

export interface PhotoFrame {
  id: string;
  frameCode: string;
  file: string;
  title: string;
  place: string;
  note: string;
  aspect: 'wide' | 'standard' | 'tall';
}

export const PROFILE = {
  fullName: 'Ahmet Yemliha Öner',
  displayName: 'Yemliha Öner',
  monogram: 'Yeml.',
  headline: 'Software Engineer · IoT Security & Distributed Systems',
  subheadline:
    'M.Sc. Informatics graduate from TUM, building secure IoT infrastructure, cross-platform SDKs, cloud backends, and resilient networked systems.',
  location: 'Munich, Germany',
  origin: 'Istanbul, Turkey',
  status: 'Open to full-time roles',
  email: 'a.yemlihaoner@gmail.com',
  website: 'https://yemlihaoner.github.io',
  cvPath: 'cv/YemlihaOenerCV_EN.pdf',
  socials: {
    github: 'https://github.com/yemlihaoner',
    linkedin: 'https://www.linkedin.com/in/a-yemliha-oner',
    instagram: 'https://www.instagram.com/a.yemliha',
    nuget: 'https://nuget.org/profiles/HMSCore',
    pubdev: 'https://pub.dev/publishers/developer.huawei.com',
  },
  heroStats: [
    { value: '6+', label: 'Years Engineering' },
    { value: '20+', label: 'Published SDKs' },
    { value: '−40%', label: 'PKI Runtime' },
    { value: 'M.Sc.', label: 'TUM Informatics · ’26' },
  ],
  focusAreas: [
    {
      title: 'IoT Security & PKI',
      detail: 'Automated certificate checks, OpenSSL workflows, and secure device-to-cloud pipelines.',
    },
    {
      title: 'Cross-Platform Apps & SDKs',
      detail: 'Flutter, Dart, .NET/MAUI, and Xamarin packages published to pub.dev and NuGet.',
    },
    {
      title: 'Cloud, Docker & CI/CD',
      detail: 'Reproducible containerized environments, automated testing, and serverless Azure/Firebase backends.',
    },
    {
      title: 'Distributed Systems & Networking',
      detail: 'LEO satellite constellation routing in OMNeT++/FLoRaSat and cryptographic audit protocols.',
    },
  ],
  techInterests: ['App Development', 'Cloud Computing', 'Security Architecture'],
  personalInterests: [
    'Cycling (16+ countries)',
    'Traveling',
    'Trekking',
    'Camping',
    'History',
    'Architecture',
    'Analog Photography',
  ],
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'pki-speed',
    value: '−40%',
    numeric: 80,
    label: 'PKI Script Runtime',
    context: 'Python automation at BSH',
    tone: 'accent',
    entryId: 'bsh',
  },
  {
    id: 'audit-time',
    value: '−30%',
    numeric: 68,
    label: 'Audit Time Reduced',
    context: 'Tests & cross-check templates',
    tone: 'teal',
    entryId: 'bsh',
  },
  {
    id: 'sdk-packages',
    value: '20+',
    numeric: 88,
    label: 'Cross-Platform SDKs',
    context: 'NuGet & pub.dev at Huawei',
    tone: 'accent',
    entryId: 'huawei',
  },
  {
    id: 'dev-engagement',
    value: '+25%',
    numeric: 72,
    label: 'Developer Engagement',
    context: 'Flutter & .NET HMS releases',
    tone: 'teal',
    entryId: 'huawei',
  },
  {
    id: 'user-retention',
    value: '+25%',
    numeric: 72,
    label: 'App User Retention',
    context: 'Iterative releases at GMC',
    tone: 'sage',
    entryId: 'gmc',
  },
  {
    id: 'cloud-cost',
    value: '−20%',
    numeric: 62,
    label: 'Cloud Cost Savings',
    context: 'Serverless Azure & Firebase',
    tone: 'sage',
    entryId: 'gmc',
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'tum-thesis',
    organization: 'Technical University of Munich (TUM)',
    shortOrg: 'M.Sc. Thesis',
    orgUrl: 'https://www.tum.de/en/',
    role: "Master's Thesis — LEO Satellite Routing",
    category: 'research',
    lane: 'industry',
    location: 'Munich, Germany',
    city: 'Munich',
    start: '2025-06',
    end: '2026-03',
    periodLabel: 'Jun 2025 – Mar 2026',
    summary:
      'Researched and optimized Geographic Checkpoint Routing (GCR) for Low Earth Orbit (LEO) satellite constellations in OMNeT++ and FLoRaSat.',
    highlights: [
      'Modeled and evaluated end-to-end latency and route re-computation overhead using C++ and Python.',
      'Built on Geographic Checkpoint Routing concepts for dynamic Walker Delta LEO topologies.',
    ],
    tech: ['C++', 'Python', 'OMNeT++', 'FLoRaSat', 'Linux'],
    links: [
      {
        label: 'Reference Paper (ACM LEO-NET ’24)',
        url: 'https://doi.org/10.1145/3697253.3697268',
        kind: 'paper',
      },
      { label: 'TUM', url: 'https://www.tum.de/en/', kind: 'company' },
    ],
    visual: 'leo',
    metricBadge: 'M.Sc. Thesis',
  },
  {
    id: 'bsh',
    organization: 'BSH Hausgeräte GmbH',
    shortOrg: 'BSH Hausgeräte',
    orgUrl: 'https://www.bsh-group.com/',
    role: 'IoT Security Werkstudent',
    category: 'work',
    lane: 'industry',
    location: 'Munich, Germany',
    city: 'Munich',
    start: '2023-11',
    end: '2025-11',
    periodLabel: 'Nov 2023 – Nov 2025',
    summary:
      'Automated PKI and certificate lifecycle workflows supporting smart home IoT security, containerized builds, and audit reliability.',
    highlights: [
      'Enhanced Python scripts for PKI processes, reducing execution time by 40% and saving thousands of euros annually through automated certificate checks.',
      'Implemented Docker environments and CI/CD pipelines for consistent, automated build, test, and deployment workflows.',
      'Developed unit and integration tests and optimized cross-checking templates, reducing audit time by 30% and increasing system stability.',
      'Prepared demos and documentation to onboard teams and strengthen interdepartmental collaboration.',
    ],
    tech: ['Python', 'OpenSSL', 'PKI', 'Docker', 'CI/CD', 'Linux', 'Git'],
    links: [{ label: 'BSH Group', url: 'https://www.bsh-group.com/', kind: 'company' }],
    visual: 'pki',
    metricBadge: '−40% runtime · −30% audit',
  },
  {
    id: 'huawei',
    organization: 'Huawei Technologies',
    shortOrg: 'Huawei',
    orgUrl: 'https://developer.huawei.com/consumer/en/hms',
    role: 'Software Engineer',
    category: 'work',
    lane: 'industry',
    location: 'Istanbul, Turkey',
    city: 'Istanbul',
    start: '2022-04',
    end: '2023-04',
    periodLabel: 'Apr 2022 – Apr 2023',
    summary:
      'Engineered, expanded, and maintained cross-platform HMSCore SDK packages for the global Flutter and .NET developer ecosystems.',
    highlights: [
      'Documented, expanded, and maintained 20+ cross-platform packages for NuGet and pub.dev, enabling seamless integration of HMSCore services.',
      'Published Flutter and .NET packages on nuget.org and pub.dev, improving developer engagement by 25%.',
      'Developed Java-based wrappers for HMS APIs and actively contributed to open-source repositories to boost package stability and reliability.',
    ],
    tech: ['Flutter', 'Dart', 'C#', '.NET', 'Xamarin', 'MAUI', 'Java', 'CI/CD', 'Git'],
    links: [
      { label: 'HMSCore', url: 'https://developer.huawei.com/consumer/en/hms', kind: 'docs' },
      { label: 'NuGet Profile', url: 'https://nuget.org/profiles/HMSCore', kind: 'package' },
      {
        label: 'pub.dev Publisher',
        url: 'https://pub.dev/publishers/developer.huawei.com',
        kind: 'package',
      },
    ],
    visual: 'sdk',
    metricBadge: '20+ packages · +25% engagement',
  },
  {
    id: 'gmc',
    organization: 'GMC Teknoloji',
    shortOrg: 'GMC Teknoloji',
    role: 'Software Developer',
    category: 'work',
    lane: 'industry',
    location: 'Istanbul, Turkey',
    city: 'Istanbul',
    start: '2019-12',
    end: '2022-03',
    periodLabel: 'Dec 2019 – Mar 2022',
    summary:
      'Designed cross-platform consumer mobile apps and engineered scalable serverless backends on Firebase and Azure.',
    highlights: [
      'Designed mobile apps (Flutter, Xamarin) and engineered serverless backends (Firebase, Azure), serving 200+ daily active users and reducing costs by 20%.',
      'Collaborated with UI/UX designers and product managers to translate complex requirements into intuitive interfaces.',
      'Led iterative updates driven by real-time user feedback, boosting user retention by 25%.',
      'Shipped production apps including Unipubs, Futgolf Türkiye, ParkYerim, and AppyHour.',
    ],
    tech: ['Flutter', 'Dart', 'Xamarin', 'C#', 'TypeScript', 'Firebase', 'Azure', 'NoSQL'],
    links: [{ label: 'UniPubs', url: 'https://www.unipubs.com/en', kind: 'app' }],
    visual: 'apps',
    metricBadge: '+25% retention · −20% cost',
  },
  {
    id: 'itu-thesis',
    organization: 'Istanbul Technical University (ITU)',
    shortOrg: 'B.Sc. Thesis',
    orgUrl: 'https://www.itu.edu.tr/en',
    role: "Bachelor's Thesis — Undeniable Logging Protocol",
    category: 'research',
    lane: 'industry',
    location: 'Istanbul, Turkey',
    city: 'Istanbul',
    start: '2020-09',
    end: '2021-06',
    periodLabel: 'Sep 2020 – Jun 2021',
    summary:
      'Implemented an Undeniable Logging Protocol (ULP) in Java for the B.Sc. graduation project, ensuring integrity and authenticity of distributed log records.',
    highlights: [
      'Designed tamper-evident cryptographic logging to prevent post-hoc alteration or repudiation across distributed logs.',
      'Published open-source Java reference implementation on GitHub.',
    ],
    tech: ['Java', 'Git'],
    links: [
      {
        label: 'Source Code (GitHub)',
        url: 'https://github.com/yemlihaoner/ITUGradProject-ULP',
        kind: 'code',
      },
      { label: 'ITU', url: 'https://www.itu.edu.tr/en', kind: 'company' },
    ],
    visual: 'ulp',
    metricBadge: 'B.Sc. Thesis',
  },
  {
    id: 'siemens',
    organization: 'Siemens',
    shortOrg: 'Siemens',
    orgUrl: 'https://www.siemens.com/',
    role: 'Software Development Intern',
    category: 'work',
    lane: 'industry',
    location: 'Istanbul, Turkey',
    city: 'Istanbul',
    start: '2019-08',
    end: '2019-09',
    periodLabel: 'Aug 2019 – Sep 2019',
    summary:
      'Improved an internal .NET desktop application with WinForms to streamline task management workflows on Team Foundation Server (TFS).',
    highlights: [
      'Enhanced a .NET WinForms application automating TFS task management and improving daily team workflow efficiency.',
      'Collaborated inside an enterprise Agile/Scrum engineering environment.',
    ],
    tech: ['C#', '.NET', 'Agile', 'Scrum'],
    links: [{ label: 'Siemens', url: 'https://www.siemens.com/', kind: 'company' }],
    visual: 'siemens',
    metricBadge: 'Internship',
  },
  {
    id: 'poilabs',
    organization: 'Poi Labs',
    shortOrg: 'Poi Labs',
    orgUrl: 'https://www.poilabs.com/en/',
    role: 'Software Development Intern',
    category: 'work',
    lane: 'industry',
    location: 'Istanbul, Turkey',
    city: 'Istanbul',
    start: '2019-04',
    end: '2019-08',
    periodLabel: 'Apr 2019 – Aug 2019',
    summary:
      'Built an Android application in Kotlin and conducted R&D on slotting algorithms and recommendation systems for warehouse operations.',
    highlights: [
      'Built an Android application in Kotlin, implementing key UI/UX enhancements.',
      'Conducted R&D on slotting optimization algorithms and recommendation systems using Python, reducing retrieval times.',
    ],
    tech: ['Kotlin', 'Python', 'Git'],
    links: [{ label: 'Poi Labs', url: 'https://www.poilabs.com/en/', kind: 'company' }],
    visual: 'warehouse',
    metricBadge: 'Internship',
  },
  {
    id: 'tum-msc',
    organization: 'Technical University of Munich (TUM)',
    shortOrg: 'TUM · M.Sc.',
    orgUrl: 'https://www.tum.de/en/',
    role: 'M.Sc. in Informatics',
    category: 'education',
    lane: 'education',
    location: 'Munich, Germany',
    city: 'Munich',
    start: '2023-10',
    end: '2026-03',
    periodLabel: 'Oct 2023 – Mar 2026',
    summary:
      'Graduate studies focused on IT security, distributed systems, cloud computing, and computer networks.',
    highlights: [
      'Graduated March 2026 with a Master’s thesis on Geographic Checkpoint Routing for LEO satellite constellations.',
      'Completed Interdisciplinary Project (IDP) on Bayesian optimization web tooling for Biocentral.',
      'Combined graduate research with two years of industry IoT security work at BSH Hausgeräte.',
    ],
    tech: ['C++', 'Python', 'Flutter', 'Cloud Computing', 'Linux'],
    links: [{ label: 'TUM', url: 'https://www.tum.de/en/', kind: 'company' }],
    visual: 'tum',
    metricBadge: 'Graduated Mar 2026',
  },
  {
    id: 'itu-bsc',
    organization: 'Istanbul Technical University (ITU)',
    shortOrg: 'ITU · B.Sc.',
    orgUrl: 'https://www.itu.edu.tr/en',
    role: 'B.Sc. in Computer Engineering',
    category: 'education',
    lane: 'education',
    location: 'Istanbul, Turkey',
    city: 'Istanbul',
    start: '2016-09',
    end: '2021-08',
    periodLabel: 'Sep 2016 – Aug 2021',
    summary:
      'Undergraduate degree in Computer Engineering alongside early industry internships and a Bachelor’s thesis on distributed cryptographic logging.',
    highlights: [
      'Graduated August 2021; implemented an Undeniable Logging Protocol (ULP) in Java for the graduation project.',
      'Minor in Securities and Capital Markets (Anadolu University).',
      'Active member of ITU Bicycle Club, cycling and traveling across 16+ countries.',
    ],
    tech: ['Java', 'C++', 'Python', 'Git'],
    links: [
      { label: 'ITU', url: 'https://www.itu.edu.tr/en', kind: 'company' },
      {
        label: 'Thesis Code (ULP)',
        url: 'https://github.com/yemlihaoner/ITUGradProject-ULP',
        kind: 'code',
      },
    ],
    visual: 'itu',
    metricBadge: 'Graduated Aug 2021',
  },
  {
    id: 'bilim-kahramanlari',
    organization: 'Bilim Kahramanları Derneği',
    shortOrg: 'Science Heroes',
    orgUrl: 'https://bilimkahramanlari.org/',
    role: 'Instructor & Referee (Volunteer)',
    category: 'leadership',
    lane: 'leadership',
    location: 'Istanbul, Turkey',
    city: 'Istanbul',
    start: '2016-01',
    end: '2023-07',
    periodLabel: 'Jan 2016 – Jul 2023',
    summary:
      '7.5 years fostering STEM education and robotics literacy for young students across Turkey.',
    highlights: [
      'Instructed students in the Merak Makinesi program.',
      'Refereed robotics tournaments in FIRST LEGO League (FLL) and World Robot Olympiad (WRO).',
    ],
    tech: ['STEM Education', 'Leadership', 'Mentoring'],
    links: [
      {
        label: 'Bilim Kahramanları',
        url: 'https://bilimkahramanlari.org/',
        kind: 'company',
      },
    ],
    visual: 'stem',
    metricBadge: '7.5 yrs · STEM',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gcr-leo',
    title: 'Geographic Checkpoint Routing for LEO Constellations',
    organization: 'TUM · Master’s Thesis',
    organizationUrl: 'https://www.tum.de/en/',
    period: 'Jun 2025 – Mar 2026',
    domain: 'Research',
    tagline: 'Optimizing satellite-network packet routing through dynamic geographic checkpoints.',
    description:
      'Researched, implemented, and evaluated optimizations to Geographic Checkpoint Routing (GCR) for Low Earth Orbit (LEO) satellite constellations using the OMNeT++ discrete-event simulator and FLoRaSat framework.',
    highlights: [
      'Evaluated end-to-end latency and route re-computation overhead as satellites orbit continuously.',
      'Developed C++ simulation extensions and Python analysis pipelines for reproducible experiments.',
      'Grounded in segment-routing-based geographic checkpoint concepts for LEO topologies.',
    ],
    impact: 'M.Sc. Graduation Thesis · Mar 2026',
    tech: ['C++', 'Python', 'OMNeT++', 'FLoRaSat', 'Linux'],
    links: [
      {
        label: 'Reference Paper (DOI)',
        url: 'https://doi.org/10.1145/3697253.3697268',
        kind: 'paper',
      },
    ],
    visual: 'leo',
    featured: true,
  },
  {
    id: 'pki-cert-tool',
    title: 'Certificate Verification Tool',
    organization: 'BSH Hausgeräte GmbH',
    organizationUrl: 'https://www.bsh-group.com/',
    period: 'May 2024 – May 2025',
    domain: 'Security & DevOps',
    tagline: 'Automated PKI certificate verification & audit pipeline for smart-home IoT.',
    description:
      'Engineered an automated Python verification suite for PKI certificate lifecycle checks, wrapped in reproducible Docker containers with automated testing and CI/CD pipelines.',
    highlights: [
      'Cut PKI script execution time by 40% while eliminating error-prone manual verification steps.',
      'Streamlined cross-checking templates and unit/integration tests, lowering audit time by 30%.',
      'Packaged inside Docker with CI/CD for deterministic execution across engineering teams.',
    ],
    impact: '−40% runtime · −30% audit time',
    tech: ['Python', 'OpenSSL', 'PKI', 'Docker', 'CI/CD', 'Linux'],
    links: [{ label: 'BSH Group', url: 'https://www.bsh-group.com/', kind: 'company' }],
    visual: 'pki',
    featured: true,
  },
  {
    id: 'biocentral',
    title: 'Biocentral — Bayesian Optimization',
    organization: 'TUM · Interdisciplinary Project (IDP)',
    organizationUrl: 'https://github.com/biocentral/biocentral',
    period: 'Sep 2024 – Mar 2025',
    domain: 'Web & Bio',
    tagline: 'Flutter web application for interactive Bayesian optimization of biological data.',
    description:
      'Built a cross-platform Flutter web interface using the BLoC state-management architecture inside the open-source Biocentral ecosystem to make Bayesian optimization accessible to life-science researchers.',
    highlights: [
      'Structured reactive, testable UI state flows with Flutter BLoC architecture.',
      'Integrated directly into the live Biocentral web platform and open-source repository.',
    ],
    impact: 'Live Open-Source Research App',
    tech: ['Flutter', 'Dart', 'BLoC', 'Git'],
    links: [
      { label: 'Live App', url: 'https://app.biocentral.cloud', kind: 'live' },
      { label: 'GitHub', url: 'https://github.com/biocentral/biocentral', kind: 'code' },
    ],
    visual: 'biocentral',
  },
  {
    id: 'hms-sdk',
    title: 'HMS Cross-Platform SDK Suite',
    organization: 'Huawei Technologies',
    organizationUrl: 'https://developer.huawei.com/consumer/en/hms',
    period: '2022 – 2023',
    domain: 'SDK & Open Source',
    tagline: '20+ published Flutter and .NET packages bridging HMSCore services globally.',
    description:
      'Maintained, expanded, and documented over 20 open-source cross-platform plugins wrapping native Huawei Mobile Services (HMS) APIs for Flutter, Xamarin, and .NET developers.',
    highlights: [
      'Authored Java-based wrappers bridging native Android HMS APIs to cross-platform runtimes.',
      'Published releases to NuGet and pub.dev accompanied by developer guides and samples.',
      'Contributed to upstream stability and increased developer engagement by 25%.',
    ],
    impact: '20+ packages · +25% engagement',
    tech: ['Flutter', 'Dart', 'C#', '.NET', 'Xamarin', 'MAUI', 'Java'],
    links: [
      { label: 'pub.dev', url: 'https://pub.dev/publishers/developer.huawei.com', kind: 'package' },
      { label: 'NuGet', url: 'https://nuget.org/profiles/HMSCore', kind: 'package' },
      { label: 'HMS Docs', url: 'https://developer.huawei.com/consumer/en/hms', kind: 'docs' },
    ],
    visual: 'sdk',
  },
  {
    id: 'gmc-apps',
    title: 'Consumer Mobile Apps Suite',
    organization: 'GMC Teknoloji',
    period: '2019 – 2022',
    domain: 'Mobile & Apps',
    tagline: 'Four production iOS & Android apps backed by serverless Firebase & Azure APIs.',
    description:
      'End-to-end delivery of four consumer-facing cross-platform applications with serverless cloud backends, serving 200+ daily active users while trimming infrastructure costs by 20%.',
    highlights: [
      'Led Futgolf Türkiye (2021) Flutter delivery, coordinating directly with clients and junior developers.',
      'Engineered serverless backends with TypeScript/Firebase Cloud Functions and C#/Azure Functions.',
      'Shipped feedback-driven iterations that lifted user retention by 25%.',
    ],
    impact: '+25% retention · −20% cloud cost',
    tech: ['Flutter', 'Xamarin', 'TypeScript', 'C#', 'Firebase', 'Azure', 'NoSQL'],
    links: [{ label: 'UniPubs', url: 'https://www.unipubs.com/en', kind: 'app' }],
    visual: 'apps',
    subApps: [
      {
        name: 'UniPubs',
        stack: 'Mobile · NoSQL',
        note: 'University study-material and lecture-notes platform (still active).',
        url: 'https://www.unipubs.com/en',
        status: 'active',
      },
      {
        name: 'Futgolf Türkiye',
        stack: 'Flutter · Firebase',
        note: 'Footgolf community and tournament mobile app (2021).',
        status: 'archived',
      },
      {
        name: 'ParkYerim',
        stack: 'Flutter · Serverless',
        note: 'Smart parking discovery and booking mobile application.',
        status: 'inactive',
      },
      {
        name: 'AppyHour',
        stack: 'Xamarin · C# · MVVM',
        note: 'Cross-platform venue deals and social mobile app.',
        status: 'archived',
      },
    ],
  },
  {
    id: 'ulp-thesis',
    title: 'Undeniable Logging Protocol (ULP)',
    organization: 'ITU · Bachelor’s Thesis',
    organizationUrl: 'https://github.com/yemlihaoner/ITUGradProject-ULP',
    period: 'Sep 2020 – Jun 2021',
    domain: 'Security & DevOps',
    tagline: 'Cryptographic protocol in Java guaranteeing integrity & authenticity of distributed logs.',
    description:
      'Designed and implemented an Undeniable Logging Protocol (ULP) in Java for the B.Sc. graduation project, preventing tampering or repudiation in distributed audit log streams.',
    highlights: [
      'Ensures tamper-evident integrity and verifiable authenticity across distributed log records.',
      'Open-sourced reference implementation on GitHub.',
    ],
    impact: 'B.Sc. Graduation Thesis · 2021',
    tech: ['Java', 'Git'],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/yemlihaoner/ITUGradProject-ULP',
        kind: 'code',
      },
    ],
    visual: 'ulp',
  },
  {
    id: 'poi-warehouse',
    title: 'Warehouse Slotting R&D & Android App',
    organization: 'Poi Labs',
    organizationUrl: 'https://www.poilabs.com/en/',
    period: 'Apr 2019 – Aug 2019',
    domain: 'Mobile & Apps',
    tagline: 'Kotlin Android app paired with Python slotting & recommendation algorithms.',
    description:
      'Built an Android application in Kotlin with UI/UX improvements alongside Python-based R&D on slotting optimization algorithms to reduce warehouse retrieval times.',
    highlights: [
      'Prototyped slotting and recommendation logic in Python for faster warehouse item retrieval.',
      'Implemented Kotlin Android features and interface refinements.',
    ],
    impact: 'Reduced retrieval times',
    tech: ['Kotlin', 'Python', 'Git'],
    links: [{ label: 'Poi Labs', url: 'https://www.poilabs.com/en/', kind: 'company' }],
    visual: 'warehouse',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'security',
    title: 'IoT Security & PKI',
    shortTitle: 'Security & PKI',
    score: 90,
    skills: ['PKI', 'OpenSSL', 'Linux'],
  },
  {
    id: 'mobile',
    title: 'Cross-Platform Mobile',
    shortTitle: 'Mobile & UI',
    score: 92,
    skills: ['Flutter', 'Dart', 'Xamarin', 'MAUI', 'Kotlin', 'BLoC'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    shortTitle: 'Cloud & DevOps',
    score: 86,
    skills: ['Docker', 'CI/CD', 'Azure', 'Firebase', 'AWS', 'Cloud Computing', 'Virtual Machine'],
  },
  {
    id: 'languages',
    title: 'Core Languages',
    shortTitle: 'Languages',
    score: 89,
    skills: ['Python', 'C++', 'C#', 'Java', 'TypeScript'],
  },
  {
    id: 'systems',
    title: 'Systems & Simulation',
    shortTitle: 'Systems & Net',
    score: 82,
    skills: ['OMNeT++', 'FLoRaSat', 'NoSQL', '.NET'],
  },
  {
    id: 'delivery',
    title: 'Delivery & Craft',
    shortTitle: 'Engineering',
    score: 88,
    skills: ['Git', 'Jira', 'Agile', 'Scrum', 'Kanban', 'Prompt Engineering'],
  },
];

export const SKILL_LINKS: SkillLink[] = [
  {
    name: 'Python',
    group: 'languages',
    orgs: ['BSH Hausgeräte', 'TUM · Thesis', 'Poi Labs'],
    projects: ['Certificate Verification Tool', 'GCR for LEO Constellations', 'Warehouse Slotting R&D'],
  },
  {
    name: 'Flutter',
    group: 'mobile',
    orgs: ['Huawei', 'GMC Teknoloji', 'TUM · M.Sc.'],
    projects: ['HMS Cross-Platform SDK Suite', 'Biocentral — Bayesian Optimization', 'Consumer Mobile Apps Suite'],
  },
  {
    name: 'Docker',
    group: 'cloud',
    orgs: ['BSH Hausgeräte'],
    projects: ['Certificate Verification Tool'],
  },
  {
    name: 'OpenSSL',
    group: 'security',
    orgs: ['BSH Hausgeräte'],
    projects: ['Certificate Verification Tool'],
  },
  {
    name: 'CI/CD',
    group: 'cloud',
    orgs: ['BSH Hausgeräte', 'Huawei'],
    projects: ['Certificate Verification Tool', 'HMS Cross-Platform SDK Suite'],
  },
  {
    name: 'C++',
    group: 'languages',
    orgs: ['TUM · Thesis', 'ITU · B.Sc.'],
    projects: ['GCR for LEO Constellations'],
  },
  {
    name: 'C#',
    group: 'languages',
    orgs: ['Huawei', 'GMC Teknoloji', 'Siemens'],
    projects: ['HMS Cross-Platform SDK Suite', 'Consumer Mobile Apps Suite'],
  },
  {
    name: 'Java',
    group: 'languages',
    orgs: ['Huawei', 'ITU · B.Sc. Thesis', 'ITU · B.Sc.'],
    projects: ['HMS Cross-Platform SDK Suite', 'Undeniable Logging Protocol (ULP)'],
  },
  {
    name: 'Dart',
    group: 'mobile',
    orgs: ['Huawei', 'GMC Teknoloji', 'TUM · M.Sc.'],
    projects: ['HMS Cross-Platform SDK Suite', 'Biocentral — Bayesian Optimization', 'Consumer Mobile Apps Suite'],
  },
  {
    name: 'Xamarin',
    group: 'mobile',
    orgs: ['Huawei', 'GMC Teknoloji'],
    projects: ['HMS Cross-Platform SDK Suite', 'Consumer Mobile Apps Suite'],
  },
  {
    name: 'MAUI',
    group: 'mobile',
    orgs: ['Huawei'],
    projects: ['HMS Cross-Platform SDK Suite'],
  },
  {
    name: 'TypeScript',
    group: 'languages',
    orgs: ['GMC Teknoloji'],
    projects: ['Consumer Mobile Apps Suite'],
  },
  {
    name: 'Azure',
    group: 'cloud',
    orgs: ['GMC Teknoloji'],
    projects: ['Consumer Mobile Apps Suite'],
  },
  {
    name: 'Firebase',
    group: 'cloud',
    orgs: ['GMC Teknoloji'],
    projects: ['Consumer Mobile Apps Suite'],
  },
  {
    name: 'AWS',
    group: 'cloud',
    orgs: ['TUM · M.Sc.'],
    projects: ['Cloud Computing & Infrastructure'],
  },
  {
    name: 'Linux',
    group: 'security',
    orgs: ['BSH Hausgeräte', 'TUM · Thesis'],
    projects: ['Certificate Verification Tool', 'GCR for LEO Constellations'],
  },
  {
    name: 'NoSQL',
    group: 'systems',
    orgs: ['GMC Teknoloji'],
    projects: ['Consumer Mobile Apps Suite'],
  },
  {
    name: 'Kotlin',
    group: 'mobile',
    orgs: ['Poi Labs'],
    projects: ['Warehouse Slotting R&D'],
  },
  {
    name: 'Git',
    group: 'delivery',
    orgs: ['BSH Hausgeräte', 'Huawei', 'GMC Teknoloji', 'Poi Labs', 'TUM · M.Sc.', 'ITU · B.Sc.'],
    projects: ['All production & research repositories'],
  },
  {
    name: 'OMNeT++',
    group: 'systems',
    orgs: ['TUM · Thesis'],
    projects: ['GCR for LEO Constellations'],
  },
  {
    name: 'FLoRaSat',
    group: 'systems',
    orgs: ['TUM · Thesis'],
    projects: ['GCR for LEO Constellations'],
  },
  {
    name: 'PKI',
    group: 'security',
    orgs: ['BSH Hausgeräte'],
    projects: ['Certificate Verification Tool'],
  },
  {
    name: 'BLoC',
    group: 'mobile',
    orgs: ['TUM · M.Sc.'],
    projects: ['Biocentral — Bayesian Optimization'],
  },
  {
    name: '.NET',
    group: 'systems',
    orgs: ['Huawei', 'Siemens'],
    projects: ['HMS Cross-Platform SDK Suite'],
  },
  {
    name: 'Cloud Computing',
    group: 'cloud',
    orgs: ['TUM · M.Sc.', 'GMC Teknoloji'],
    projects: ['Consumer Mobile Apps Suite'],
  },
  {
    name: 'Virtual Machine',
    group: 'cloud',
    orgs: ['BSH Hausgeräte', 'TUM · M.Sc.'],
    projects: ['Certificate Verification Tool'],
  },
  {
    name: 'Jira',
    group: 'delivery',
    orgs: ['BSH Hausgeräte', 'Huawei'],
    projects: ['Cross-functional delivery & issue tracking'],
  },
  {
    name: 'Agile',
    group: 'delivery',
    orgs: ['BSH Hausgeräte', 'Huawei', 'GMC Teknoloji', 'Siemens'],
    projects: ['Iterative engineering teams'],
  },
  {
    name: 'Scrum',
    group: 'delivery',
    orgs: ['Huawei', 'GMC Teknoloji', 'Siemens'],
    projects: ['Sprint-based product delivery'],
  },
  {
    name: 'Kanban',
    group: 'delivery',
    orgs: ['BSH Hausgeräte'],
    projects: ['Continuous PKI operations & automation'],
  },
  {
    name: 'Prompt Engineering',
    group: 'delivery',
    orgs: ['TUM · M.Sc.', 'Independent'],
    projects: ['AI-assisted research & developer workflows'],
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'Turkish', level: 'Native', segments: 5 },
  { name: 'English', level: 'Fluent', segments: 5 },
  { name: 'German', level: 'B2', segments: 4 },
  { name: 'Spanish', level: 'A2', segments: 2 },
];

export const PHOTO_FRAMES: PhotoFrame[] = [
  {
    id: 'yazd',
    frameCode: '35MM · 01A',
    file: 'photos/yazd-windcatchers.webp',
    title: 'Windcatchers & Desert Ridge',
    place: 'Yazd, Iran',
    note: 'Passive ancient cooling towers and mudbrick dome framed against crisp desert light.',
    aspect: 'wide',
  },
  {
    id: 'marrakech',
    frameCode: '35MM · 02A',
    file: 'photos/terracotta-gate.webp',
    title: 'Terracotta Gate & Palms',
    place: 'Marrakech, Morocco',
    note: 'Afternoon shadow play along rose-ochre walls and tiled rooftops.',
    aspect: 'standard',
  },
  {
    id: 'isfahan',
    frameCode: '35MM · 03A',
    file: 'photos/isfahan-bridge.webp',
    title: 'Khaju Bridge Afternoon',
    place: 'Isfahan, Iran',
    note: 'Arches, stone steps, and families cooling off in the spillway water.',
    aspect: 'wide',
  },
  {
    id: 'nazar',
    frameCode: '35MM · 04A',
    file: 'photos/istanbul-nazar.webp',
    title: 'Nazar Above the Arcade',
    place: 'Istanbul, Turkey',
    note: 'Shallow depth of field looking down a bustling historic passage.',
    aspect: 'standard',
  },
  {
    id: 'dusk',
    frameCode: 'DIG · 05A',
    file: 'photos/dusk-horizon.webp',
    title: 'Pointing at the Horizon',
    place: 'On the Coast',
    note: 'Last light over the sea — the gradient that inspired this site’s palette.',
    aspect: 'wide',
  },
  {
    id: 'archway',
    frameCode: '35MM · 06A',
    file: 'photos/arched-hall.webp',
    title: 'Warm Brick & Iron Arches',
    place: 'Istanbul, Turkey',
    note: 'Terracotta walls, stained glass, and classic ironwork indoors.',
    aspect: 'standard',
  },
  {
    id: 'dog',
    frameCode: '35MM · 07A',
    file: 'photos/cobblestone-dusk.webp',
    title: 'Cobblestone Dusk',
    place: 'Istanbul, Turkey',
    note: 'Quiet blue-hour grain watching the street wind down.',
    aspect: 'standard',
  },
  {
    id: 'bicycle',
    frameCode: '35MM · 08A',
    file: 'photos/vintage-bicycle.webp',
    title: 'Handlebars & Sunlight',
    place: 'On the Road',
    note: 'A nod to long-distance cycling and exploring 16+ countries on two wheels.',
    aspect: 'standard',
  },
];
