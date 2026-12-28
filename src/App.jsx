import './App.css'
import resumeData from './data/resumeData.json'

const { basics, meta, projects, skills, experience, certifications } = resumeData
const codeLinks = [
  { label: 'GitHub', url: 'https://github.com/Jordon-py' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/christopher-jordon-a369092b3' },
]
const validUrl = (url) => typeof url === 'string' && /^https:\/\//.test(url)

function App() {
  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <header className="site-header">
        <a className="wordmark" href="#top">CJ<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="eyebrow"><span className="availability-dot" /> Open to junior frontend & full-stack roles</div>
          <h1 id="hero-title">Hi, I'm <span>Christopher Jordon.</span></h1>
          <p className="role">React frontend & full-stack developer · Las Vegas, NV</p>
          <p className="intro">I turn ideas into useful applications. My work pairs approachable React interfaces with reliable APIs, clear data flows, and production deployments.</p>
          <div className="actions">
            <a className="primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
            <a className="secondary" href={`mailto:${meta.owner.contact.email}`}>Get in touch</a>
          </div>
          <div className="identity-links">
            {codeLinks.map(link => <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="section-heading"><p className="eyebrow">Selected work</p><h2 id="projects-title">Projects that ship.</h2><p>Live software and source code, not just tutorials.</p></div>
          <div className="projects">
            {projects.map((project, idx) => (
              <article className="project" key={project.name}>
                <div className="project-count">0{idx + 1} / Featured project</div>
                <div className="project-inner">
                  <div>
                    <h3>{project.name}</h3>
                    <p className="project-type">{project.type}</p>
                    <ul className="project-points">{project.impactBullets.slice(0,3).map(item => <li key={item}>{item}</li>)}</ul>
                    <div className="chips">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
                    <div className="project-actions">{project.links.filter(link => validUrl(link.url)).map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</div>
                  </div>
                  {project.screenshot && <figure className="project-image"><img src={project.screenshot} alt={project.screenshotAlt || `${project.name} screenshot`} loading="lazy" /></figure>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <div className="section-heading"><p className="eyebrow">What I use</p><h2 id="skills-title">Technical skills.</h2></div>
          <div className="skills">
            {['frontend','backend','data_ml','tooling'].map(key => <div className="skill-group" key={key}><h3>{skills[key].label}</h3><p>{skills[key].items.map(item => item.name).join(' · ')}</p></div>)}
          </div>
        </section>

        <section id="experience" className="section" aria-labelledby="experience-title">
          <div className="section-heading"><p className="eyebrow">Background</p><h2 id="experience-title">Experience & training.</h2></div>
          <div className="timeline">
            {experience.filter(entry => entry.company !== 'General Assembly').map(entry => <article key={entry.company}><h3>{entry.role}</h3><p className="muted">{entry.company} · {entry.location}</p><p>{entry.bullets[0]}</p></article>)}
            <article><h3>Full-Stack Software Engineering · General Assembly</h3><p className="muted">Software engineering immersive · 420+ hours · 2025</p><p>Hands-on React, JavaScript, Python, APIs, and full-stack application projects.</p></article>
            <article><h3>Cyber Security Bootcamp · UNLV</h3><p className="muted">2024</p><p>Security foundations and NIST CSF-aligned training.</p></article>
          </div>
          <div className="certifications">{certifications.filter(cert => validUrl(cert.url)).map(cert => <a key={cert.name} href={cert.url} target="_blank" rel="noopener noreferrer">{cert.name} ↗</a>)}</div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <p className="eyebrow">Let's build something useful</p>
          <h2 id="contact-title">Looking for a developer?</h2>
          <p>I'm interested in entry-level React and full-stack opportunities where I can contribute, learn, and ship.</p>
          <a className="primary" href={`mailto:${meta.owner.contact.email}`}>Email me <span aria-hidden="true">↗</span></a>
          <p className="contact-detail">{meta.owner.contact.email} · {meta.owner.contact.phone}</p>
        </section>
      </main>
      <footer>© 2026 {basics.name} · Built with React & Vite.</footer>
    </>
  )
}

export default App
