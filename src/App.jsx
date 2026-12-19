import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Layers3, Gamepad2, Sparkles
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Voxelstrike",
    type: "3D BROWSER GAME",
    description: "A 3D browser-based tactical FPS featuring solo zombie waves and online PvP deathmatches, with room creation and team play.",
    tags: ["3D Web", "Game Development"],
    href: "https://istebits.github.io/voxelstrike/",
    featured: true
  },
  {
    number: "02",
    name: "Dooring Defense",
    type: "HARDWARE / SOFTWARE",
    description: "An automated system concept designed to warn users about potential dooring accidents using radar sensing.",
    tags: ["IoT", "Embedded Systems"],
    href: "https://github.com/abhinavraj-ar/Dooring_Defense"
  },
  {
    number: "03",
    name: "ISTE Website",
    type: "WEB DEVELOPMENT",
    description: "A web presence and team-section work for the ISTE student community.",
    tags: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/abhinavraj-ar/ISTE-home"
  },
  {
    number: "04",
    name: "EV.IO Game",
    type: "GAME / WEB",
    description: "A game-related web project exploring interactive browser experiences.",
    tags: ["TypeScript"],
    href: "https://github.com/abhinavraj-ar/EV.IO-Game"
  }
];

const skills = ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS", "Git", "Responsive Design"];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="grain" />
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={closeMenu}>AR<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[["About", "#about"], ["Work", "#work"], ["Skills", "#skills"], ["Contact", "#contact"]].map(([label, href]) =>
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          )}
          <a className="nav-cta" href="mailto:hello@abhinavraj.dev">Let's talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <Reveal><div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR CREATIVE PROJECTS</div></Reveal>
            <Reveal delay={0.08}>
              <h1>Building for<br /><span className="muted">the</span> <span className="outline-text">curious.</span></h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="hero-intro">I'm <strong>Abhinav Raj</strong> — a web developer interested in crafting thoughtful interfaces and interactive digital experiences.</p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="hero-actions">
                <a className="button button-light" href="#work">Explore my work <ArrowDownRight size={16} /></a>
                <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="hero-art-wrap">
            <div className="hero-art">
              <div className="art-top"><span>INTERACTIVE BY NATURE</span><span>001 — 026</span></div>
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="core-cube"><div className="cube-face face-front" /><div className="cube-face face-side" /><div className="cube-face face-top" /></div>
              <div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div>
              <div className="art-bottom"><span>DESIGN / DEVELOP / EXPLORE</span><span>SCROLL TO DISCOVER ↓</span></div>
            </div>
          </Reveal>
          <div className="hero-index">01 / INTRODUCTION</div>
        </section>

        <section className="marquee-band" aria-label="Areas of interest">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, i) => <span key={i}>WEB DEVELOPMENT <b>✳</b> CREATIVE CODING <b>✳</b> INTERACTIVE EXPERIENCES <b>✳</b> DIGITAL CRAFT <b>✳</b></span>)}
          </div>
        </section>

        <section className="content-section section-wrap about-section" id="about">
          <div className="section-label"><span>01</span> ABOUT</div>
          <div className="about-grid">
            <Reveal><h2>Curiosity<br />turned into<br /><em>creation.</em></h2></Reveal>
            <Reveal delay={0.12}>
              <div className="about-copy">
                <p className="large-copy">I enjoy bringing ideas to life through code — from clean, responsive interfaces to playful experiments on the web.</p>
                <p>My current toolkit includes React, JavaScript and Tailwind CSS. I'm especially interested in the space where development meets interaction, motion and visual storytelling.</p>
                <a className="inline-link" href="https://github.com/abhinavraj-ar" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={15} /></a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="content-section section-wrap work-section" id="work">
          <div className="section-heading">
            <div><div className="section-label"><span>02</span> SELECTED WORK</div><h2>Things I've <em>built.</em></h2></div>
            <p>A selection of projects, experiments and ideas<br className="desktop-only" /> brought to the browser.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <Reveal key={project.number} delay={index * 0.05}>
                <article className={project.featured ? "project-card featured" : "project-card"}>
                  <div className="project-visual">
                    <div className="visual-grid" />
                    {project.featured
                      ? <><img className="voxel-screenshot" src="./voxelstrike-gameplay.png" alt="Voxelstrike 3D first-person gameplay screenshot" /><span className="scene-caption">VOXELSTRIKE / TACTICAL FPS</span></>
                      : <div className="project-symbol">{project.number === "02" ? <Layers3 /> : project.number === "03" ? <Code2 /> : <Gamepad2 />}</div>}
                    <span className="visual-number">{project.number}</span>
                  </div>
                  <div className="project-info">
                    <div className="project-meta"><span>{project.type}</span><span>{project.tags.join(" / ")}</span></div>
                    <div className="project-title-row"><h3>{project.name}</h3>{project.href ? <a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name}`}><ArrowUpRight /></a> : <span className="soon-link">ADD LIVE LINK <ArrowUpRight size={15} /></span>}</div>
                    <p>{project.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="gameplay-preview">
            <div className="gameplay-heading"><span>VOXELSTRIKE / GAMEPLAY CAPTURE</span><a href="https://istebits.github.io/voxelstrike/" target="_blank" rel="noreferrer">PLAY THE GAME <ArrowUpRight size={14} /></a></div>
            <video controls playsInline preload="metadata" poster="/voxelstrike-gameplay.webp">
              <source src="./voxelstrike-gameplay.mp4" type="video/mp4" />
              Your browser does not support the video element.
            </video>
            <p>Watch a short gameplay capture, or open the live browser game.</p>
          </div>
          <p className="project-note">More projects and details can be added as your portfolio grows.</p>
        </section>

        <section className="content-section section-wrap skills-section" id="skills">
          <div className="section-label"><span>03</span> TOOLKIT</div>
          <div className="skills-grid">
            <Reveal><h2>Tools for<br /><em>making things.</em></h2></Reveal>
            <Reveal delay={0.1}>
              <p className="skills-intro">A growing set of tools I use to turn ideas into useful, engaging web experiences.</p>
              <div className="skill-cloud">{skills.map((skill, i) => <span key={skill}><small>0{i + 1}</small>{skill}</span>)}</div>
            </Reveal>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="section-label"><span>04</span> CONTACT</div>
          <Reveal><h2>Have an idea?<br /><em>Let's make it real.</em></h2></Reveal>
          <div className="contact-bottom">
            <a className="email-link" href="mailto:abhinavraj049@gmail.com">abhinavraj049@gmail.com <ArrowUpRight /></a>
            <div className="social-links">
              <a href="https://github.com/abhinavraj-ar" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
              <a href="https://www.linkedin.com/in/abhinav-ar-raj/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="wordmark" href="#home">AR<span>.</span></a>
        <span>DESIGNED & BUILT BY ABHINAV RAJ</span>
        <a href="#home">BACK TO TOP ↑</a>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}

export default App;
