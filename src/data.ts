export interface Service {
  title: string
  description: string
}

export interface Project {
  title: string
  status: 'In progress' | 'Planned'
  description: string
  stack: string
}

export interface SkillGroup {
  title: string
  items: string
}

export const profile = {
  name: 'Mallikarjun K Basavanagowdra',
  shortName: 'Mallikarjun K',
  email: 'mallikb95@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mallikarjun-k-basavanagowdra',
  github: 'https://github.com/MallikarjunnKB',
  location: 'Bengaluru, India',
}

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export const services: Service[] = [
  {
    title: 'Chatbots for your business',
    description:
      'An assistant trained on your FAQs, policies or product documents. It answers customers on your website and shows where each answer came from.',
  },
  {
    title: 'Web apps and dashboards',
    description:
      'React and Next.js applications with clean, responsive interfaces, built for speed and easy maintenance.',
  },
  {
    title: 'Deployment and handoff',
    description:
      'I set up hosting, connect the pieces and hand over clear documentation, so you aren’t left guessing after launch.',
  },
]

export const projects: Project[] = [
  {
    title: 'Document Q&A chatbot',
    status: 'In progress',
    description:
      'Upload PDFs, ask questions in plain language and get answers with page-level citations.',
    stack: 'React, FastAPI, LangGraph, Chroma',
  },
  {
    title: 'Embeddable business chatbot',
    status: 'Planned',
    description:
      'A chat widget any business can add to its site with one script tag, plus an admin page for uploading FAQs.',
    stack: 'Next.js, Python, vector search',
  },
  {
    title: 'AI lead-capture assistant',
    status: 'Planned',
    description:
      'A chatbot that answers visitor questions and collects contact details for a sales team.',
    stack: 'React, LangGraph, MCP tools',
  },
]

export const skillGroups: SkillGroup[] = [
  { title: 'Front end', items: 'React, Next.js, TypeScript, JavaScript, HTML and CSS' },
  {
    title: 'AI and backend',
    items: 'Python, FastAPI, LangChain, LangGraph, RAG, MCP, vector databases, Node.js, Java',
  },
  { title: 'Delivery', items: 'Git and GitHub, deployment on Vercel and cloud platforms, REST APIs' },
]