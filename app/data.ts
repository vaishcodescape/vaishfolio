type Project = {
  name: string
  description: string
  link: string
  id: string
  tags?: string[]
  github?: string
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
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

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Wundr.fun',
    title: 'Software Engineer',
    start: 'Sep 2026',
    end: 'Present',
    link: 'https://www.wundr.fun/',
    id: 'work5',
  },
  {
    company: 'Datacurve.ai YC W24',
    title: 'OSS Code Eval Team',
    start: 'Jan 2026',
    end: 'Jun 2026',
    link: 'https://datacurve.ai',
    id: 'work1',
  },
  {
    company: 'Superr.AI',
    title: 'Product Engineer Intern',
    start: 'Apr 2025',
    end: 'Aug 2025',
    link: 'https://superr.ai',
    id: 'work3',
  },
  {
    company: 'Kwezy HQ',
    title: 'Product Engineer Intern',
    start: 'Aug 2025',
    end: 'Oct 2025',
    link: 'https://kwezy.com',
    id: 'work4',
  }
]

export const ACHIEVEMENTS_AND_LEADERSHIP: Achievement[] = [
  {
    title: 'Team Lead at GDG On Campus, DAU',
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
    technologies: ['C', 'C++', 'Rust', 'Java', 'Python', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Libraries and Frameworks',
    technologies: [
      'LangGraph',
      'Deep Agents',
      'FastAPI',
      'Spring Boot',
      'React.js',
      'React Native',
      'Expo',
      'Next.js',
    ],
  },
  {
    category: 'Databases',
    technologies: ['PostgreSQL', 'MongoDB', 'Redis', 'Pinecone'],
  },
  {
    category: 'Big Data',
    technologies: ['Apache Spark', 'Apache Kafka', 'DynamoDB', 'RocksDB'],
  },
  {
    category: 'DevOps & Cloud',
    technologies: [
      'AWS',
      'Vercel',
      'Docker',
      'Kubernetes',
      'Nginx',
      'GitHub Actions',
      'Prometheus',
      'Grafana',
    ],
  },
  {
    category: 'Version Control',
    technologies: ['Git', 'GitHub', 'GitLab'],
  },
]

export const EMAIL = 'adityavaish846@gmail.com'

export const LOCATION = {
  label: 'Seattle, WA',
  timeZone: 'America/Los_Angeles',
}
