import React, { useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download,
  Code2, Database, Cloud, Workflow, Terminal, Layers3, Server, Sparkles,
  CheckCircle2, ExternalLink
} from 'lucide-react'

const profile = {
  name: 'Ronak Goti',
  role: 'Senior Software Engineer',
  location: 'India',
  email: 'ronakgoti2022@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ronak-goti/',
  github: 'https://github.com/ronakgoti2020-dev',
  resume: '/resume.pdf',
}

const skills = [
  { title: 'Languages', items: ['Java', 'Python', 'JavaScript', 'SQL'], icon: Code2 },
  { title: 'Backend', items: ['Django', 'Flask', 'Spring Boot*', 'REST APIs', 'Microservices'], icon: Server },
  { title: 'Data & Messaging', items: ['PostgreSQL', 'DynamoDB', 'Kafka', 'Caching'], icon: Database },
  { title: 'Cloud & Tools', items: ['AWS Lambda', 'AWS', 'Git', 'VMware'], icon: Cloud },
]
// Keep only technologies you can confidently discuss in an interview.
// Remove Spring Boot* if you have not used it professionally.

const projects = [
  {
    number: '01',
    name: 'Global Financial Platform',
    category: 'Payments · Billing · Distributed systems',
    summary: 'Backend services supporting payment, billing, invoicing, wallet management and revenue workflows for a global SaaS platform.',
    impact: ['7,000+ customers across 60 countries', '$50M+ ARR supported', '25M+ financial events per day'],
    stack: ['Java', 'Python', 'Microservices', 'REST APIs', 'Zuora', 'ClearTax'],
    details: 'Worked on scalable financial workflows and third-party integrations. Resume-reported outcomes include 5× throughput, 40% fewer payment failures and 30% lower API latency.',
  },
  {
    number: '02',
    name: 'Live Chat Analytics & Summarization',
    category: 'Real-time processing · Reporting',
    summary: 'A reporting pipeline for processing customer-support conversations and producing operational insights.',
    impact: ['Kafka-based event processing', 'Daily, weekly and monthly reports', 'Conversation summarization'],
    stack: ['Python', 'Kafka', 'Backend APIs', 'Reporting'],
    details: 'Contributed to real-time report generation, report storage and retention workflows, alongside a feature to summarize live-chat conversations for agent analysis.',
  },
  {
    number: '03',
    name: 'Translation Microservice',
    category: 'Cloud · Serverless · Optimization',
    summary: 'A serverless translation service designed to support application translation requests with a reusable cache layer.',
    impact: ['AWS Lambda-based service', 'DynamoDB-backed data', 'Reduced repeat translation requests'],
    stack: ['Python', 'AWS Lambda', 'DynamoDB', 'Caching'],
    details: 'Built a translation microservice and caching mechanism. The resume draft reports a 30% reduction in translation costs.',
  },
  {
    number: '04',
    name: 'StorageGRID Integration',
    category: 'Cloud infrastructure · Storage',
    summary: 'Backend integration work involving NetApp StorageGRID and VMware Cloud.',
    impact: ['Storage platform integration', 'VMware Cloud environment'],
    stack: ['Python', 'NetApp StorageGRID', 'VMware Cloud'],
    details: 'Software engineering experience at Crest Data Systems. Add the precise integration scope, architecture and outcomes you are comfortable sharing.',
  },
]

const experience = [
  {
    role: 'Backend Engineer',
    company: 'Product Engineering · SaaS Platform',
    period: 'Recent experience',
    description: 'Built backend capabilities for financial workflows, integrations, real-time analytics and serverless services. Replace this employer label and dates with the exact public details you want to disclose.',
    points: ['Designed and maintained APIs and microservices.', 'Worked with event-driven processing, caching and cloud services.', 'Collaborated with engineering, product and finance stakeholders.'],
  },
  {
    role: 'Software Engineer',
    company: 'Crest Data Systems',
    period: 'May 2021 – March 2022',
    description: 'Worked on NetApp StorageGRID integration in a VMware Cloud environment.',
    points: ['Contributed to backend and integration development.', 'Worked across application and infrastructure components.'],
  },
]

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {text && <p className="mt-4 leading-7 text-slate-400">{text}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = [
    ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
    ['Experience', '#experience'], ['Contact', '#contact'],
  ]

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute left-[-12rem] top-[38rem] h-[28rem] w-[28rem] rounded-full bg-emerald-400/5 blur-[110px]" />
        <div className="grid-overlay absolute inset-0 opacity-30" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-ink/80 backdrop-blur-xl">
        <div className="container-shell flex h-[76px] items-center justify-between">
          <a href="#home" className="font-display text-lg font-bold tracking-tight">
            <span className="text-accent">&lt;</span>{profile.name === 'Your Name' ? 'developer' : profile.name}<span className="text-accent"> /&gt;</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map(([label, href]) => <a key={href} className="nav-link" href={href}>{label}</a>)}
          </nav>
          <a href="#contact" className="hidden rounded-full border border-accent/40 px-5 py-2.5 text-sm font-semibold text-accent transition hover:bg-accent hover:text-ink md:inline-flex">
            Let's talk <ArrowUpRight size={16} className="ml-2" />
          </a>
          <button aria-label="Toggle menu" className="rounded-lg border border-line p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && <nav className="container-shell flex flex-col gap-4 border-t border-white/10 py-5 md:hidden">
          {nav.map(([label, href]) => <a key={href} onClick={() => setMenuOpen(false)} className="nav-link" href={href}>{label}</a>)}
        </nav>}
      </header>

      <main className="relative z-10">
        <section id="home" className="container-shell grid min-h-[calc(100vh-76px)] items-center gap-14 py-20 lg:grid-cols-[1.15fr_.85fr] lg:py-24">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/[0.07] px-4 py-2 text-sm text-mint">
              <span className="h-2 w-2 animate-pulse rounded-full bg-mint" /> Open to backend roles & freelance projects
            </div>
            <p className="mb-4 font-display text-lg text-slate-400">Hello, I'm</p>
            <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              {profile.name === 'Your Name' ? <>A Backend<br /><span className="gradient-text">Developer.</span></> : <>{profile.name}<br /><span className="gradient-text">{profile.role}.</span></>}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              I build reliable backend systems, APIs and cloud-powered services — turning complex business workflows into scalable software.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="primary-button" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="secondary-button" href={profile.resume}><Download size={17} /> Download resume</a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-mint" /> {profile.location}</span>
              <a className="hover:text-accent" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} className="inline" /> GitHub</a>
              <a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} className="inline" /> LinkedIn</a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-mint/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-panel/90 p-6 shadow-glow sm:p-8">
              <div className="mb-7 flex items-center justify-between">
                <div className="flex gap-2"><i className="h-2.5 w-2.5 rounded-full bg-rose-400/80" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300/80" /><i className="h-2.5 w-2.5 rounded-full bg-mint/80" /></div>
                <span className="font-mono text-xs text-slate-500">developer.ts</span>
              </div>
              <div className="space-y-3 font-mono text-sm leading-7 sm:text-[15px]">
                <p><span className="syntax-purple">const</span> <span className="syntax-blue">developer</span> = {'{'}</p>
                <p className="pl-5"><span className="syntax-blue">focus</span>: <span className="syntax-green">'Backend Engineering'</span>,</p>
                <p className="pl-5"><span className="syntax-blue">languages</span>: [<span className="syntax-green">'Java'</span>, <span className="syntax-green">'Python'</span>],</p>
                <p className="pl-5"><span className="syntax-blue">architecture</span>: [</p>
                <p className="pl-10 syntax-green">'Microservices', 'Event-driven'</p>
                <p className="pl-5">],</p>
                <p className="pl-5"><span className="syntax-blue">interests</span>: [</p>
                <p className="pl-10 syntax-green">'Distributed Systems',</p>
                <p className="pl-10 syntax-green">'Cloud & APIs',</p>
                <p className="pl-10 syntax-green">'System Design'</p>
                <p className="pl-5">],</p>
                <p className="pl-5"><span className="syntax-blue">mindset</span>: <span className="syntax-green">'Build. Improve. Scale.'</span></p>
                <p>{'}'};</p>
              </div>
              <div className="mt-8 flex items-center gap-3 rounded-xl border border-mint/15 bg-mint/[0.06] p-4">
                <Sparkles className="shrink-0 text-mint" size={20} />
                <p className="text-sm leading-6 text-slate-300">Focused on performance, maintainability and solving real engineering problems.</p>
              </div>
            </div>
          </div>
          <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-slate-500 transition hover:text-accent lg:block" aria-label="Scroll to about"><ArrowDown className="animate-bounce" /></a>
        </section>

        <section id="about" className="section-wrap border-y border-white/[0.06] bg-white/[0.015]">
          <div className="container-shell">
            <SectionHeading eyebrow="01 / ABOUT" title="Engineering with purpose." text="I’m a backend-focused software engineer with experience building APIs, microservices, integrations and event-driven systems. I enjoy making complex workflows dependable, observable and easier to scale." />
            <div className="grid gap-8 md:grid-cols-[1.2fr_.8fr]">
              <div className="space-y-5 text-slate-400 leading-8">
                <p>My experience spans financial platforms, payment and billing workflows, real-time reporting, serverless applications and cloud integrations. I work across the development lifecycle — understanding requirements, designing services, implementing APIs and improving performance.</p>
                <p>I’m interested in backend engineering opportunities and practical freelance projects where I can help teams build or improve reliable software.</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Problem solving', 'API design', 'Performance', 'Reliability', 'Collaboration'].map(x => <span key={x} className="rounded-full border border-line bg-panel px-3 py-1.5 text-xs text-slate-300">{x}</span>)}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="stat-card"><p className="stat-value">2021</p><p className="stat-label">BTech completed</p></div>
                <div className="stat-card"><p className="stat-value">Java</p><p className="stat-label">Backend language</p></div>
                <div className="stat-card"><p className="stat-value">Python</p><p className="stat-label">Backend language</p></div>
                <div className="stat-card"><p className="stat-value">APIs</p><p className="stat-label">Core focus</p></div>
              </div>
            </div>
            <p className="mt-7 text-xs text-slate-600">Education: BTech in Computer Engineering, DDIT (2021).</p>
          </div>
        </section>

        <section id="skills" className="section-wrap">
          <div className="container-shell">
            <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I work with." text="A selection of languages, frameworks and tools from my backend and cloud engineering experience. This list is editable — keep only skills you can confidently explain and demonstrate." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map(({ title, items, icon: Icon }) => <div className="content-card" key={title}>
                <div className="mb-5 inline-flex rounded-xl border border-accent/20 bg-accent/10 p-3 text-accent"><Icon size={21} /></div>
                <h3 className="mb-4 font-display text-lg font-semibold">{title}</h3>
                <div className="flex flex-wrap gap-2">{items.map(item => <span key={item} className="skill-chip">{item}</span>)}</div>
              </div>)}
            </div>
          </div>
        </section>

        <section id="projects" className="section-wrap border-y border-white/[0.06] bg-white/[0.015]">
          <div className="container-shell">
            <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects & impact." text="A few examples of backend systems and engineering work. Some details are intentionally high-level; add only information that is approved for public sharing." />
            <div className="grid gap-5 lg:grid-cols-2">
              {projects.map(project => <article key={project.number} className="project-card group">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-sm text-accent">{project.number} / CASE STUDY</span>
                  <ArrowUpRight className="text-slate-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" size={20} />
                </div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[.13em] text-mint">{project.category}</p>
                <h3 className="font-display text-2xl font-bold">{project.name}</h3>
                <p className="mt-4 leading-7 text-slate-400">{project.summary}</p>
                <div className="my-6 grid gap-2 sm:grid-cols-3">
                  {project.impact.map(item => <div key={item} className="rounded-xl border border-white/[0.06] bg-ink/60 p-3 text-xs leading-5 text-slate-300"><CheckCircle2 className="mb-2 text-mint" size={15} />{item}</div>)}
                </div>
                <p className="mb-4 text-sm leading-6 text-slate-500">{project.details}</p>
                <div className="flex flex-wrap gap-2">{project.stack.map(tag => <span key={tag} className="skill-chip">{tag}</span>)}</div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="experience" className="section-wrap">
          <div className="container-shell">
            <SectionHeading eyebrow="04 / EXPERIENCE" title="Where I've contributed." text="Professional experience across backend development, integrations and cloud-connected products." />
            <div className="relative ml-2 space-y-8 border-l border-line pl-8">
              {experience.map((item, i) => <div key={item.company} className="relative">
                <span className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full border-4 border-ink bg-accent shadow-[0_0_0_4px_rgba(139,156,255,.12)]" />
                <div className="content-card">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div><h3 className="font-display text-xl font-bold">{item.role}</h3><p className="mt-1 text-accent">{item.company}</p></div>
                    <span className="w-fit rounded-full border border-line px-3 py-1 text-xs text-slate-500">{item.period}</span>
                  </div>
                  <p className="mt-5 leading-7 text-slate-400">{item.description}</p>
                  <ul className="mt-4 space-y-2">{item.points.map(p => <li key={p} className="flex gap-3 text-sm leading-6 text-slate-400"><CheckCircle2 className="mt-1 shrink-0 text-mint" size={15} />{p}</li>)}</ul>
                </div>
              </div>)}
            </div>
          </div>
        </section>

        <section className="section-wrap border-y border-white/[0.06] bg-white/[0.015]">
          <div className="container-shell">
            <SectionHeading eyebrow="05 / HOW I HELP" title="From idea to dependable backend." text="For freelance and project-based work, I can contribute across the backend development lifecycle." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['API development', 'Design and build REST APIs and backend services.', Workflow],
                ['Integrations', 'Connect third-party platforms and internal systems.', Layers3],
                ['Automation', 'Build scripts and services to reduce manual workflows.', Terminal],
                ['Optimization', 'Investigate bottlenecks and improve performance.', Sparkles],
              ].map(([title, desc, Icon]) => <div className="content-card" key={title}><Icon className="mb-5 text-mint" size={23} /><h3 className="font-display text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p></div>)}
            </div>
          </div>
        </section>

        <section id="contact" className="section-wrap">
          <div className="container-shell">
            <div className="contact-panel">
              <p className="eyebrow">06 / CONTACT</p>
              <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-4xl font-bold tracking-tight sm:text-5xl">Have a project or opportunity?</h2>
              <p className="mx-auto mt-5 max-w-xl text-center leading-7 text-slate-400">I’m open to backend developer opportunities and freelance collaborations. Let’s talk about what you’re building.</p>
              <a className="primary-button mx-auto mt-8" href={`mailto:${profile.email}?subject=Let's%20connect`}> <Mail size={17} /> Get in touch <ArrowUpRight size={17} /></a>
              <div className="mt-9 flex flex-wrap justify-center gap-5 text-sm text-slate-400">
                <a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin className="mr-2 inline" size={16} />LinkedIn</a>
                <a className="hover:text-accent" href={profile.github} target="_blank" rel="noreferrer"><Github className="mr-2 inline" size={16} />GitHub</a>
                <a className="hover:text-accent" href={`mailto:${profile.email}`}><Mail className="mr-2 inline" size={16} />Email</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.07] py-7">
        <div className="container-shell flex flex-col items-center justify-between gap-3 text-xs text-slate-600 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.</p>
          <a href="#home" className="transition hover:text-accent">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
