export interface Profile {
  name: string
  role: string
  bio: string
  about: string
  education: string
  /** Personal learning outside work, shown in About. */
  learning: string
  email: string
  phone: string
  location: string
  cv: string
}

export interface Stat {
  value: string
  label: string
}

export interface SkillGroup {
  title: string
  /** Where this was used, in a few words. */
  usedIn: string
  items: string[]
}

export interface Project {
  /** Image file name in src/assets/projects, without extension. */
  id: string
  title: string
  /** Must match an Experience company to be grouped under it. */
  company?: string
  client?: string
  url?: string
  problem?: string
  contribution: string
  stack: string[]
}

export interface Testimonial {
  quote: string
  author: string
  title: string
}

export interface BlogPost {
  title: string
  date: string
  readTime: string
  url: string
}

export interface Client {
  name: string
  work: { name: string; detail: string }[]
}

export interface Experience {
  company: string
  companyType: string
  role: string
  /** 'YYYY-MM' */
  start: string
  /** 'YYYY-MM'; omit for a current job. */
  end?: string
  summary?: string
  clients: Client[]
}
