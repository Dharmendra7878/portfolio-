import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { animated, config, useSpring } from "@react-spring/web";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";

const OrbitalScene = lazy(() => import("./components/OrbitalScene.jsx"));
const baseUrl = import.meta.env.BASE_URL;

const navigation = [
  { label: "Projects", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

const projects = [
  {
    number: "01",
    category: "Consultancy · Web platform",
    name: "AdvikJourney",
    description: "A professional home for travel, business, and study consultancy in China — built to make the first client conversation easy.",
    tags: ["MERN", "WhatsApp", "Lead capture"],
    featured: true,
    art: "advik-preview",
    image: `${baseUrl}assets/projects/advikjourney-preview.jpeg`,
  },
  {
    number: "02",
    category: "E-commerce · Full stack",
    name: "Kishangarh Handmade",
    description: "An online shop for handmade luxury products, with a smooth path from browsing to secure checkout and order tracking.",
    tags: ["MERN", "Razorpay", "PayPal"],
    art: "handmade-preview",
    image: `${baseUrl}assets/projects/kishangarh-handmade-preview.jpeg`,
  },
  {
    number: "03",
    category: "Education · Interactive learning",
    name: "Japanese Language Learning",
    description: "A beginner-friendly learning space for Hiragana, Katakana, vocabulary, and JLPT N5 culture — with practice built in.",
    tags: ["Learning UX", "Quizzes", "Progress"],
    art: "japanese-art",
  },
];

const skillGroups = [
  {
    number: "01",
    type: "research",
    title: "AI & research",
    detail: "Research interests and methods",
    skills: ["Artificial intelligence", "LLM research", "Deep learning", "Machine learning", "NLP", "Image processing", "Data science", "Data fusion", "Big data", "Mathematics", "Problem solving"],
  },
  {
    number: "02",
    type: "automation",
    title: "AI systems & automation",
    detail: "From research to useful workflows",
    skills: ["Autonomous AI agents", "Generative AI", "n8n", "Prompt engineering", "Python", "Python scripting", "REST API pipelines", "Technical training", "Leadership"],
  },
  {
    number: "03",
    type: "frontend",
    title: "Frontend engineering",
    detail: "Interfaces for ideas and experiments",
    skills: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "Redux / Context API", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    number: "04",
    type: "backend",
    title: "Backend & databases",
    detail: "APIs, data, and application logic",
    skills: ["Node.js", "Express.js", "RESTful APIs", "MongoDB", "Mongoose", "NoSQL", "SQL", "DBMS", "CRUD", "DSA", "Networking", "Scalable system design", "Clean code practices"],
  },
  {
    number: "05",
    type: "visualization",
    title: "Visualization & motion",
    detail: "Communicating ideas through interaction",
    skills: ["Three.js", "GSAP", "Framer Motion", "Tableau", "Image processing", "Data visualization"],
  },
  {
    number: "06",
    type: "workflow",
    title: "Tools & workflow",
    detail: "Building, collaborating, and shipping",
    skills: ["Git", "GitHub", "Vite", "Vercel", "Netlify", "Render", "VS Code", "Excel"],
  },
];

const experience = [
  {
    date: "MAY — NOV 2026",
    type: "Applied AI · Automation",
    role: "Applied AI Research & Automation Associate",
    company: "Pathshala Classes",
    place: "Rajasthan, India",
    points: [
      "Managed technical operations for an education platform reaching 600,000+ subscribers and offline students.",
      "Researched LLMs and deployed AI agents with n8n and REST API pipelines to reduce repetitive work.",
      "Led AI training and built content-generation workflows for research and academic insight.",
    ],
  },
  {
    date: "SEP — DEC 2025",
    type: "Web development · Remote / China",
    role: "Web Developer",
    company: "AdvikJourney",
    place: "Travel & Business Consultancy",
    points: [
      "Architected and launched a consultancy website for travel, business, and study services in China.",
      "Connected WhatsApp chat and enquiry forms for fast, direct client conversations.",
    ],
  },
  {
    date: "JUL — AUG 2025",
    type: "Internship · Remote",
    role: "Web Development Intern",
    company: "Codec Technologies",
    place: "Google for Education Partner",
    points: [
      "Built complex web applications with the MERN stack during an AICTE & ICAC-approved virtual internship.",
      "Collaborated on live assignments and received an internship recognition certificate.",
    ],
  },
];

function LenisGsapSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return undefined;
    const update = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [lenis]);

  return null;
}

function GsapScrollEffects() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.to(".portrait-frame", {
        y: -32,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

    });

    return () => context.revert();
  }, [reduceMotion]);

  return null;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia("(min-width: 601px)").matches);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 601px)");
    const updateViewport = (event) => setIsDesktop(event.matches);
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Dharmendra Paroda, home" onClick={closeMenu}>
        <span className="brand-mark">DP</span>
        <span>Dharmendra Paroda</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="sr-only">Toggle navigation</span>
        <span />
        <span />
      </button>
      <AnimatePresence>
        {(menuOpen || isDesktop) && (
          <motion.nav
            className={`site-nav${menuOpen ? " is-open" : ""}`}
            id="primary-nav"
            aria-label="Main navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {navigation.map((item) => (
              <a href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function ProjectArt({ project }) {
  if (project.image) {
    return (
      <div className={`project-art project-image-art ${project.art}`}>
        <img src={project.image} alt={`${project.name} website preview`} loading="lazy" decoding="async" />
        <span className="project-preview-label">PROJECT PREVIEW <span aria-hidden="true">↗</span></span>
      </div>
    );
  }

  if (project.art === "handmade-art") {
    return (
      <div className={`project-art ${project.art}`} aria-hidden="true">
        <span className="handmade-label">KISHANGARH<br /><b>HANDMADE</b></span>
        <span className="pottery pottery-one" />
        <span className="pottery pottery-two" />
        <span className="pottery pottery-three" />
        <span className="art-sparkle sparkle-one">✳</span>
        <span className="art-sparkle sparkle-two">✳</span>
      </div>
    );
  }

  return (
    <div className={`project-art ${project.art}`} aria-hidden="true">
      <span className="japanese-sun" />
      <span className="japanese-kanji">あ</span>
      <span className="flashcard card-back">か　き　く</span>
      <span className="flashcard card-front">あ<br /><small>a · hiragana</small></span>
      <span className="art-label">はじめましょう</span>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [spring, api] = useSpring(() => ({
    transform: "translate3d(0,0,0) scale(1)",
    config: config.gentle,
  }));

  return (
    <animated.article
      className={`project-card${project.featured ? " project-featured" : ""}`}
      style={spring}
      onMouseEnter={() => api.start({ transform: "translate3d(0,-5px,0) scale(1.005)" })}
      onMouseLeave={() => api.start({ transform: "translate3d(0,0,0) scale(1)" })}
    >
      <ProjectArt project={project} />
      <div className="project-info">
        <div className="project-kicker">
          <span>{project.number}</span>
          <span>{project.category}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
      <span className="project-index" aria-hidden="true">0{index + 1}</span>
    </animated.article>
  );
}

function SkillGlyph({ type }) {
  const drawings = {
    research: (
      <>
        <circle cx="20" cy="20" r="4" />
        <circle cx="8" cy="10" r="2" />
        <circle cx="32" cy="10" r="2" />
        <circle cx="8" cy="30" r="2" />
        <circle cx="32" cy="30" r="2" />
        <path d="m10 11 7 6m6 0 7-6m-20 18 7-6m6 0 7 6" />
      </>
    ),
    automation: (
      <>
        <rect x="4" y="6" width="12" height="9" rx="2" />
        <rect x="24" y="25" width="12" height="9" rx="2" />
        <path d="M16 10h5a4 4 0 0 1 4 4v7m-5 0 5 5 5-5M8 18v6a4 4 0 0 0 4 4h8" />
      </>
    ),
    frontend: (
      <>
        <path d="m14 11-8 9 8 9m12-18 8 9-8 9m-4-22-5 26" />
      </>
    ),
    backend: (
      <>
        <ellipse cx="20" cy="9" rx="13" ry="5" />
        <path d="M7 9v9c0 3 6 5 13 5s13-2 13-5V9M7 18v9c0 3 6 5 13 5s13-2 13-5v-9" />
        <path d="M7 18c0 3 6 5 13 5s13-2 13-5" />
      </>
    ),
    visualization: (
      <>
        <ellipse cx="20" cy="20" rx="16" ry="7" transform="rotate(-32 20 20)" />
        <ellipse cx="20" cy="20" rx="16" ry="7" transform="rotate(32 20 20)" />
        <circle cx="20" cy="20" r="3" />
      </>
    ),
    workflow: (
      <>
        <rect x="4" y="7" width="11" height="10" rx="2" />
        <rect x="25" y="23" width="11" height="10" rx="2" />
        <path d="M15 12h6a4 4 0 0 1 4 4v7m-5-4 5 5 5-5M25 28h-6a4 4 0 0 1-4-4v-7" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {drawings[type]}
    </svg>
  );
}

function SectionHeading({ index, title, highlight, aside }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <p className="eyebrow">{index} — {title}</p>
        <h2>{highlight.before}<span>{highlight.emphasis}</span>{highlight.after}</h2>
      </div>
      {aside && <p className="section-aside">{aside}</p>}
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <motion.div
        className="hero-copy"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
        }}
      >
        <motion.p
          className="eyebrow"
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
        >
          <span className="status-dot" />           Applied AI Researcher · MERN Stack Developer · Rajasthan, India
        </motion.p>
        <motion.h1 variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}>
          Researching AI.<br />Building <span>useful</span><br />systems with it.
        </motion.h1>
        <motion.p
          className="hero-intro"
          variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
        >
          I’m Dharmendra, an applied AI researcher and MERN stack developer exploring artificial intelligence, deep learning, and data-driven systems — then building practical experiments around what I learn.
        </motion.p>
        <motion.div
          className="hero-actions"
          variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
        >
          <a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
          <a className="button button-quiet" href={`${baseUrl}assets/dharmendra-paroda-resume.pdf`} target="_blank" rel="noreferrer">
            View résumé <span aria-hidden="true">↗</span>
          </a>
        </motion.div>
        <motion.div
          className="hero-meta"
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        >
          <span>Currently exploring</span>
          <span className="meta-divider" />
          <span>LLMs, autonomous agents &amp; human-friendly software</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.97, x: 14 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<div className="canvas-fallback" />}>
          <OrbitalScene />
        </Suspense>
        <div className="portrait-frame">
          <div className="portrait-glow" />
          <img className="portrait" src={`${baseUrl}assets/dharmendra-portrait.webp`} alt="Portrait of Dharmendra Paroda" />
          <div className="portrait-caption"><span className="caption-line" />Curiosity, in progress.</div>
        </div>
        <motion.div className="floating-note note-top" animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
          <span className="note-icon">✳</span> Building with intent
        </motion.div>
        <motion.div className="floating-note note-bottom" animate={{ y: [0, 6, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}>
        <span className="note-pulse" /> Open to research collaboration
        </motion.div>
        <span className="visual-index" aria-hidden="true">01 / 04</span>
      </motion.div>
      <a className="scroll-cue" href="#work"><span />Scroll to explore</a>
    </section>
  );
}

function Work() {
  return (
    <section className="work-section section-wrap section-pad" id="work">
      <SectionHeading
        index="01"
        title="Selected projects"
        highlight={{ before: "Built to be ", emphasis: "useful.", after: "" }}
        aside="Full-stack projects built for learning, commerce, and cross-border collaboration."
      />
      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-shell"
            key={project.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectCard project={project} index={index} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-wrap section-pad" id="about">
      <motion.div
        className="about-top"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
      >
        <div>
          <p className="eyebrow">02 — A little about me</p>
          <h2>Research begins with<br /><span>curiosity.</span></h2>
        </div>
        <div className="about-copy">
          <p>I’m an applied AI researcher and MERN stack developer interested in how intelligent systems can turn complex information into useful tools. I enjoy exploring new methods, building experiments, and studying how they translate into practical workflows.</p>
          <p>My research interests include artificial intelligence, deep learning, natural language processing, machine learning, image processing, data fusion, and big data — especially where these fields can support learning.</p>
          <a className="text-link" href="mailto:dharmendraparoda4@gmail.com">Discuss a research idea <span aria-hidden="true">↗</span></a>
        </div>
      </motion.div>

      <motion.div
        className="skills-panel"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <div className="skills-heading">
          <div>
            <span className="eyebrow">Research &amp; engineering toolkit</span>
            <p className="skills-intro">Methods, technologies, and tools I use to explore questions and build working prototypes.</p>
          </div>
          <span className="mono-label">AREAS OF PRACTICE</span>
        </div>
        <div className="skill-cards">
          {skillGroups.map((group, index) => (
            <motion.article
              className="skill-card"
              key={group.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            >
              <div className={`skill-illustration skill-illustration-${group.type}`} aria-hidden="true">
                <SkillGlyph type={group.type} />
              </div>
              <div className="skill-card-heading">
                <span className="skill-number">{group.number}</span>
                <span className="skill-card-detail">{group.detail}</span>
              </div>
              <h3>{group.title}</h3>
              <div className="skill-chip-list">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
      <motion.div
        className="interests"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">Research interests</span>
        <div className="interest-list">
          {["Artificial intelligence", "Deep learning", "Natural language processing", "Machine learning", "Image processing", "Data fusion & big data"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section section-wrap section-pad" id="experience">
      <SectionHeading
        index="03"
        title="Research & engineering"
        highlight={{ before: "Exploring ideas. ", emphasis: "Building", after: " practical systems." }}
        aside="Applied AI research, automation, and full-stack projects have shaped how I investigate problems and test useful solutions."
      />
      <div className="timeline">
        {experience.map((item) => (
          <motion.article
            className="timeline-item"
            key={item.role}
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div className="timeline-date">{item.date}</div>
            <div className="timeline-marker" />
            <div className="timeline-content">
              <p className="timeline-type">{item.type}</p>
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company} <span>·</span> {item.place}</p>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education-section section-wrap">
      <motion.div
        className="education-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
      >
        <div><p className="eyebrow">04 — Education</p><h2>Grounded in<br /><span>the fundamentals.</span></h2></div>
        <div className="education-details">
          <div className="education-entry">
            <span className="education-year">2022 — 2025</span>
            <h3>Bachelor of Computer Applications (Hons.)</h3>
            <p>Maharshi Dayanand Saraswati University · Ajmer, Rajasthan</p>
            <span className="education-note">Coursework: DSA, image processing, networking, DBMS, data science, AI &amp; machine learning</span>
          </div>
          <div className="education-entry">
            <span className="education-year">2022</span>
            <h3>Higher Secondary Education · Science (PCM)</h3>
            <p>Govt. Sr. Sec. School Pisangan · Rajasthan</p>
            <span className="education-note">Physics · Chemistry · Mathematics</span>
          </div>
        </div>
      </motion.div>
      <motion.div
        className="certificates"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="eyebrow">Certificates &amp; recognition</span>
        <p>Artificial Intelligence &amp; Machine Learning <span>Intel</span> <b>·</b> Artificial Intelligence <span>YouthHub</span> <b>·</b> Frontend Development Internship <span>CodeAlpha</span> <b>·</b> Web Developer Internship <span>Codec Technologies</span></p>
      </motion.div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-wrap" id="contact">
      <motion.div
        className="contact-card"
        initial={{ opacity: 0, scale: 0.985 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <p className="eyebrow"><span className="status-dot" /> Have something interesting in mind?</p>
        <h2>Let’s make it<br /><span>real.</span></h2>
        <p className="contact-copy">I welcome conversations about applied AI, research questions, learning systems, and collaborations that turn ideas into useful experiments.</p>
        <a className="button button-primary contact-button" href="mailto:dharmendraparoda4@gmail.com">Discuss a research idea <span aria-hidden="true">↗</span></a>
        <div className="contact-links">
          <a href="mailto:dharmendraparoda4@gmail.com">dharmendraparoda4@gmail.com</a>
          <a href="tel:+917878471284">+91 78784 71284</a>
          <a href="https://github.com/Dharmendra7878" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/dharmendra-paroda-b58316314" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
        <span className="contact-decoration" aria-hidden="true">DP</span>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="brand" href="#home"><span className="brand-mark">DP</span><span>Dharmendra Paroda</span></a>
      <p>Designed with curiosity. <span>© {new Date().getFullYear()} Dharmendra Paroda</span></p>
      <a className="back-top" href="#home">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  const reduceMotion = useReducedMotion();
  const [isLoading, setIsLoading] = useState(true);
  const lenisOptions = useRef({
    autoRaf: false,
    smoothWheel: true,
    anchors: { offset: -78 },
  });

  useEffect(() => {
    let cancelled = false;
    let finished = false;
    let finishTimer;
    const minimumDuration = reduceMotion ? 250 : 1000;
    const startedAt = performance.now();

    function finishLoading() {
      if (cancelled || finished) return;
      finished = true;
      window.clearTimeout(finishTimer);
      setIsLoading(false);
    }

    const fallbackTimer = window.setTimeout(finishLoading, 4000);
    const images = [
      `${baseUrl}assets/dharmendra-portrait.webp`,
      `${baseUrl}assets/projects/advikjourney-preview.jpeg`,
      `${baseUrl}assets/projects/kishangarh-handmade-preview.jpeg`,
    ];
    const preloadImage = (source) => new Promise((resolve) => {
      const image = new window.Image();
      image.onload = resolve;
      image.onerror = () => {
        console.error(`Could not load portfolio image: ${source}`);
        resolve();
      };
      image.src = source;
      if (image.complete && image.naturalWidth > 0) resolve();
    });

    Promise.all(images.map(preloadImage)).then(() => {
      if (cancelled || finished) return;
      const remaining = Math.max(0, minimumDuration - (performance.now() - startedAt));
      finishTimer = window.setTimeout(finishLoading, remaining);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(finishTimer);
    };
  }, [reduceMotion]);

  return (
    <ReactLenis root options={lenisOptions.current}>
      <LenisGsapSync />
      <GsapScrollEffects />
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {isLoading && (
            <motion.div
              className="site-preloader"
              role="status"
              aria-label="Loading portfolio"
              initial={{ opacity: 1 }}
              exit={{ y: "-100%", transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
            >
              <div className="preloader-content">
                <motion.div
                  className="preloader-mark"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                >
                  DP
                  <span className="preloader-mark-orbit" />
                </motion.div>
                <p className="preloader-kicker">DHARMENDRA PARODA <span>·</span> 2026</p>
                <p className="preloader-title">Preparing ideas<br />in motion.</p>
                <div className="preloader-status">
                  <span>Loading portfolio</span>
                  <span className="preloader-dots" aria-hidden="true"><i /><i /><i /></span>
                </div>
                <div className="preloader-track" aria-hidden="true">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: reduceMotion ? 0.2 : 1.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div
          className={reduceMotion ? "app reduce-motion" : "app"}
          aria-hidden={isLoading}
          inert={isLoading}
        >
          <Header />
          <main>
            <Hero />
            <Work />
            <About />
            <Experience />
            <Education />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ReactLenis>
  );
}
