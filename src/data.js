import {
  Server,
  MonitorSmartphone,
  Sparkles,
  CloudCog,
  Database,
  Gauge,
  Trophy,
  FileCheck2,
  GraduationCap,
  BadgeCheck,
  Layers3,
  ShieldCheck,
  Workflow,
  Boxes,
} from 'lucide-react';

export const profile = {
  name: 'Sambit Kumar Baral',
  shortName: 'Sambit',
  role: 'Java Full Stack Developer',
  focus: 'Gen AI Enthusiast',
  email: 'sambitbaral1@gmail.com',
  phone: '+91-8763121096',
  phoneHref: 'tel:+918763121096',
  location: 'Bengaluru, Karnataka, India',
  github: 'https://github.com/javatrainer8093',
  githubHandle: 'javatrainer8093',
  summary:
    'I turn complex enterprise problems into fast, reliable digital products — from Spring Boot microservices and cloud-native backends to React interfaces and applied Gen AI.',
};

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'contact', label: 'Contact' },
];

export const marqueeItems = [
  'Java 17',
  'Spring Boot',
  'Microservices',
  'React.js',
  'Gen AI',
  'RAG',
  'Azure',
  'AWS',
  'Kubernetes',
  'Apache Kafka',
  'Redis',
  'System Design',
];

export const stats = [
  {
    value: 5.1,
    decimals: 1,
    suffix: '+',
    label: 'Years building enterprise software',
    detail: 'Banking, FinTech & IT services',
  },
  {
    value: 20,
    suffix: '+',
    label: 'Downstream microservices orchestrated',
    detail: 'Through a single Spring Boot BFF',
  },
  {
    value: 40,
    suffix: '+',
    label: 'Services under centralised config',
    detail: 'With Spring Cloud Config',
  },
  {
    value: 3,
    suffix: '',
    label: 'Core domains served',
    detail: 'Banking · FinTech · IT services',
  },
];

export const experience = [
  {
    index: '03',
    period: 'May 2023 — Present',
    location: 'Bengaluru, India',
    role: 'Associate Consultant',
    company: 'Infosys',
    current: true,
    summary:
      'Senior Java Full Stack Developer delivering scalable enterprise applications for global clients.',
    points: [
      'Build enterprise applications with Spring Boot, microservices and React for enterprise clients.',
      'Contribute to backend architecture, REST API design and cloud-native deployment with Docker and Kubernetes.',
      'Partner with cross-functional Agile teams to ship production-grade features and improvements.',
    ],
  },
  {
    index: '02',
    period: 'Nov 2021 — Mar 2023',
    location: 'India',
    role: 'Software Engineer',
    company: 'Tech Mahindra',
    current: false,
    summary:
      'Built and maintained the services and interfaces behind enterprise-grade applications.',
    points: [
      'Built and maintained RESTful microservices using Spring Boot, Hibernate and Oracle / MySQL.',
      'Developed React.js frontend modules and integrated them with backend APIs.',
      'Wrote unit and integration tests with JUnit and Mockito to keep code quality high.',
    ],
  },
  {
    index: '01',
    period: 'May 2021 — Nov 2021',
    location: 'India',
    role: 'Trainee Programmer',
    company: 'Bharatcores Pvt',
    current: false,
    summary:
      'Started my career building Java backend modules and learning to ship in Agile teams.',
    points: [
      'Built Java backend modules and REST APIs as part of an enterprise application team.',
      'Gained foundational experience in Spring Boot, SQL databases and Agile delivery.',
    ],
  },
];

export const projectTech = [
  'Java 17',
  'Spring Boot',
  'Spring Security',
  'FreeMarker',
  'Azure AKS',
  'Azure Service Bus',
  'Redis',
  'JWT',
  'Docker',
  'Concourse CI',
  'GitHub Actions',
  'ELK',
  'Grafana',
];

export const projectTabs = [
  {
    id: 'overview',
    label: 'Overview',
    icon: Layers3,
    kicker: 'The product',
    items: [
      'A large-scale B2B eCommerce portal that helps healthcare providers browse medical catalogs, manage carts, place and track orders, process invoices and returns, and work with contract pricing.',
      'A Spring Boot Backend-for-Frontend (BFF) built with Java 17, Spring Security and FreeMarker orchestrates 20+ downstream microservices on Azure Kubernetes Service.',
      'Payment strategies for CyberSource and ACH use the Strategy Design Pattern, alongside domain workflows for controlled substance ordering (CSOS) and Patient Health Data (PHD).',
    ],
  },
  {
    id: 'architecture',
    label: 'Architecture',
    icon: Workflow,
    kicker: 'How it fits together',
    items: [
      'JWT-based security and Spring Security protect the BFF, while FreeMarker renders the server-driven experience.',
      'Azure Service Bus powers asynchronous messaging, and Redis handles caching and session management.',
      'Spring Cloud Config centralises configuration across 40+ services; Docker packages workloads for Azure AKS.',
    ],
  },
  {
    id: 'reliability',
    label: 'Reliability',
    icon: ShieldCheck,
    kicker: 'Built to stay up',
    items: [
      'A custom circuit breaker and Redis-based distributed locking (@LockedOperation) add fault tolerance and concurrency control in distributed environments.',
      'CI/CD pipelines run on Concourse CI and GitHub Actions with Docker, keeping releases repeatable.',
      'Production systems are monitored with Datadog APM, ELK Stack, and Prometheus / Grafana.',
    ],
  },
];

export const skillGroups = [
  {
    icon: Server,
    title: 'Backend Engineering',
    blurb: 'Robust services, clean APIs and domain logic that holds up in production.',
    tags: [
      'Java 8 / 17',
      'Spring Boot 2.x / 3.x',
      'Spring MVC',
      'Spring Security',
      'Hibernate',
      'JPA',
      'Microservices',
      'REST APIs',
      'SOAP',
      'Swagger / OpenAPI',
      'C / C++',
    ],
    wide: true,
  },
  {
    icon: MonitorSmartphone,
    title: 'Frontend & UI',
    blurb: 'Fast, responsive interfaces that connect cleanly to the backend.',
    tags: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'jQuery', 'Ajax', 'FreeMarker'],
  },
  {
    icon: Sparkles,
    title: 'Applied Gen AI',
    blurb: 'Hands-on with LLM-powered applications, retrieval and prompting.',
    tags: [
      'LangChain4j',
      'OpenAI API',
      'Anthropic Claude API',
      'Prompt Engineering',
      'RAG',
      'Hugging Face',
      'Pinecone',
      'ChromaDB',
    ],
  },
  {
    icon: CloudCog,
    title: 'Cloud & DevOps',
    blurb: 'Cloud-native delivery with automated pipelines and containers.',
    tags: [
      'AWS · EC2, S3, Lambda',
      'Azure · AKS, Service Bus',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'Maven',
      'Git',
      'Concourse CI',
      'GitHub Actions',
    ],
  },
  {
    icon: Database,
    title: 'Data & Messaging',
    blurb: 'Reliable persistence and asynchronous communication at scale.',
    tags: ['Oracle 9i / 10g', 'MySQL', 'PostgreSQL', 'Redis', 'Apache Kafka', 'Azure Service Bus'],
  },
  {
    icon: Gauge,
    title: 'Quality & Observability',
    blurb: 'Tests, code quality and telemetry across the delivery lifecycle.',
    tags: [
      'JUnit 5',
      'Mockito',
      'Postman',
      'SonarQube',
      'Datadog APM',
      'ELK Stack',
      'Prometheus',
      'Grafana',
      'Tomcat',
      'WildFly',
    ],
  },
];

export const genAiSteps = [
  {
    number: '01',
    title: 'Prompt',
    text: 'Shape clear instructions and context for the task.',
  },
  {
    number: '02',
    title: 'Retrieve',
    text: 'Ground answers with relevant context using RAG.',
  },
  {
    number: '03',
    title: 'Reason',
    text: 'Connect LLMs through LangChain4j and provider APIs.',
  },
  {
    number: '04',
    title: 'Respond',
    text: 'Return useful, context-aware output to the user.',
  },
];

export const milestones = [
  {
    icon: Trophy,
    title: 'Best Employee Award',
    meta: '2022',
    detail: 'Recognised for exceptional code quality and delivery.',
  },
  {
    icon: FileCheck2,
    title: 'Appreciation letter',
    meta: 'Team Lead',
    detail: 'For on-time delivery of critical banking modules.',
  },
  {
    icon: GraduationCap,
    title: 'School First — SSC',
    meta: 'Academic',
    detail: 'Topped the Senior Secondary Certificate Examination.',
  },
  {
    icon: BadgeCheck,
    title: 'AWS Cloud Practitioner',
    meta: 'In progress',
    detail: 'Building on a strong cloud-native foundation.',
  },
];

export const education = {
  degree: 'B.Tech in Computer Science',
  school: 'Centurion University of Technology & Management',
  period: '2016 — 2020',
  score: 'CGPA 7.9 / 10',
};

export const capabilities = [
  {
    icon: Boxes,
    title: 'BFF orchestration',
    text: 'One clean edge for 20+ downstream services.',
  },
  {
    icon: Workflow,
    title: 'Async by design',
    text: 'Azure Service Bus and Redis for scale.',
  },
  {
    icon: ShieldCheck,
    title: 'Resilience built in',
    text: 'Circuit breakers and distributed locks.',
  },
];
