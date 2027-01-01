import Image from "next/image";
import { personalData } from "@/utils/data/personal-data";
import { domains, experience, skillGroups, flagshipProjects, additionalDomains } from "@/utils/data/portfolio-profile";
import ContactForm from "./components/homepage/contact/contact-form";
import "./css/portfolio.css";

const External = ({ href, children, className }) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>
);

function SectionHeading({ label, title, description }) {
  return <header className="section-heading"><p className="eyebrow">{label}</p><h2>{title}</h2>{description && <p className="lede">{description}</p>}</header>;
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalData.name,
  url: "https://ramkrit.in",
  image: "https://ramkrit.in/ramkrit.png",
  jobTitle: "Senior Software Engineer",
  sameAs: [personalData.github, personalData.linkedIn],
  knowsAbout: [
    "Node.js", "NestJS", "TypeScript", "React.js", "Next.js",
    "Microservices", "Event-driven Architecture", "AWS", "Azure",
    "Generative AI", "AI Agents", "RAG", "Healthcare SaaS",
    "NHS workforce management", "Finance and ERP integration",
    "Automotive software", "Real-time logistics tracking",
  ],
};

export default function Home() {
  return (
    <div className="portfolio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
      <section id="about" className="hero-layout">
        <div>
          <p className="eyebrow"><span className="status-dot"/> Open to senior engineering opportunities</p>
          <h1>Ramkrit<span className="accent">.</span></h1>
          <p className="hero-title">Senior Software Engineer</p>
          <p className="hero-specialty">Backend systems · Full stack · Applied AI</p>
          <p className="hero-description">I build scalable SaaS platforms, event-driven microservices and AI-powered workflows that solve real business problems. From NHS healthcare SaaS to automotive commerce and financial automation, I bring deep backend engineering and end-to-end delivery.</p>
          <div className="actions"><a className="primary-button" href="#projects">Explore my work <span aria-hidden="true">↓</span></a><External className="secondary-button" href={personalData.resume}>View résumé</External></div>
          <div className="social-row"><External href={personalData.github}>GitHub</External><External href={personalData.linkedIn}>LinkedIn</External><a href={"mailto:" + personalData.email}>Email <span aria-hidden="true">↗</span></a></div>
        </div>
        <aside className="profile-panel" aria-label="Professional profile snapshot">
          <div className="profile-image"><Image src={personalData.profile} alt="Ramkrit" width={290} height={290} priority /></div>
          <div className="profile-info"><p className="eyebrow">Based in Delhi, India</p><h2>Engineering for scale.</h2><p>Open to India-wide and remote opportunities.</p></div>
          <div className="profile-stack"><span>Node.js</span><span>NestJS</span><span>TypeScript</span><span>React</span><span>AWS</span><span>AI agents</span></div>
        </aside>
      </section>
      <section aria-label="Engineering experience highlights" className="metrics">
        <div><strong>5+ years</strong><span>Professional engineering</span></div>
        <div><strong>4+ years</strong><span>Healthcare software experience</span></div>
        <div><strong>~90%</strong><span>Less manual accounting effort</span></div>
        <div><strong>6 channels</strong><span>Omnichannel delivery</span></div>
      </section>
      <section id="projects" className="page-section">
        <SectionHeading label="01 / Domain expertise" title="Industry expertise & selected projects" description="Production software across healthcare, finance, automotive and logistics, with applied AI as a cross-domain engineering capability."/>
        <nav aria-label="Jump to a domain" className="domain-nav">{domains.map(d => <a key={d.id} href={"#" + d.id}>{d.name} <span aria-hidden="true">↘</span></a>)}</nav>
        <div className="flagship-heading">
          <p className="eyebrow">Featured case studies</p>
          <h3>Two platforms. Real business outcomes.</h3>
        </div>
        <div className="flagship-grid">
          {flagshipProjects.map(project => (
            <article className="flagship-card" id={project.domainId} key={project.name}>
              <p className="eyebrow">{project.domain} · {project.subtitle}</p>
              <h4>{project.name}</h4>
              <div className="flagship-proof"><strong>{project.proof}</strong><span>{project.domainId === "healthcare" ? "4+ years of healthcare software experience" : "Manual accounting effort"}</span></div>
              <dl className="case-study-details">
                <div><dt>Business challenge</dt><dd>{project.context}</dd></div>
                <div><dt>My contribution</dt><dd>{project.summary}</dd></div>
                <div><dt>Architecture & integrations</dt><dd>{project.details}</dd></div>
              </dl>
              <div className="impact"><span>BUSINESS OUTCOME</span><p>{project.result}</p></div>
              <ul className="tag-list" aria-label="Technology stack">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="flagship-heading more-work">
          <p className="eyebrow">Selected projects</p>
          <h3>More systems I have built</h3>
        </div>
        <div className="domain-list">{additionalDomains.map(domain => (
          <section className="domain-section" id={domain.id} key={domain.id}>
            <div className="domain-title"><div><p className="eyebrow">{domain.subtitle}</p><h3>{domain.id === "healthcare-additional" ? "Healthcare & laboratory systems" : domain.name}</h3><p>{domain.description}</p></div></div>
            <div className="project-grid">{domain.projects.map(project => (
              <article className="project-card" key={project.name}>
                <h4>{project.name}</h4>
                {project.metric && <div className="project-metric">{project.metric}</div>}
                <p>{project.summary}</p>
                <p className="project-detail"><strong>Implementation: </strong>{project.details}</p>
                <div className="impact"><span>BUSINESS OUTCOME</span><p>{project.result}</p></div>
                <ul className="tag-list" aria-label="Technology stack">{project.tags.map(t => <li key={t}>{t}</li>)}</ul>
                {project.code && <External href={project.code} className="project-link">View project source</External>}
              </article>
            ))}</div>
          </section>
        ))}</div>
      </section>
      <section id="experience" className="page-section">
        <SectionHeading label="02 / Career" title="Professional experience" description="Ownership across both architecture and delivery, from legacy modernization to intelligent automation."/>
        <div className="timeline">{experience.map(job => <article className="timeline-entry" key={job.company}><div className="timeline-date"><span>{job.dates}</span><small>{job.location}</small></div><div><p className="eyebrow">{job.focus}</p><h3>{job.title}</h3><p className="company">{job.company}</p><ul>{job.bullets.map(b => <li key={b}>{b}</li>)}</ul></div></article>)}</div>
      </section>
      <section id="skills" className="page-section">
        <SectionHeading label="03 / Technical toolkit" title="Skills & technologies" description="A backend-first stack, with full-stack product delivery and practical LLM engineering."/>
        <div className="skills-grid">{skillGroups.map(g => <article className="skill-card" key={g.name}><h3>{g.name}</h3><ul className="tag-list">{g.values.map(v => <li key={v}>{v}</li>)}</ul></article>)}</div>
      </section>
      <section id="education" className="page-section">
        <SectionHeading label="04 / Learning" title="Education & certification"/>
        <div className="education-grid"><article className="skill-card"><p className="eyebrow">2025 – Present</p><h3>Master of Computer Applications</h3><p>Indira Gandhi National Open University (IGNOU)</p></article><article className="skill-card"><p className="eyebrow">2020 – 2023</p><h3>Bachelor of Computer Applications</h3><p>IGNOU · First Division</p></article><article className="skill-card"><p className="eyebrow">Udemy</p><h3>AI Engineer Core Track</h3><p>LLM Engineering, RAG, QLoRA &amp; Agents</p></article></div>
      </section>
      <section id="contact" className="page-section contact-section">
        <div><SectionHeading label="05 / Contact" title="Let's build something useful." description="I’m interested in senior backend, full-stack and applied AI engineering roles."/>
        <div className="contact-links"><a href={"mailto:" + personalData.email}>{personalData.email}</a><a href={"tel:" + personalData.phone.replace(/\s/g, "")}>{personalData.phone}</a><span>{personalData.address}</span></div>
        <div className="social-row"><External href={personalData.github}>GitHub</External><External href={personalData.linkedIn}>LinkedIn</External><External href={personalData.resume}>Résumé</External></div></div>
        <ContactForm/>
      </section>
    </div>
  );
}
