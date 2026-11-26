import React, { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, BrainCircuit, Cloud, Terminal, ExternalLink,
  GraduationCap, BriefcaseBusiness, Sparkles, ChevronRight
} from "lucide-react";

const profile = {
  name: "Shiva Teja",
  initials: "ST",
  role: "Computer Science Student · Aspiring Software Developer",
  location: "India",
  email: "YOUR_EMAIL@example.com",
  github: "https://github.com/YOUR_GITHUB",
  linkedin: "https://www.linkedin.com/in/YOUR_LINKEDIN"
};

const skills = [
  { title: "Programming", items: ["Java", "Python", "C", "SQL"], icon: Code2 },
  { title: "Web & Backend", items: ["React", "HTML", "CSS", "JavaScript", "FastAPI", "REST APIs"], icon: Terminal },
  { title: "AI & Machine Learning", items: ["Machine Learning", "Deep Learning", "LangChain", "LangGraph", "RAG"], icon: BrainCircuit },
  { title: "Data & Tools", items: ["MySQL", "ChromaDB", "Ollama", "Docker", "Git", "GitHub"], icon: Database },
  { title: "Cloud Fundamentals", items: ["Cloud Computing", "AWS Fundamentals", "Infrastructure Concepts"], icon: Cloud }
];

const projects = [
  {
    number: "01",
    name: "API Gateway & Rate Limiting System",
    category: "BACKEND · SYSTEM DESIGN",
    description: "A backend gateway concept for routing API requests and controlling traffic with rate limits. Explores shared rate-limit state, Redis-backed counters and safe handling of concurrent requests.",
    stack: ["Python", "FastAPI", "Redis", "REST APIs", "Docker"],
    outcome: "API traffic control, request validation and concurrency concepts",
    github: "",
    demo: ""
  },
  {
    number: "02",
    name: "Online Bidding Platform",
    category: "FULL-STACK DEVELOPMENT",
    description: "A web application for online bidding, with backend APIs and database workflows. Focuses on validating bids and handling simultaneous valid requests without inconsistent updates.",
    stack: ["React", "FastAPI", "REST APIs", "SQL", "Concurrency"],
    outcome: "Bid validation and safe transaction handling",
    github: "",
    demo: ""
  },
  {
    number: "03",
    name: "AI Interview Intelligence Platform",
    category: "FULL-STACK · AI-ASSISTED INTERVIEW ANALYTICS",
    description: "A full-stack interview analysis platform with webcam session monitoring and a React dashboard for visualizing candidate behavior signals such as facial emotion, voice stress and environment. The FastAPI backend simulates real-time analysis and data pipelines, with downloadable interview reports.",
    stack: ["React", "FastAPI", "Python", "JavaScript", "jsPDF"],
    outcome: "Interview session monitoring, analytics dashboard and PDF reports",
    github: "",
    demo: ""
  },
  {
    number: "04",
    name: "GitHub Profile Analyzer",
    category: "JAVA · API INTEGRATION",
    description: "A Java application that uses the GitHub REST API to retrieve a public GitHub profile and repository information. The planned report includes profile details, followers, public repositories, repository stars, language usage and basic repository statistics.",
    stack: ["Java 17", "Maven", "GitHub REST API", "Java HttpClient", "Gson"],
    outcome: "Practice with REST API integration, JSON parsing and object-oriented design",
    github: "",
    demo: ""
  },
  {
    number: "05",
    name: "Conversational AI Agent",
    category: "GENERATIVE AI · RAG",
    description: "A multi-turn conversational agent that combines retrieval-augmented generation with a ReAct-style agent workflow to answer questions using a knowledge base.",
    stack: ["Python", "LangGraph", "LangChain", "Ollama", "ChromaDB"],
    outcome: "Context-aware retrieval and multi-turn interaction",
    github: "",
    demo: ""
  }
];

const experience = [
  {
    role: "Remote Intern",
    org: "Algonive",
    detail: "Worked on a movie recommendation project using machine learning.",
    period: "Add internship dates"
  }
];

function SectionHeading({ eyebrow, title, intro }) {
  return <div className="section-heading">
    <div className="eyebrow"><span />{eyebrow}</div>
    <h2>{title}</h2>
    {intro && <p>{intro}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]];

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span>SHIVA TEJA</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> OPEN TO INTERNSHIPS & ENTRY-LEVEL ROLES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Shiva Teja<span className="accent">.</span></h1>
            <h2>Building useful things with <span>code</span><br className="desktop-break"/> and curiosity.</h2>
            <p className="hero-description">I'm a Computer Science student interested in software development, backend engineering and AI-powered applications. I enjoy turning concepts into practical projects and learning how systems work end to end.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="#contact">Get in touch <Mail size={16}/></a>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={12}/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={12}/></a>
              <span className="social-location">BASED IN {profile.location.toUpperCase()}</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="profile-card">
              <div className="card-top"><span>DEVELOPER PROFILE</span><span className="live-dot" /></div>
              <div className="avatar">{profile.initials}</div>
              <div className="profile-name">{profile.name}</div>
              <div className="profile-role">SOFTWARE · AI/ML · BACKEND</div>
              <div className="card-divider" />
              <div className="code-line"><span className="code-purple">const</span> developer = <span className="code-green">"curious"</span>;</div>
              <div className="code-line"><span className="code-purple">while</span> (learning) {"{"}</div>
              <div className="code-line indent">build(); <span className="code-muted">// repeat</span></div>
              <div className="code-line">{"}"}</div>
              <div className="profile-tags"><span>JAVA</span><span>PYTHON</span><span>REACT</span><span>RAG</span></div>
            </div>
            <div className="floating-note note-top"><Sparkles size={14}/> Always learning</div>
            <div className="floating-note note-bottom"><Code2 size={15}/> Turning ideas into code</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title={<>A developer mindset.<br/><span className="muted-title">A continuous-learning attitude.</span></>} />
          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">I’m pursuing a <strong>B.Tech in Computer Science and Engineering</strong> at GITAM University.</p>
              <p>My interests span software development, data structures and algorithms, backend systems, cloud fundamentals and applied AI. Through academic and personal projects, I’ve explored building web applications, working with APIs, training predictive models and creating retrieval-based conversational systems.</p>
              <p>I’m currently looking for opportunities where I can contribute, learn from experienced engineers and grow into a dependable software developer.</p>
            </div>
            <div className="about-facts">
              <div className="fact"><GraduationCap/><div><span>EDUCATION</span><strong>B.Tech · Computer Science & Engineering</strong><small>GITAM University</small></div></div>
              <div className="fact"><BriefcaseBusiness/><div><span>CAREER FOCUS</span><strong>Internships & Graduate Roles</strong><small>Software development · Backend · AI/ML</small></div></div>
              <div className="fact"><Sparkles/><div><span>WORKING STYLE</span><strong>Curious, practical, collaborative</strong><small>Learn · Build · Improve</small></div></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title={<>Technologies I work with<span className="accent">.</span></>} intro="A growing toolkit across programming, web development, data and AI. Skills reflect technologies explored through coursework and projects."/>
          <div className="skills-grid">
            {skills.map(({title, items, icon: Icon}, i) => <article className="skill-card" key={title}>
              <div className="skill-card-head"><span className="skill-icon"><Icon size={19}/></span><span className="skill-index">0{i+1}</span></div>
              <h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title={<>Projects that turn ideas<br/><span className="muted-title">into working concepts.</span></>} intro="A selection of academic, internship and development work. Open the project repositories below after adding your actual GitHub URLs."/>
          <div className="projects-list">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-content">
                <div className="project-category">{project.category}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                <div className="project-outcome"><span>FOCUS</span>{project.outcome}</div>
              </div>
              <div className="project-links">
                {project.github ? <a href={project.github} target="_blank" rel="noreferrer">Source <Github size={15}/></a> : <span className="link-placeholder">Add GitHub URL</span>}
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14}/></a>}
              </div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHeading eyebrow="04 / EXPERIENCE" title={<>Learning by doing<span className="accent">.</span></>} intro="Internship experience and practical learning."/>
          <div className="experience-card">
            <div className="experience-icon"><BriefcaseBusiness size={21}/></div>
            <div className="experience-body">
              {experience.map(item => <div key={item.org}>
                <div className="experience-meta"><span>{item.org}</span><span>{item.period}</span></div>
                <h3>{item.role}</h3><p>{item.detail}</p>
              </div>)}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <SectionHeading eyebrow="05 / CONTACT" title={<>Have a role or idea<br/>in mind<span className="accent">?</span></>} intro="I'm open to internship opportunities and entry-level software development roles. Let's connect."/>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>Say hello <Mail size={17}/></a>
              <a className="button button-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={17}/></a>
            </div>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Mail size={16}/>{profile.email}</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub <ArrowUpRight size={13}/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn <ArrowUpRight size={13}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SHIVA TEJA</span></a>
        <span>Designed & built with care.</span>
        <a href="#home" className="back-top">BACK TO TOP <ChevronRight size={14}/></a>
        <small>© {new Date().getFullYear()} Shiva Teja</small>
      </footer>
    </div>
  );
}

export default App;
