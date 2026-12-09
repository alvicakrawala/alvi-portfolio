import { profile, skills } from './data/profile'
import { projects } from './data/projects'
import Navbar from './components/Navbar'
import SectionTitle from './components/SectionTitle'
import ProjectCard from './components/ProjectCard'

export default function App() {
  return <div>
    <Navbar />
    <main>
      <section className="hero container" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> OPEN TO LEARNING & OPPORTUNITIES</p>
          <h1>Hi, I'm <span>Alvi.</span><br />I explore technology<br />to solve problems.</h1>
          <p className="hero-text">{profile.role}. {profile.intro}</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <span>↘</span></a><a className="text-link" href="#contact">Get in touch ↗</a></div>
        </div>
        <div className="hero-art" aria-label="Decorative initials">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="initials">AF<span>.</span></div><div className="orbit-label">COMPUTER SCIENCE<br />· AI · SOFTWARE</div>
        </div>
        <div className="hero-foot"><span>BASED IN INDONESIA</span><span>SCROLL TO EXPLORE ↓</span><span>01 / 05</span></div>
      </section>

      <section className="section container" id="about">
        <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Curiosity drives my journey." description={profile.about} />
        <div className="about-note"><span>01</span><p>From chemical analysis and operational work to computer science, I enjoy learning how to approach problems with structure, evidence, and technology.</p></div>
      </section>

      <section className="section skills-section" id="skills"><div className="container">
        <SectionTitle eyebrow="WHAT I'M LEARNING" title="Skills & technologies" description="A growing toolkit built through coursework, practice, and personal projects." />
        <div className="skills-grid">{skills.map(group => <div className="skill-group" key={group.group}><h3>{group.group}</h3><div className="tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
      </div></section>

      <section className="section container" id="projects">
        <SectionTitle eyebrow="SELECTED WORK" title="Projects & experiments" description="A selection of academic and personal projects. Each project includes its source repository where available." />
        <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div>
      </section>

      <section className="section container" id="education">
        <SectionTitle eyebrow="LEARNING JOURNEY" title="Education" />
        <div className="timeline">
          <div><span className="timeline-date">CURRENT</span><h3>Universitas Cakrawala</h3><p>Computer Science · Bachelor's degree in progress</p><small>Focus areas: programming, web development, database systems, data structures, and software engineering.</small></div>
          <div><span className="timeline-date">2017 — 2021</span><h3>SMK Analis Kimia Tunas Harapan</h3><p>Chemical Analysis</p><small>Foundational training in analytical chemistry, laboratory methods, and testing procedures.</small></div>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="container contact-inner">
        <p className="eyebrow">HAVE A PROJECT OR AN IDEA?</p><h2>Let's connect<br />and learn together.</h2>
        <a className="button light-button" href={`mailto:${profile.email}`}>Email me ↗</a>
        <div className="contact-links"><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={`mailto:${profile.email}`}>Email ↗</a></div>
      </div></section>
    </main>
    <footer className="footer container"><span>© {new Date().getFullYear()} Muhammad Alvi Fatih</span><span>Designed & built with React + Vite</span><a href="#home">Back to top ↑</a></footer>
  </div>
}
