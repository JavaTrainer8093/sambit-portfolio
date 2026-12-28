import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Clock3,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import {
  capabilities,
  education,
  experience,
  genAiSteps,
  marqueeItems,
  milestones,
  navItems,
  profile,
  projectTabs,
  projectTech,
  skillGroups,
  stats,
} from './data.js';

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

const EASE = [0.16, 1, 0.3, 1];

const THEMES = [
  {
    id: 'aurora',
    label: 'Aurora',
    swatch: 'conic-gradient(from 210deg, #9b8cff, #5be7ee, #c9ff7a, #ff7eb6, #9b8cff)',
  },
  {
    id: 'sunset',
    label: 'Sunset',
    swatch: 'conic-gradient(from 210deg, #ff6b6b, #ffb347, #ffe37a, #b58cff, #ff6b6b)',
  },
  {
    id: 'prism',
    label: 'Prism',
    swatch: 'conic-gradient(from 210deg, #7b61ff, #ff6b9d, #ffb84d, #2dd4bf, #7b61ff)',
  },
  {
    id: 'lagoon',
    label: 'Lagoon',
    swatch: 'conic-gradient(from 210deg, #2dd4bf, #7dd3fc, #fde047, #5eead4, #2dd4bf)',
  },
];

function GithubMark({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.68, ease: EASE } },
};

function Reveal({ children, className = '', delay = 0, y = 20, amount = 0.18 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.68, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Magnetic({ children, className = '' }) {
  return <div className={`magnetic ${className}`}>{children}</div>;
}

function CountUp({ value, decimals = 0, suffix = '' }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-70px' });
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return undefined;
    }
    if (!inView) return undefined;
    const controls = animate(0, value, {
      duration: 1.7,
      ease: EASE,
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function SectionLabel({ number, children }) {
  return (
    <Reveal className="section-label" y={16}>
      <span>{number}</span>
      <i aria-hidden="true" />
      <span>{children}</span>
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Global motion bits                            */
/* -------------------------------------------------------------------------- */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* -------------------------------------------------------------------------- */
/*                                  Navigation                                */
/* -------------------------------------------------------------------------- */

function Header({ active, menuOpen, setMenuOpen, theme, onThemeChange }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}
      >
        <a
          href="#top"
          className="brand"
          aria-label="Sambit Kumar Baral — back to top"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">SB</span>
          <span className="brand-name">
            Sambit<span>.</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : ''}
            >
              <span>0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="theme-switch" role="group" aria-label="Color theme">
            {THEMES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`theme-dot ${theme === item.id ? 'is-active' : ''}`}
                aria-label={`Switch to ${item.label} theme`}
                aria-pressed={theme === item.id}
                title={`${item.label} theme`}
                onClick={() => onThemeChange(item.id)}
              >
                <span style={{ background: item.swatch }} />
              </button>
            ))}
          </div>
          <a href="#contact" className="header-cta">
            Let&apos;s talk
            <ArrowUpRight size={15} strokeWidth={2} />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu-inner">
              <span className="mobile-menu-label">Navigate</span>
              <nav aria-label="Mobile">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.18 + index * 0.07, ease: EASE }}
                  >
                    <span>0{index + 1}</span>
                    {item.label}
                    <ArrowUpRight size={22} />
                  </motion.a>
                ))}
              </nav>
              <motion.div
                className="mobile-menu-foot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.55 }}
              >
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight size={14} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Hero                                    */
/* -------------------------------------------------------------------------- */

function RotatingSeal() {
  return (
    <div className="rotating-seal" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path
            id="seal-path"
            d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
          />
        </defs>
        <text>
          <textPath href="#seal-path" startOffset="0%">
            JAVA · SPRING BOOT · REACT · GEN AI ·
          </textPath>
        </text>
      </svg>
      <span className="seal-center">
        <Sparkles size={20} strokeWidth={1.5} />
      </span>
    </div>
  );
}

function Portrait() {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <div className="portrait-frame">
      {photoOk ? (
        <img
          className="portrait-img"
          src="/profile.jpg"
          alt="Sambit Kumar Baral"
          onError={() => setPhotoOk(false)}
        />
      ) : (
        <div
          className="portrait-fallback"
          role="img"
          aria-label="Sambit Kumar Baral monogram placeholder"
        >
          <span className="fallback-orbit fallback-orbit-one" />
          <span className="fallback-orbit fallback-orbit-two" />
          <span className="fallback-initials">SB</span>
          <span className="fallback-name">Sambit Kumar Baral</span>
          <span className="fallback-role">Java · Spring · React · Gen AI</span>
        </div>
      )}
      <div className="portrait-shade" />
      <div className="portrait-caption">
        <span>Based in</span>
        <strong>Bengaluru, India</strong>
      </div>
    </div>
  );
}

function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
  };
  const line = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="hero" id="top">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />

      <div className="container hero-inner">
        <motion.div
          className="hero-copy"
          variants={container}
          initial={reduce ? false : 'hidden'}
          animate="show"
        >
          <motion.div className="hero-eyebrow" variants={fadeUp}>
            <span className="pulse-dot" />
            <span>Java Full Stack Developer</span>
            <i aria-hidden="true" />
            <span>Gen AI Enthusiast</span>
          </motion.div>

          <h1 className="hero-title" aria-label="Code that scales. Craft that connects.">
            <span className="title-line">
              <motion.span variants={line}>Code that</motion.span>
            </span>
            <span className="title-line">
              <motion.span variants={line}>
                <em>scales.</em>
              </motion.span>
            </span>
            <span className="title-line">
              <motion.span variants={line}>Craft that</motion.span>
            </span>
            <span className="title-line">
              <motion.span variants={line}>
                <em>connects.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p className="hero-lead" variants={fadeUp}>
            I&apos;m <strong>Sambit Kumar Baral</strong> — a full stack engineer with{' '}
            <strong>5.1+ years</strong> turning complex enterprise problems into fast, reliable
            products. From Spring Boot microservices to React interfaces and applied Gen AI.
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <Magnetic>
              <a href="#work" className="btn btn-primary">
                Explore my work
                <ArrowDown size={17} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/Sambit-Kumar-Baral-Resume.pdf"
                className="btn btn-outline"
                target="_blank"
                rel="noreferrer"
              >
                <ArrowDownToLine size={17} />
                Download résumé
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="hero-foot" variants={fadeUp}>
            <div className="hero-foot-item">
              <span className="hero-foot-label">Currently</span>
              <span className="hero-foot-value">Associate Consultant · Infosys</span>
            </div>
            <div className="hero-foot-rule" aria-hidden="true" />
            <div className="hero-foot-item">
              <span className="hero-foot-label">Recognition</span>
              <span className="hero-foot-value">Best Employee Award &apos;22</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduce ? false : { opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.16, ease: EASE }}
        >
          <div className="hero-visual-inner">
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-halo" aria-hidden="true">
              <span />
              <span />
            </div>

            <Portrait />

            <RotatingSeal />

            <motion.div
              className="float-card float-experience"
              animate={reduce ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="float-icon">
                <Zap size={17} />
              </span>
              <span>
                <strong>5.1+ years</strong>
                <small>Building for scale</small>
              </span>
            </motion.div>

            <motion.div
              className="float-card float-award"
              animate={reduce ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            >
              <span className="float-icon">
                <Award size={17} />
              </span>
              <span>
                <strong>Best Employee</strong>
                <small>2022 · Code quality</small>
              </span>
            </motion.div>

            <motion.div
              className="float-chip"
              animate={reduce ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            >
              <span>Java</span>
              <span>Spring</span>
              <span>React</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-cue"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.7 }}
      >
        <span className="scroll-cue-track" aria-hidden="true">
          <i />
        </span>
        Scroll to explore
      </motion.a>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Marquee                                   */
/* -------------------------------------------------------------------------- */

function TechMarquee() {
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-band">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    About                                   */
/* -------------------------------------------------------------------------- */

function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionLabel number="01">About</SectionLabel>

        <div className="about-head">
          <Reveal>
            <h2 className="section-title">
              Engineering depth.
              <br />
              <em>Product</em> mindset.
            </h2>
          </Reveal>

          <div className="about-copy">
            <Reveal delay={0.08}>
              <p className="about-lead">
                I&apos;m a results-driven Java Full Stack Engineer with{' '}
                <strong>5.1+ years</strong> of experience building scalable enterprise
                applications across <strong>banking, FinTech and IT services</strong>.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p>
                My toolkit spans Java, Spring Boot, microservices and React.js, with REST API
                design, Spring Security, Kafka, Redis and resilience patterns. I also bring
                hands-on experience with Generative AI, LLMs, RAG and prompt engineering to build
                AI-powered applications. I was recognised with the{' '}
                <strong>Best Employee Award (2022)</strong> for code quality and delivery.
              </p>
            </Reveal>
            <Reveal className="about-domains" delay={0.22}>
              <span>Banking</span>
              <span>FinTech</span>
              <span>IT Services</span>
              <span>Healthcare eCommerce</span>
            </Reveal>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <Reveal className="stat-card" key={stat.label} delay={index * 0.08}>
              <div className="stat-top">
                <span className="stat-index">0{index + 1}</span>
                <span className="stat-plus" aria-hidden="true">
                  ✦
                </span>
              </div>
              <div className="stat-value">
                <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </div>
              <p className="stat-label">{stat.label}</p>
              <span className="stat-detail">{stat.detail}</span>
            </Reveal>
          ))}
        </div>

        <div className="milestones-head">
          <Reveal>
            <span className="mini-label">Recognition &amp; milestones</span>
          </Reveal>
          <Reveal delay={0.08}>
            <span className="milestones-note">Proof that good work gets noticed.</span>
          </Reveal>
        </div>

        <div className="milestones-grid">
          {milestones.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal className="milestone-card" key={item.title} delay={index * 0.07}>
                <div className="milestone-top">
                  <span className="milestone-icon">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <span className="milestone-meta">{item.meta}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Experience                                 */
/* -------------------------------------------------------------------------- */

function Experience() {
  const reduce = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 62%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <section className="section experience" id="experience">
      <div className="container">
        <SectionLabel number="02">Experience</SectionLabel>

        <div className="exp-layout">
          <div className="exp-intro">
            <Reveal>
              <h2 className="section-title">
                A track record of
                <br />
                <em>shipping</em> what matters.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Five years across product companies and consulting teams, building backends,
                interfaces and cloud-native delivery pipelines that teams can rely on.
              </p>
            </Reveal>
            <Reveal className="exp-aside-card" delay={0.18}>
              <span className="aside-icon">
                <Terminal size={18} />
              </span>
              <span>
                <small>Currently</small>
                <strong>Associate Consultant · Infosys</strong>
              </span>
            </Reveal>
          </div>

          <div className="timeline" ref={timelineRef}>
            <div className="timeline-rail" aria-hidden="true">
              <motion.div
                className="timeline-fill"
                style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
              />
            </div>

            {experience.map((job, index) => (
              <motion.article
                key={job.company}
                className={`exp-card ${job.current ? 'is-current' : ''}`}
                initial={reduce ? false : { opacity: 0, x: 34 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.8, delay: index * 0.08, ease: EASE }}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <span className="exp-index" aria-hidden="true">
                  {job.index}
                </span>

                <div className="exp-top">
                  <span className="exp-period">{job.period}</span>
                  <span className="exp-loc">
                    <MapPin size={13} />
                    {job.location}
                  </span>
                </div>

                <div className="exp-role-row">
                  <h3>{job.role}</h3>
                  <span className="exp-company">{job.company}</span>
                </div>

                <p className="exp-summary">{job.summary}</p>

                <ul className="exp-points">
                  {job.points.map((point) => (
                    <li key={point}>
                      <span aria-hidden="true">↗</span>
                      <p>{point}</p>
                    </li>
                  ))}
                </ul>

                {job.current && (
                  <span className="current-pill">
                    <span className="pulse-dot" />
                    Current role
                  </span>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        <Reveal className="education-strip">
          <div className="education-main">
            <span className="education-icon">
              <GraduationCap size={22} />
            </span>
            <div>
              <span className="mini-label">Education</span>
              <strong>{education.degree}</strong>
              <span>{education.school}</span>
            </div>
          </div>
          <div className="education-meta">
            <span>{education.period}</span>
            <span>{education.score}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Work                                    */
/* -------------------------------------------------------------------------- */

function BrowserMock() {
  const orders = [
    { id: '#MC-4821', account: 'Northside Health', status: 'In fulfilment', tone: 'amber' },
    { id: '#MC-4820', account: 'Carewell Clinic', status: 'Shipped', tone: 'lime' },
    { id: '#MC-4819', account: 'Mercy Medical', status: 'Payment cleared', tone: 'blue' },
  ];

  return (
    <>
      <div className="browser" aria-hidden="true" data-cursor>
        <div className="browser-chrome">
          <div className="chrome-dots">
            <i />
            <i />
            <i />
          </div>
          <div className="browser-url">
            <span className="url-lock" />
            simone.health / order-console
          </div>
          <span className="browser-live">
            <span className="pulse-dot" />
            Live
          </span>
        </div>

        <div className="browser-body">
          <aside className="mock-sidebar">
            <div className="mock-logo">
              <span>M</span>
              <div>
                <strong>SIMONE</strong>
                <small>Order console</small>
              </div>
            </div>
            <div className="mock-nav">
              {['Overview', 'Catalog', 'Orders', 'Invoices', 'Returns'].map((item, index) => (
                <span key={item} className={index === 0 ? 'is-active' : ''}>
                  <i />
                  {item}
                </span>
              ))}
            </div>
            <div className="mock-sidebar-foot">
              <span className="mock-avatar">SB</span>
              <div>
                <strong>Ops team</strong>
                <small>Enterprise</small>
              </div>
            </div>
          </aside>

          <div className="mock-main">
            <div className="mock-top">
              <div>
                <small>ORDER CONSOLE</small>
                <h4>Good morning, team.</h4>
              </div>
              <span className="mock-date">Q3 · Live</span>
            </div>

            <div className="mock-stats">
              <div>
                <small>Orders in flight</small>
                <strong>1,284</strong>
                <span className="mock-up">↗ 12.4%</span>
              </div>
              <div>
                <small>On-time fulfilment</small>
                <strong>98.2%</strong>
                <span className="mock-up">↗ 1.8%</span>
              </div>
              <div>
                <small>Contract pricing</small>
                <strong>Active</strong>
                <span className="mock-neutral">Auto-applied</span>
              </div>
            </div>

            <div className="mock-row">
              <div className="mock-card mock-chart">
                <div className="mock-card-head">
                  <strong>Order volume</strong>
                  <span>Last 12 weeks</span>
                </div>
                <div className="bars">
                  {[38, 52, 46, 68, 58, 78, 72, 92, 64, 84, 76, 96].map((height, index) => (
                    <motion.span
                      key={index}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.85, delay: 0.2 + index * 0.045, ease: EASE }}
                    />
                  ))}
                </div>
                <div className="bars-axis">
                  <span>W1</span>
                  <span>W6</span>
                  <span>W12</span>
                </div>
              </div>

              <div className="mock-card mock-flow">
                <div className="mock-card-head">
                  <strong>Order flow</strong>
                  <span>Async</span>
                </div>
                <div className="flow-line">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="flow-steps">
                  <span>Cart</span>
                  <span>BFF</span>
                  <span>Bus</span>
                  <span>Done</span>
                </div>
                <div className="flow-note">
                  <span className="pulse-dot" />
                  Redis cache warm
                </div>
              </div>
            </div>

            <div className="mock-card mock-table">
              <div className="mock-card-head">
                <strong>Recent orders</strong>
                <span>View all →</span>
              </div>
              {orders.map((order) => (
                <div className="mock-table-row" key={order.id}>
                  <span className="order-id">{order.id}</span>
                  <span className="order-account">{order.account}</span>
                  <span className={`order-status tone-${order.tone}`}>{order.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="mock-disclaimer">
        Stylised concept of the order console · not the client UI.
      </p>
    </>
  );
}

function Work() {
  const [activeTab, setActiveTab] = useState(projectTabs[0].id);
  const tab = projectTabs.find((item) => item.id === activeTab) ?? projectTabs[0];
  const reduce = useReducedMotion();

  return (
    <section className="section work" id="work">
      <div className="container">
        <SectionLabel number="03">Selected work</SectionLabel>

        <div className="work-head">
          <Reveal>
            <span className="work-client">McKesson Medical-Surgical · B2B eCommerce</span>
            <h2 className="section-title">
              Simone, <em>re-engineered</em>
              <br />
              for scale.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="work-head-copy">
            <p>
              A healthcare eCommerce portal where every order, invoice and contract price moves
              through a resilient, cloud-native backbone.
            </p>
            <div className="work-head-tags">
              <span>Enterprise platform</span>
              <span>Healthcare</span>
              <span>B2B commerce</span>
            </div>
          </Reveal>
        </div>

        <div className="work-grid">
          <Reveal className="work-browser-col" y={36}>
            <BrowserMock />
          </Reveal>

          <Reveal className="work-detail-col" delay={0.14}>
            <div className="work-meta-row">
              <span className="status-chip">
                <span className="pulse-dot" />
                Featured project
              </span>
              <span className="work-role">BFF · Microservices · Payments</span>
            </div>

            <div className="tab-list" role="tablist" aria-label="Project details">
              {projectTabs.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={activeTab === item.id}
                    aria-controls="project-tab-panel"
                    className={activeTab === item.id ? 'is-active' : ''}
                    onClick={() => setActiveTab(item.id)}
                  >
                    <Icon size={15} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div
              className="tab-panel"
              id="project-tab-panel"
              role="tabpanel"
              aria-labelledby={`tab-${tab.id}`}
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab.id}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: EASE }}
                >
                  <span className="tab-kicker">{tab.kicker}</span>
                  <ul className="tab-points">
                    {tab.items.map((point) => (
                      <li key={point}>
                        <Check size={16} aria-hidden="true" />
                        <p>{point}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="work-quote">
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <p>
                One clean edge. 20+ downstream services. Built so the experience stays fast even
                when the system behind it is complex.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="tech-cloud" delay={0.05}>
          <span className="mini-label">Core stack</span>
          <div className="tech-cloud-tags">
            {projectTech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </Reveal>

        <div className="capabilities-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal className="capability-card" key={item.title} delay={index * 0.08}>
                <span className="capability-icon">
                  <Icon size={19} strokeWidth={1.7} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Toolkit                                   */
/* -------------------------------------------------------------------------- */

function SpotlightCard({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);

  const onMove = (event) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      className={`skill-card ${className}`}
      onMouseMove={onMove}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.article>
  );
}

function Toolkit() {
  return (
    <section className="section toolkit" id="toolkit">
      <div className="container">
        <SectionLabel number="04">Toolkit</SectionLabel>

        <div className="toolkit-head">
          <Reveal>
            <h2 className="section-title">
              Deep in the stack.
              <br />
              <em>Fluent</em> across it.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="toolkit-head-copy">
            <p>
              A practical toolkit for taking products from idea to production — from the first
              API contract to the dashboards that keep it healthy.
            </p>
          </Reveal>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <SpotlightCard
                key={group.title}
                className={group.wide ? 'skill-wide' : ''}
                delay={(index % 2) * 0.08}
              >
                <div className="skill-head">
                  <span className="skill-icon">
                    <Icon size={21} strokeWidth={1.6} />
                  </span>
                  <span className="skill-number">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.blurb}</p>
                <div className="tag-cloud">
                  {group.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        <Reveal className="genai-panel" y={36}>
          <div className="genai-copy">
            <span className="mini-label">
              <Sparkles size={14} />
              Applied Gen AI · Hands-on
            </span>
            <h3>
              From prompt to <em>grounded</em> answer.
            </h3>
            <p>
              I&apos;m building hands-on experience with LLM integration, retrieval-augmented
              generation and prompt engineering — bringing AI capabilities into Java-powered
              products.
            </p>
            <div className="genai-tags">
              <span>LangChain4j</span>
              <span>OpenAI API</span>
              <span>Claude API</span>
              <span>RAG</span>
              <span>Pinecone</span>
              <span>ChromaDB</span>
            </div>
          </div>

          <div className="genai-pipeline">
            <div className="pipeline-line" aria-hidden="true">
              <span />
            </div>
            {genAiSteps.map((step, index) => (
              <motion.div
                className="pipe-step"
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease: EASE }}
              >
                <span className="pipe-number">{step.number}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Contact                                   */
/* -------------------------------------------------------------------------- */

function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');
  const reduce = useReducedMotion();

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setTime('');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container contact-inner">
        <SectionLabel number="05">Contact</SectionLabel>

        <div className="contact-grid">
          <div className="contact-copy">
            <motion.h2
              className="contact-title"
              initial={reduce ? false : { opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              Have a hard problem?
              <br />
              <em>Let&apos;s make it simple.</em>
            </motion.h2>
            <Reveal delay={0.12}>
              <p>
                I&apos;m always happy to talk about enterprise engineering, applied Gen AI, or the
                next opportunity to build something dependable.
              </p>
            </Reveal>
            <Reveal className="contact-actions" delay={0.2}>
              <Magnetic>
                <a className="btn btn-primary btn-large" href={`mailto:${profile.email}`}>
                  Start a conversation
                  <Send size={17} />
                </a>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  className={`btn btn-outline btn-large ${copied ? 'is-copied' : ''}`}
                  onClick={copyEmail}
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? 'Email copied' : 'Copy email'}
                </button>
              </Magnetic>
            </Reveal>
            <Reveal className="contact-resume" delay={0.26}>
              <a href="/Sambit-Kumar-Baral-Resume.pdf" target="_blank" rel="noreferrer">
                Prefer the one-pager? Download my résumé
                <ArrowUpRight size={15} />
              </a>
            </Reveal>
          </div>

          <Reveal className="contact-card" delay={0.15}>
            <a href={`mailto:${profile.email}`} className="contact-row">
              <span className="contact-icon">
                <Mail size={18} />
              </span>
              <span className="contact-row-text">
                <small>Email</small>
                <strong>{profile.email}</strong>
              </span>
              <ArrowUpRight className="contact-arrow" size={17} />
            </a>

            <a href={profile.phoneHref} className="contact-row">
              <span className="contact-icon">
                <Phone size={18} />
              </span>
              <span className="contact-row-text">
                <small>Phone</small>
                <strong>{profile.phone}</strong>
              </span>
              <ArrowUpRight className="contact-arrow" size={17} />
            </a>

            <a
              href={profile.github}
              className="contact-row"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-icon">
                <GithubMark size={18} />
              </span>
              <span className="contact-row-text">
                <small>GitHub</small>
                <strong>@{profile.githubHandle}</strong>
              </span>
              <ArrowUpRight className="contact-arrow" size={17} />
            </a>

            <div className="contact-row is-static">
              <span className="contact-icon">
                <MapPin size={18} />
              </span>
              <span className="contact-row-text">
                <small>Location</small>
                <strong>{profile.location}</strong>
              </span>
            </div>

            <div className="contact-time">
              <span>
                <Clock3 size={14} />
                My local time
              </span>
              <strong>{time ? `${time} IST` : 'IST (UTC +5:30)'}</strong>
            </div>
          </Reveal>
        </div>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Sambit Kumar Baral. All rights reserved.</span>
          <span className="footer-mid">Built with React, Motion &amp; a lot of care.</span>
          <a href="#top">
            Back to top
            <ArrowUp size={14} />
          </a>
        </footer>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    App                                     */
/* -------------------------------------------------------------------------- */

export default function App() {
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('sb-theme');
      return THEMES.some((item) => item.id === saved) ? saved : 'aurora';
    } catch {
      return 'aurora';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('sb-theme', theme);
    } catch {
      /* Private mode can block storage; the chosen theme still applies for this visit. */
    }
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );

    const clearInHero = () => {
      if (window.scrollY < window.innerHeight * 0.55) setActive('');
    };

    sections.forEach((section) => observer.observe(section));
    clearInHero();
    window.addEventListener('scroll', clearInHero, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', clearInHero);
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      <div className="site">
        <Header
          active={active}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          theme={theme}
          onThemeChange={setTheme}
        />

        <main>
          <Hero />
          <TechMarquee />
          <About />
          <Experience />
          <Work />
          <Toolkit />
          <Contact />
        </main>
      </div>
    </>
  );
}
