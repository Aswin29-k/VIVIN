import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const email = "vivinlenin.ociya2005@gmail.com";
const linkedin = "https://linkedin.com/in/vivin-lenin-a49a70387";
const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

const expertise = [
  "3D Part Modelling",
  "Mechanical Assembly Modelling",
  "Product Enclosure Design",
  "Mechanical Fixture Design",
  "Sheet Metal Design",
  "Exploded Assembly Views",
  "Engineering Drawings",
  "Product Visualization",
  "Component Detailing",
];

const projects = [
  {
    number: "01",
    title: "Mechanical Fixture Design",
    category: "MECHANICAL DESIGN & ASSEMBLY",
    summary:
      "A mechanical fixture assembly developed using 3D CAD modelling, incorporating a supporting base structure, vertical members and connecting mechanical components.",
    focus: [
      "Structural arrangement and component positioning",
      "Mechanical assembly development",
      "Supporting frame and connection details",
      "3D assembly visualization",
    ],
    images: [
      {
        src: assetUrl("projects/fixture-assembly.webp"),
        alt: "Isometric CAD assembly of a mechanical fixture with a supporting base and upright members",
      },
      {
        src: assetUrl("projects/fixture-detail.webp"),
        alt: "Alternate CAD view of the mechanical fixture assembly",
      },
      {
        src: assetUrl("projects/fixture-exploded.webp"),
        alt: "Exploded CAD view of mechanical fixture components",
      },
    ],
  },
  {
    number: "02",
    title: "Royal Tech Enclosure",
    category: "PRODUCT ENCLOSURE DESIGN",
    summary:
      "A compact enclosure concept developed with a defined external profile, internal housing geometry and detailed component features.",
    focus: [
      "Enclosure geometry and proportions",
      "Housing and component integration",
      "Surface detailing",
      "3D product modelling",
    ],
    images: [
      {
        src: assetUrl("projects/royal-tech-enclosure.webp"),
        alt: "CAD render of the Royal Tech compact enclosure with its modeled top panel and housing",
      },
    ],
  },
  {
    number: "03",
    title: "Slam Dunk Bin",
    category: "PRODUCT DESIGN",
    summary:
      "A basketball-themed dustbin turns throwing away waste into a fun shot at the basket. Its hoop and net encourage people to keep the area clean while adding a playful touch.",
    focus: [
      "Basketball-inspired product concept",
      "Hoop and net integration",
      "Encouraging responsible waste disposal",
      "Playful product styling",
    ],
    images: [
      {
        src: assetUrl("projects/hopper-main.webp"),
        alt: "CAD visualization of a basketball-themed dustbin with a hoop and net",
      },
      {
        src: assetUrl("projects/hopper-side.webp"),
        alt: "Alternate CAD view of the Slam Dunk Bin",
      },
    ],
  },
  {
    number: "04",
    title: "Table Tennis Racket Design",
    category: "CONSUMER PRODUCT DESIGN",
    summary:
      "A table tennis racket concept developed through 3D modelling, including the racket blade and handle geometry.",
    focus: [
      "Product shape development",
      "Blade and handle modelling",
      "Component proportions",
      "Product visualization",
    ],
    images: [
      {
        src: assetUrl("projects/racket-render.webp"),
        alt: "3D CAD visualization of a table tennis racket blade and handle",
      },
      {
        src: assetUrl("projects/racket-cad.webp"),
        alt: "CAD model view showing the racket blade and handle profile",
      },
    ],
  },
  {
    number: "05",
    title: "Piston and Crankshaft Assembly",
    category: "MECHANICAL COMPONENT DESIGN",
    summary:
      "A mechanical assembly representing piston and crankshaft components, developed to visualize the arrangement of multiple connected mechanical parts.",
    focus: [
      "Piston modelling",
      "Crankshaft geometry",
      "Connecting component arrangement",
      "Mechanical assembly visualization",
    ],
    images: [
      {
        src: assetUrl("projects/piston-crankshaft.webp"),
        alt: "Isometric CAD assembly showing multiple pistons connected to a crankshaft",
      },
      {
        src: assetUrl("projects/piston-drawing.webp"),
        alt: "Engineering drawing sheet for piston and crankshaft components",
      },
    ],
  },
  {
    number: "06",
    title: "Jaggery Grater",
    category: "MECHANICAL PRODUCT DESIGN",
    summary:
      "A mechanical jaggery grater safely shreds solid jaggery into fine, uniform pieces with minimal manual effort. Its compact, easy-to-clean design supports quick and consistent preparation.",
    focus: [
      "Safe shredding of solid jaggery",
      "Fine, uniform results with minimal effort",
      "Compact and easy-to-clean design",
      "Quick, consistent preparation",
    ],
    images: [
      {
        src: assetUrl("projects/sheet-metal-enclosure.webp"),
        alt: "CAD assembly view of a mechanical jaggery grater",
      },
    ],
  },
];

const software = [
  ["SolidWorks", "Intermediate"],
  ["AutoCAD", "Intermediate"],
  ["Fusion 360", "Basic"],
  ["ANSYS Workbench", "Basic"],
  ["Bambu Studio", "Intermediate"],
  ["RDWorks", "Intermediate"],
];

const experience = [
  {
    organization: "CARE AICET Idea Lab",
    role: "Mechanical Design & Product Development Intern",
    date: "Jun 2026 – Present",
    bullets: [
      "Develop CAD models, simulation outputs and technical documentation for prototype programs.",
      "Support mechanical design and testing for Mechanical Mobber, Kerb Cleaner and an Automatic Toothpaste Dispensing Brush.",
    ],
    tools: "SolidWorks · AutoCAD · RDWorks · Bambu Studio",
  },
  {
    organization: "TryCAE Industrial Engineering",
    role: "Mechanical Design Intern",
    date: "Jun 2025",
    bullets: [
      "Created 3D models of mechanical components and parts using SolidWorks.",
    ],
    tools: "SolidWorks",
  },
  {
    organization: "National Institute of Technology Tiruchirappalli",
    role: "Research Intern",
    date: "May – Aug 2024",
    bullets: [
      "Prepared materials and supported fabrication and experiments for PCM-integrated roofing tiles.",
      "Evaluated thermal performance of phase-change-material roofing tile prototypes.",
    ],
    tools: "Materials preparation · Fabrication · Experimental testing",
  },
];

const patents = [
  ["Smart Composite Table Tennis Racket", "Modified composite blade geometry for topspin training."],
  ["Mechanical Agricultural Weeder", "Star-anise-inspired biomimetic blade for improved weeding efficiency."],
  ["Pedal-Powered Watercraft", "Pedal-powered craft for collecting and removing floating waste."],
  ["Slam Dunk Bin", "Basketball-inspired bin encouraging proper waste disposal."],
];

const workflow = [
  "Individual component modelling",
  "Assembly creation and positioning",
  "Exploded views",
  "Orthographic views",
  "Isometric visualization",
  "Dimensioned engineering drawings",
  "Design detailing",
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="arrow-icon"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="Vivin Lenin O, home">
      <span className="brand-icon">VL</span>
      <span>VIVIN LENIN O<span className="brand-period">.</span></span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children && <div className="section-heading-note">{children}</div>}
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const [imageIndex, setImageIndex] = useState(0);
  const image = project.images[imageIndex];

  function showImage(offset) {
    setImageIndex((current) => (current + offset + project.images.length) % project.images.length);
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <article
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close project details">
          ×
        </button>
        <span className="eyebrow">PROJECT {project.number} / SELECTED WORK</span>
        <h2 id="modal-title">{project.title}</h2>
        <div className="modal-layout">
          <div className="modal-gallery">
            <img src={image.src} alt={image.alt} />
            {project.images.length > 1 && (
              <div className="gallery-controls">
                <button onClick={() => showImage(-1)} aria-label="Previous project image">←</button>
                <span>{String(imageIndex + 1).padStart(2, "0")} / {String(project.images.length).padStart(2, "0")}</span>
                <button onClick={() => showImage(1)} aria-label="Next project image">→</button>
              </div>
            )}
          </div>
          <div className="detail-list">
            <div className="detail-row">
              <h3>Category</h3>
              <p>{project.category}</p>
            </div>
            <div className="detail-row">
              <h3>Overview</h3>
              <p>{project.summary}</p>
            </div>
            <div className="detail-row">
              <h3>Design Focus</h3>
              <ul>
                {project.focus.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || !("IntersectionObserver" in window)
    ) {
      return undefined;
    }

    const sections = document.querySelectorAll("main > section");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    sections.forEach((section) => {
      section.classList.add("scroll-reveal");
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      sections.forEach((section) => {
        section.classList.remove("scroll-reveal", "is-visible");
      });
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="navbar container" aria-label="Main navigation">
          <BrandMark />
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span />
          </button>
          <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
            {[
              ["About", "#about"],
              ["Expertise", "#expertise"],
              ["Experience", "#experience"],
              ["Selected work", "#projects"],
              ["Tools", "#tools"],
              ["Certificates", "#certificates"],
            ].map(([label, href]) => (
              <a href={href} key={href} onClick={closeMenu}>{label}</a>
            ))}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Contact <ArrowIcon diagonal />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-grid container">
            <div className="hero-copy">
              <div className="availability"><span /> TIRUCHIRAPPALLI · TAMIL NADU · INDIA</div>
              <p className="hero-kicker">MECHANICAL DESIGN <span> / </span> 3D CAD MODELLING</p>
              <h1>Vivin Lenin <span>O</span></h1>
              <p className="hero-statement">
                Mechanical design <em>built for clarity, function and manufacture.</em>
              </p>
              <p className="hero-subtitle">Product Development <span>·</span> Engineering Visualization</p>
              <div className="hero-actions">
                <a className="button button-gold" href={assetUrl("vivin-lenin-o-resume.pdf")} download>
                  Download portfolio résumé <ArrowIcon diagonal />
                </a>
                <a className="button button-outline" href="#projects">
                  Explore design work <ArrowIcon />
                </a>
              </div>
              <div className="hero-contact">
                <a href={`mailto:${email}`}>{email}</a>
                <span className="contact-divider" />
                <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="visual-topline"><span>ASSEMBLY / CAD MODEL</span><span>05 — 06</span></div>
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <img
                className="hero-project-image"
                src={assetUrl("animated-inline-engine-piston-cycle.gif")}
                alt="Animated inline engine piston cycle"
              />
              <div className="visual-caption">
                <span className="caption-dot" />
                <span>PISTON & CRANKSHAFT ASSEMBLY</span>
              </div>
              <div className="visual-index">CAD / 05</div>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>DESIGN. DEVELOP. REFINE.</span>
            <a href="#about">SCROLL TO EXPLORE <span>↓</span></a>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="container intro-grid">
            <div className="intro-label"><span className="eyebrow">01 — PROFILE</span><span className="intro-line" /></div>
            <div className="intro-copy">
              <h2>Turning concepts into<br /><span>clear, functional models.</span></h2>
              <p>
                I am a Mechanical Engineering student with a strong interest in mechanical design,
                3D modelling, product development and engineering visualization. My design work
                focuses on converting concepts into detailed 3D models, developing mechanical
                assemblies, designing product enclosures and creating engineering drawings. I enjoy
                exploring practical design challenges and developing functional, manufacturable
                product concepts.
              </p>
              <a className="text-link" href="#projects">Explore selected design work <ArrowIcon diagonal /></a>
            </div>
            <div className="intro-stat">
              <span className="stat-number">3D</span>
              <span className="stat-caption">PARTS · ASSEMBLIES<br />& PRODUCT MODELS</span>
              <span className="stat-rule" />
              <span className="stat-number stat-number-small">CAD</span>
              <span className="stat-caption">DESIGN INTENT<br />MADE VISIBLE</span>
            </div>
          </div>
        </section>

        <section className="skills-section section-pad" id="expertise">
          <div className="container">
            <SectionHeading eyebrow="02 — DESIGN EXPERTISE" title="From components to assemblies">
              A practical design toolkit for shaping, detailing and communicating mechanical ideas.
            </SectionHeading>
            <div className="expertise-grid">
              {expertise.map((item, index) => (
                <article className="expertise-item" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item}</h3>
                  <ArrowIcon diagonal />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="container">
            <SectionHeading eyebrow="03 — SELECTED DESIGN WORK" title="CAD work, made tangible">
              Six examples of product and mechanical design. Supplied CAD renders are used for each project.
            </SectionHeading>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <button
                    className="project-image-button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`View ${project.title} project details`}
                  >
                    <div className="project-visual">
                      <div className="project-number">{project.number}<span> / 06</span></div>
                      <img
                        src={project.images[0].src}
                        alt={project.images[0].alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="visual-type">CAD MODEL · {String(project.images.length).padStart(2, "0")} VIEW{project.images.length === 1 ? "" : "S"}</span>
                    </div>
                  </button>
                  <div className="project-content">
                    <span className="project-type">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <button className="text-link project-link" onClick={() => setActiveProject(project)}>
                      View design focus <ArrowIcon diagonal />
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <div className="design-folder-links">
              <a
                className="button button-outline"
                href="https://drive.google.com/drive/folders/18sXl-cLWnMh6lISozg1Fn4GiCxkghHn6"
                target="_blank"
                rel="noreferrer"
              >
                View design portfolio <ArrowIcon diagonal />
              </a>
              <a
                className="button button-outline"
                href="https://drive.google.com/drive/folders/17PU2Yj3GF31zBW-gZH6aA7QvE7e9eNvt?usp=drive_link"
                target="_blank"
                rel="noreferrer"
              >
                View pattern folder <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </section>

        <section className="workflow-section section-pad" id="workflow">
          <div className="container workflow-grid">
            <div className="workflow-intro">
              <span className="eyebrow">04 — CAD MODELLING & TECHNICAL DRAWINGS</span>
              <h2>Communicating<br />design intent.</h2>
              <p>
                My CAD workflow moves from individual parts to clear assemblies and engineering
                views, with design detailing throughout.
              </p>
            </div>
            <div className="workflow-list">
              {workflow.map((step, index) => (
                <div className="workflow-row" key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                  <ArrowIcon diagonal />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="container">
            <SectionHeading eyebrow="EXPERIENCE" title="Design work in practice">
              Internships and research experience across product development, CAD and thermal materials.
            </SectionHeading>
            <div className="experience-list">
              {experience.map((item, index) => (
                <article className="experience-item" key={item.organization}>
                  <span className="experience-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="experience-main">
                    <div className="experience-title-row">
                      <div>
                        <h3>{item.organization}</h3>
                        <p className="experience-role">{item.role}</p>
                      </div>
                      <span className="experience-date">{item.date}</span>
                    </div>
                    <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                    <p className="experience-tools"><span>FOCUS</span>{item.tools}</p>
                  </div>
                  <ArrowIcon diagonal className="experience-arrow" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="innovation-section section-pad" id="innovations">
          <div className="container">
            <SectionHeading eyebrow="PATENTS" title="Designing practical ideas">
              Patent concepts spanning sports, agriculture, marine waste collection and public waste disposal.
            </SectionHeading>
            <div className="innovation-grid">
              {patents.map(([title, description], index) => (
                <article className="innovation-card" key={title}>
                  <div className="innovation-mark"><span>{String(index + 1).padStart(2, "0")} / PATENT</span><ArrowIcon diagonal /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="software-section section-pad" id="tools">
          <div className="container">
            <SectionHeading eyebrow="05 — SOFTWARE & TOOLS" title="The right tool for the task">
              Software experience across CAD, simulation and digital fabrication.
            </SectionHeading>
            <div className="software-table" role="table" aria-label="Software proficiency">
              <div className="software-row software-header" role="row">
                <span role="columnheader">SOFTWARE</span>
                <span role="columnheader">PROFICIENCY</span>
                <span aria-hidden="true">LEVEL</span>
              </div>
              {software.map(([name, level], index) => (
                <div className="software-row" role="row" key={name}>
                  <span className="software-name" role="cell"><span>{String(index + 1).padStart(2, "0")}</span>{name}</span>
                  <span className="software-level" role="cell">{level}</span>
                  <span className={`level-mark level-${level.toLowerCase()}`} aria-label={level}>
                    <i /><i /><i />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="certificate-section section-pad" id="certificates">
          <div className="container certificate-card">
            <div className="certificate-copy">
              <span className="eyebrow">06 — CERTIFICATES & CREDENTIALS</span>
              <h2>View my certificates</h2>
              <p>Open my Google Drive folder for certificate details and supporting documents.</p>
            </div>
            <a
              className="button button-gold certificate-link"
              href="https://drive.google.com/drive/folders/14sIKSSoQNNibdLR43FsXoWjRT4_EBlR2"
              target="_blank"
              rel="noreferrer"
            >
              Open certificate folder <ArrowIcon diagonal />
            </a>
          </div>
        </section>

        <section className="philosophy-section section-pad">
          <div className="container philosophy-inner">
            <span className="eyebrow">07 — DESIGN PHILOSOPHY</span>
            <h2>Design. Develop. <em>Refine.</em></h2>
            <p>
              I believe good mechanical design combines functionality, simplicity,
              manufacturability and visual clarity. My approach is to develop well-structured CAD
              models that communicate the design intent and support practical product development.
            </p>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">08 — CONTACT</span>
              <h2>Let’s talk<br /><em>design.</em></h2>
              <p>Vivin Lenin O.<br />Mechanical Design & Product Development</p>
              <div className="contact-details">
                <a href={`mailto:${email}`}><span>EMAIL</span>{email}<ArrowIcon diagonal /></a>
                <a href={linkedin} target="_blank" rel="noreferrer"><span>LINKEDIN</span>linkedin.com/in/vivin-lenin-a49a70387<ArrowIcon diagonal /></a>
                <div className="contact-location"><span>LOCATION</span>Tiruchirappalli, Tamil Nadu, India</div>
              </div>
            </div>
            <div className="contact-phone glass-card">
              <span className="eyebrow">CONTACT NUMBER</span>
              <h3>Call me directly</h3>
              <a href="tel:8072519015">8072519015 <ArrowIcon diagonal /></a>
              <p>Tap the number to call.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <BrandMark />
          <p>Mechanical Design · 3D CAD Modelling · Product Development</p>
          <div className="footer-links">
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
            <a href={`mailto:${email}`}>Email <ArrowIcon diagonal /></a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} VIVIN LENIN O. ALL RIGHTS RESERVED.</span>
          <a href="#home">BACK TO TOP ↑</a>
          <span>DESIGNED WITH INTENTION.</span>
        </div>
      </footer>
      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);

if (import.meta.hot) {
  import.meta.hot.dispose(() => root.unmount());
}
