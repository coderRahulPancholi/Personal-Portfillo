import type { BlogPost, Experience, Profile, Project, SkillGroup, Stat, Testimonial } from '../types/portfolio'
import { formatDuration, totalMonths } from '../utils/duration'

export const profile: Profile = {
  name: 'Rahul Sharma',
  role: 'AI Automation Developer & Full Stack Engineer',
  bio: 'I build AI automations and full stack products that connect LLMs to real business systems, from RAG pipelines to SAP-integrated, multi-tenant apps.',
  about:
    'At Hybrowlabs Technologies I build AI-powered products for enterprise clients such as EY and Meril. I design RAG pipelines and LLM workflows, build web and mobile apps with React, Next.js and React Native, and connect them to business systems like SAP, payment gateways and LiveKit using Frappe, Laravel and FastAPI. Before that, I worked on a patient–practitioner healthcare platform at Symita using React, FHIR and Stripe.',
  education: 'B.Sc. Mathematics, SS Jain Subodh PG College (2022)',
  learning:
    'On weekends and holidays I learn robotics, electronics and hardware prototyping alongside the Botwing Labs team, whose website I built.',
  email: 'rahulpancholi3937@gmail.com',
  phone: '+91-9358393743',
  location: 'Jaipur, Rajasthan',
  cv: '/Rahul-Sharma-CV.pdf',
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Generative AI & Automation',
    usedIn: 'Bigstt RAG, EY automations, content and travel AI',
    items: ['LLMs', 'RAG Pipelines', 'LangChain', 'AI Agents', 'Prompt Engineering', 'OpenAI APIs', 'Workflow Automation'],
  },
  {
    title: 'Frontend & Mobile',
    usedIn: 'Budget Dashboard, Bigstt app, healthcare platform',
    items: ['React.js', 'Next.js', 'React Native', 'Expo', 'Tailwind CSS', 'Ant Design'],
  },
  {
    title: 'Backend',
    usedIn: 'Distributor Management System, AI platforms',
    items: ['Python', 'FastAPI', 'Frappe', 'Laravel', 'Node.js', 'Express.js'],
  },
  {
    title: 'Integrations',
    usedIn: 'SAP order flow, payments, meetings, healthcare data',
    items: ['SAP', 'Stripe', 'Payment Gateways', 'LiveKit', 'FHIR', 'REST APIs', 'WebSocket', 'Chrome Extension API'],
  },
  {
    title: 'Data & Architecture',
    usedIn: 'Multi-tenant DMS, chat history, offline caching',
    items: ['MongoDB', 'MySQL', 'IndexedDB', 'Multi-tenant Architecture', 'System Design'],
  },
  {
    title: 'Tools & Delivery',
    usedIn: 'Day-to-day client delivery',
    items: ['Git', 'Vercel', 'Agile'],
  },
]

export const projects: Project[] = [
  // Client project copy below is drafted from typical scope: verify each line before publishing.
  {
    id: 'bigstt',
    title: 'Bigstt',
    company: 'Hybrowlabs Technologies',
    client: 'Meril',
    problem: 'Users needed fast, accurate answers from product and company information on their phones.',
    contribution: 'Worked on the React Native (Expo) mobile app and implemented the RAG pipeline that answers questions from documents.',
    stack: ['React Native', 'Expo', 'RAG', 'LLMs'],
  },
  {
    id: 'budget-dashboard',
    title: 'Budget Dashboard',
    company: 'Hybrowlabs Technologies',
    client: 'Meril',
    problem: 'Budget data was hard to track and compare across teams and periods.',
    contribution: 'Developed the frontend with interactive charts, filters and tables for tracking planned versus actual spend.',
    stack: ['React.js', 'Data Visualization'],
  },
  {
    id: 'dms',
    title: 'Distributor Management System',
    company: 'Hybrowlabs Technologies',
    client: 'Meril',
    problem: 'Distributor orders had to flow reliably into SAP, with each distributor kept separate on one platform.',
    contribution: 'Contributed to a multi-tenant system covering the order flow, with SAP integration built on Frappe and Laravel.',
    stack: ['Frappe', 'Laravel', 'SAP Integration', 'Multi-tenant'],
  },
  {
    id: 'ey-automation',
    title: 'AI Automation & Integrations',
    company: 'Hybrowlabs Technologies',
    client: 'EY',
    problem: 'Repetitive manual processes slowed teams down across projects.',
    contribution: 'Building AI-powered workflows and integrating LLMs with existing systems through APIs to automate these processes.',
    stack: ['Generative AI', 'LLMs', 'REST APIs'],
  },
  {
    id: 'healthcare',
    title: 'Patient–Practitioner Healthcare App',
    company: 'Symita Inc.',
    problem: 'Patients and practitioners needed one application to connect through.',
    contribution: 'Worked on the React.js app with FHIR and Stripe payments, focusing on UI and experience design.',
    stack: ['React.js', 'FHIR', 'Stripe'],
  },
  {
    id: 'botwing-labs',
    title: 'Botwing Labs',
    url: 'https://www.botwinglabs.com/',
    problem: 'A Jaipur robotics and STEM lab needed a site to present its programmes, competition support and prototyping services.',
    contribution: 'Built the website covering its robotics programme, competition support, prototyping services and enquiries.',
    stack: ['Next.js', 'Vercel'],
  },
  {
    id: 'content-automation',
    title: 'AI Content Automation Platform',
    problem: 'Businesses needed to create blogs, captions, emails and product descriptions faster.',
    contribution: 'Built LLM workflows with custom prompt templates, plus APIs and UI for generation, scheduling and export.',
    stack: ['Next.js', 'Python', 'Frappe'],
  },
  {
    id: 'linkedin-automation',
    title: 'LinkedIn Applicant Automation',
    problem: 'Collecting and processing candidate resumes from LinkedIn was manual work.',
    contribution: 'Built a Chrome extension that extracts resumes and uploads them to Frappe, where Gen AI creates candidate profiles.',
    stack: ['React', 'Frappe', 'Chrome API', 'IndexedDB'],
  },
  {
    id: 'safarwaala',
    title: 'Safarwaala',
    problem: 'Travellers needed quick itineraries and cost estimates, and guest enquiries had to become leads.',
    contribution: 'Built the full stack app with an AI travel agent, booking workflows and automated lead creation.',
    stack: ['Next.js', 'Frappe', 'AI Agent', 'Node.js'],
  },
]

// Sections stay hidden until real entries are added.
export const testimonials: Testimonial[] = []
export const posts: BlogPost[] = []

// Newest first. Durations and the total are calculated from start/end.
export const experience: Experience[] = [
  {
    company: 'Hybrowlabs Technologies',
    companyType: 'Service-based company',
    role: 'AI Automation Developer & Full Stack Engineer',
    start: '2024-07',
    clients: [
      {
        name: 'EY',
        work: [{ name: 'AI Automation & Integrations', detail: 'Contributing across multiple projects.' }],
      },
      {
        name: 'Meril',
        work: [
          { name: 'Bigstt', detail: 'React Native (Expo) mobile app and RAG pipeline.' },
          { name: 'Budget Dashboard', detail: 'Frontend development.' },
          { name: 'DMS', detail: 'Multi-tenant distributor order flow with SAP integration (Frappe, Laravel).' },
          { name: 'Integrations', detail: 'LiveKit meetings and payment gateways.' },
        ],
      },
    ],
  },
  {
    company: 'Symita Inc.',
    companyType: 'Product-based company',
    role: 'Full Stack Developer',
    start: '2023-10',
    end: '2024-06',
    summary: 'Worked on a healthcare application connecting patients and practitioners, using React.js, FHIR and Stripe payment integration, with a focus on UI and experience design.',
    clients: [],
  },
]

export const stats: Stat[] = [
  { value: formatDuration(totalMonths(experience)), label: 'Experience' },
  { value: String(projects.length), label: 'Featured Projects' },
  { value: `${skillGroups.reduce((sum, group) => sum + group.items.length, 0)}+`, label: 'Technologies' },
  { value: String(skillGroups.length), label: 'Skill Domains' },
]
