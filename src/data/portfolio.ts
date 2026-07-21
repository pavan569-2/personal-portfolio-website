export type Project = {
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
}

export type NavItem = {
  label: string
  href: string
}

export type SkillCategory = {
  category: string
  skills: string[]
}

export type SocialLink = {
  label: string
  url: string
}

export type PortfolioData = {
  name: string
  title: string
  bio: string
  email: string
  nav: NavItem[]
  skills: SkillCategory[]
  projects: Project[]
  social: SocialLink[]
}

export const portfolio: PortfolioData = {
  name: 'Pavan Bayya',
  title: 'Analytics & AI Leader | Intelligent Automation and Insights',
  bio: 'I help organisations solve business problems through analytics, intelligent automation, and AI-driven solutions. I combine technical expertise with business understanding to deliver practical, scalable solutions that turn data into actionable insights.',
  email: 'pavan.bayya@affine.ai',
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  skills: [
    {
      category: 'Analytics & BI',
      skills: ['SQL', 'Power BI', 'Data Modeling', 'KPI Design', 'Dashboarding'],
    },
    {
      category: 'Data Solutions',
      skills: [
        'ETL/ELT',
        'Data Warehousing',
        'API Integrations',
        'Data Architecture',
        'Data Quality',
      ],
    },
    {
      category: 'AI & Intelligent Automation',
      skills: [
        'Generative AI',
        'Prompt Engineering',
        'RAG Concepts',
        'AI-Assisted Development',
        'Process Automation',
        'Python',
      ],
    },
    {
      category: 'Delivery & Leadership',
      skills: [
        'Git',
        'GitHub',
        'Agile Delivery',
        'Solution Planning',
        'Technical Documentation',
        'Stakeholder Management',
        'Project Management',
        'Project Delivery',
      ],
    },
  ],
  projects: [
    {
      title: 'Executive Analytics Dashboard',
      description:
        'Designed and built an interactive dashboard that consolidates operational metrics from multiple sources, enabling faster reporting and data-driven decision-making.',
      tags: ['Power BI', 'SQL', 'Data Modeling'],
      liveUrl: 'https://example.com/projects/analytics-dashboard',
    },
    {
      title: 'Automated Data Integration Platform',
      description:
        'Developed an automated data integration solution to ingest, transform, and consolidate data into a central platform with validation, monitoring, and reliable processing.',
      tags: ['Python', 'Airflow', 'ETL'],
      repoUrl: 'https://github.com/example/data-pipeline',
    },
    {
      title: 'AI-Assisted Reporting Assistant',
      description:
        'Built a proof-of-concept tool that uses structured prompts and document retrieval to help analysts generate summary reports from curated datasets.',
      tags: ['Python', 'LLMs', 'Automation', 'APIs'],
      repoUrl: 'https://github.com/example/ai-reporting-assistant',
    },
  ],
  social: [
    { label: 'GitHub', url: 'https://github.com/Pavan569' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/pavan-bayya-a91930a/' },
  ],
}
