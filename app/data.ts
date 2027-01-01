type Project = {
  name: string
  description: string
  /** Omitted while the repo is private. */
  link?: string
  id: string
  tags: string[]
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
  tags: string[]
  highlights: string[]
  /** Product or platform shown before the company, e.g. Shipd.ai by Datacurve. */
  via?: { name: string; link: string }
}

type Education = {
  school: string
  location: string
  degree: string
  graduation: string
  coursework: string[]
}

type Achievement = {
  title: string
  description: string
  date: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

type TechStackCategory = {
  category: string
  technologies: string[]
}

export const EDUCATION: Education = {
  school: 'Dhirubhai Ambani University',
  location: 'Gandhinagar, India',
  degree: 'B.Tech, Information and Communication Technology',
  graduation: 'Expected 2028',
  coursework: [
    'Object Oriented Programming',
    'Data Structures and Algorithms',
    'DBMS',
    'Generative AI for Software Engineering',
    'Big Data Processing',
    'Computer Networks',
  ],
}

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'wundr.fun',
    title: 'Software Engineer',
    start: 'Sep 2026',
    end: 'Dec 2026',
    link: 'https://www.wundr.fun/hello',
    id: 'work5',
    tags: ['React Native', 'Expo', 'TypeScript', 'MCP'],
    highlights: [
      'Built TypeScript backend pipelines using Claude Code to automate interactive content generation, then extended them into the wundr MCP server, enabling multiple LLMs to create interactive experiences for users.',
      'Engineered the cross-platform iOS and Android app in React Native and Expo, integrating 255+ interactive elements via React WebView and resolving performance bottlenecks and scaling the app up to 600+ users.',
    ],
  },
  {
    company: 'Datacurve.ai (YC W24)',
    title: 'Core Code Eval Team & OSS Developer',
    start: 'Jan 2026',
    end: 'Jun 2026',
    link: 'https://datacurve.ai',
    via: { name: 'Shipd.ai', link: 'https://shipd.ai/' },
    id: 'work1',
    tags: ['Python', 'TypeScript', 'Docker', 'LLM Evaluation'],
    highlights: [
      'Developed cloud evaluation infrastructure that executes, tests and verifies user-submitted code across real-world open-source repositories, combining isolated Docker sandboxes with AI evaluation agents.',
      'Reviewed open-source contributions used as training datasets for AI models and mentored developers on the Shipd.ai evaluation platform, strengthening test reliability, sandbox security and maintainability.',
    ],
  },
  {
    company: 'KwezyHQ',
    title: 'Forward Deployed Software Engineering Intern',
    start: 'Aug 2025',
    end: 'Oct 2025',
    link: 'https://kwezy.com',
    id: 'work4',
    tags: ['Python', 'Computer Vision', 'GraphQL', 'AWS'],
    highlights: [
      "Engineered a Python OCR pipeline using Google's OCR models to extract structured data from prescriptions and medication packaging, automating manual data entry.",
      'Deployed GraphQL backend services on AWS EC2 and built CI/CD pipelines to automate production deployment and maintenance.',
    ],
  },
  {
    company: 'Superr.ai',
    title: 'Product Engineer Intern',
    start: 'Apr 2025',
    end: 'Aug 2025',
    link: 'https://superr.ai',
    id: 'work3',
    tags: ['Go', 'Kotlin', 'Jetpack Compose'],
    highlights: [
      'Built and integrated LLM-powered learning workflows into Superrbook, an AI-enabled Android tablet.',
      'Developed Go backend services and native Android UI with Kotlin and Jetpack Compose, and supported deployment workflows to ship production-ready features with cross-functional teams.',
    ],
  },
]

export const PROJECTS: Project[] = [
  {
    name: 'aura',
    description:
      'An AI-enriched Progressive Web App for Dhirubhai Ambani University. I built a distributed GPU cluster combining NVIDIA 5090 and 4090 GPUs for the AI agent infrastructure, incorporated load balancers, and configured Prometheus and Grafana dashboards. Custom MCP servers connected student tools such as Google Classroom and attendance apps. The app was used by 100+ users.',
    link: 'https://github.com/Aura-DAU/aura',
    id: 'project-6',
    tags: ['Python', 'Next.js', 'MCP', 'GPU Cluster', 'NVIDIA', 'vLLM', 'LangGraph', 'FastAPI', 'Prometheus', 'Grafana'],
  },
  {
    name: 'adamant',
    description:
      'A self-healing GitHub App that diagnoses failing CI/CD checks and deployments, patches them and verifies the fix in a network-isolated Docker sandbox. It also scans dependencies against the OSV database and opens pull requests for vulnerabilities and performance hot spots.',
    id: 'project-4',
    tags: ['Rust', 'Agent Harness', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'shipd-agent',
    description:
      'A multi-LLM agent for Shipd.ai that creates submissions through a TypeScript MCP server and reviews them with a custom Deep Agents harness, covering 100+ submissions. Runs are checkpointed in PostgreSQL so multi-step work survives failures.',
    link: 'https://github.com/vaishcodescape/shipd-agent',
    id: 'project-5',
    tags: ['Python', 'TypeScript', 'MCP', 'Deep Agents', 'LangGraph', 'Playwright', 'PostgreSQL', 'Pydantic'],
  },
]

export const ACHIEVEMENTS_AND_LEADERSHIP: Achievement[] = [
  {
    title: 'Team Lead at Google Developer Groups (GDG) On Campus, DAU',
    description:
      'Led workshops and technical sessions for 100+ students at GDG On Campus, DAU',
    date: '2025 — Present',
    uid: 'achievement-1',
  },
  {
    title: 'IIM Ahmedabad IMRC 2025 Conference Presentation',
    description:
      'Presented a research Machine Learning model on Perishable Agricultural Commodities focusing on AI-based optimization and sustainability',
    date: '2025',
    uid: 'achievement-2',
  },
  {
    title: 'IIM Ahmedabad CTDP 2025 Conference Presentation',
    description:
      'Presented "Dyslexia Detector App" at Conference on Technology for Disabled Persons, demonstrating assistive technology solutions',
    date: '2025',
    uid: 'achievement-3',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/vaishcodescape',
  },
  {
    label: 'Discord',
    link: 'https://discord.com/users/702508294769606748',
  },
  {
    label: 'LinkedIn',
    link: 'https://linkedin.com/in/aditya-vaish-370494243',
  },
  {
    label: 'Phone',
    link: 'tel:+91 9259022895',
  },
]

export const TECH_STACK: TechStackCategory[] = [
  {
    category: 'Languages',
    technologies: ['Python', 'Java', 'C/C++', 'Rust', 'TypeScript', 'JavaScript'],
  },
  {
    category: 'Frameworks & Libraries',
    technologies: [
      'FastAPI',
      'LangChain',
      'LangGraph',
      'Deep Agents',
      'Model Context Protocol (MCP)',
      'Spring Boot',
      'GraphQL',
      'React',
      'Next.js',
      'React Native (Expo)',
    ],
  },
  {
    category: 'Big Data & Databases',
    technologies: [
      'Apache Spark (PySpark)',
      'Airflow',
      'Kafka',
      'DuckDB',
      'DynamoDB',
      'PostgreSQL',
      'NoSQL',
      'Vector Databases',
    ],
  },
  {
    category: 'Cloud & DevOps',
    technologies: [
      'AWS',
      'Docker',
      'Nginx',
      'GitHub Actions (CI/CD)',
      'Grafana',
      'Prometheus',
    ],
  },
]

export const EMAIL = 'adityavaish846@gmail.com'

export const RESUME_URL =
  'https://drive.google.com/file/d/10zuh1E_CoAeMq_HUfAzG9BmR3TNm_bSH/view?usp=sharing'

export const LOCATION = {
  label: 'Seattle, WA',
  timeZone: 'America/Los_Angeles',
}
