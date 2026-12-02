import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  MoveUpRight,
  PhoneCall,
  X,
} from "lucide-react";
import { projects } from "@/lib/projects";
import ThemeToggle from "@/components/ThemeToggle";
import SideReadingProgress from "@/components/SideReadingProgress";
import {
  SiDotnet,
  SiExpress,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  type IconType,
} from "react-icons/si";
import { FaFileExcel, FaJava } from "react-icons/fa";

const github = "https://github.com/adonias-yalew";
const linkedin = "https://www.linkedin.com/in/adonias-yalew-4269312a8/";
const email = "adoniasyalew69@gmail.com";
const phone = "+251-941-99-99-83";
const credentials = [
  {
    title: "Hack into Bright Ethiopia",
    subtitle: "Hackathon participation · 2024",
    image: "/certificates/Hack into Bright Ethiopia 2024 Hackathon.jpg",
    number: "01",
  },
  {
    title: "Professional Foundations",
    subtitle: "ALX · Certificate",
    image: "/certificates/ALX Professional Foundations Certificate.png",
    number: "02",
  },
  {
    title: "Freelance Workers Training",
    subtitle: "Ethiopia Tech · NTF V · 2024",
    image: "/certificates/Ethiopia Tech Freelance Workers Training.jpg",
    number: "03",
  },
  {
    title: "Programming Fundamentals",
    subtitle: "Udacity · Nanodegree",
    image: "/certificates/Programming Fundamentals Nanodegree.jpg",
    number: "04",
  },
  {
    title: "Artificial Intelligence Fundamentals",
    subtitle: "Udacity · Nanodegree",
    image: "/certificates/Artificial Intelligence Fundamentals Nanodegree.jpg",
    number: "05",
  },
  {
    title: "Android Developer Fundamentals",
    subtitle: "Udacity · Nanodegree",
    image: "/certificates/Android Developer Fundamentals Nanodegree.jpg",
    number: "06",
  },
  {
    title: "Data Analysis Fundamentals",
    subtitle: "Udacity · Nanodegree",
    image: "/certificates/Data Analysis Fundamentals Nanodegree.jpg",
    number: "07",
  },
];
const chapters = [
  ["about", "Experience"],
  ["projects", "Selected work"],
  ["toolkit", "Toolkit"],
  ["credentials", "Credentials"],
  ["contact", "Say hello"],
];
const skillRows: {
  number: string;
  name: string;
  items: string;
  logos: { name: string; icon: IconType }[];
}[] = [
  {
    number: "01",
    name: "LANGUAGES",
    items: "JavaScript · TypeScript · Java · C# · SQL",
    logos: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Java", icon: FaJava },
      { name: "C#", icon: SiDotnet },
    ],
  },
  {
    number: "02",
    name: "FRONTEND",
    items: "React · Next.js · Tailwind CSS · Vite",
    logos: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Vite", icon: SiVite },
    ],
  },
  {
    number: "03",
    name: "BACKEND",
    items: "Node.js · Express · REST APIs",
    logos: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
    ],
  },
  {
    number: "04",
    name: "DATA",
    items: "PostgreSQL · MongoDB · MySQL · Supabase",
    logos: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "Supabase", icon: SiSupabase },
    ],
  },
  {
    number: "05",
    name: "SYSTEMS THINKING",
    items: "Role-based workflows · API design · Data modeling",
    logos: [],
  },
  {
    number: "06",
    name: "TOOLS & DELIVERY",
    items: "Git · GitHub · Vercel · Excel export",
    logos: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Vercel", icon: SiVercel },
      { name: "Excel", icon: FaFileExcel },
    ],
  },
];

export default function Home() {
  const [active, setActive] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [intro, setIntro] = useState(false);
  const [progress, setProgress] = useState(0);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [scrollProgress, setScrollProgress] = useState(0);
  const featured = [
    projects.find((p) => p.slug === "scholar-academy"),
    projects.find((p) => p.slug === "haymanote"),
    projects.find((p) => p.slug === "clinic-booking"),
    projects.find((p) => p.slug === "mela-solutions"),
    projects.find((p) => p.slug === "developer-gazette"),
    projects.find((p) => p.slug === "addis-tesfa"),
    projects.find((p) => p.slug === "tourism-booking"),
  ].filter((project) => project !== undefined);

  useEffect(() => {
    if (!sessionStorage.getItem("adoni-intro-seen")) {
      setIntro(true);
      const start = performance.now();
      let frame = 0;
      const tick = (now: number) => {
        const next = Math.min(100, Math.round(((now - start) / 1450) * 100));
        setProgress(next);
        if (next < 100) frame = requestAnimationFrame(tick);
        else
          window.setTimeout(() => {
            setIntro(false);
            sessionStorage.setItem("adoni-intro-seen", "1");
          }, 220);
      };
      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  useEffect(() => {
    const sections = chapters
      .map(([id]) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-28% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((node) => revealObserver.observe(node));
    const measure = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(range > 0 ? (window.scrollY / range) * 100 : 0);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      revealObserver.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <>
      {intro && (
        <div className="intro-loader" aria-label="Loading Adoni’s portfolio">
          <div className="loader-top">
            <span>ADONIAS YALEW</span>
            <span>ISSUE Nº 01 / NOV 2026</span>
          </div>
          <div className="loader-name">
            ADONI<span>.</span>
          </div>
          <div className="loader-bottom">
            <span>THOUGHTFULLY BUILT, STILL IN PROGRESS</span>
            <div className="loader-track">
              <i style={{ width: `${progress}%` }} />
            </div>
            <b>{String(progress).padStart(2, "0")}%</b>
          </div>
        </div>
      )}
      <div className="scroll-meter" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      <SideReadingProgress />
      <main className="journal dark-journal">
        <header className="site-nav">
          <a className="wordmark" href="#cover" aria-label="Adoni, back to top">
            <span className="wordmark-mark">
              A<span>.</span>
            </span>
            <span className="wordmark-caption">ADONIAS YALEW</span>
          </a>
          <div className="nav-status">
            <span /> OPEN TO WHAT’S NEXT
          </div>
          <ThemeToggle />
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav
            className={menuOpen ? "nav-links is-open" : "nav-links"}
            aria-label="Main navigation"
          >
            {chapters
              .filter(([id]) => id !== "about")
              .map(([id, label]) => {
                const sectionNumber = String(
                  chapters.findIndex(([chapterId]) => chapterId === id) + 1,
                ).padStart(2, "0");
                return (
              <a
                key={id}
                className={active === id ? "nav-link active" : "nav-link"}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>{sectionNumber}</span>
                {label}
              </a>
                );
              })}
            <a className="nav-resume" href="/Adonias_Yalew_Resume.pdf" download>
              RÉSUMÉ <MoveUpRight size={13} />
            </a>
          </nav>
        </header>

        <section className="cover" id="cover">
          <div className="cover-grid-bg" />
          <div className="cover-top mono">
            <span>ADONIAS YALEW</span>
            <span>ADDIS ABABA, ETHIOPIA · 09°01′N</span>
            <span>ISSUE Nº 01 / NOV 2026</span>
          </div>
          <div className="cover-grid">
            <div className="cover-copy">
              <p className="eyebrow">
                <span className="eyebrow-star">✳</span> SOFTWARE ENGINEER · PRODUCT THINKER
              </p>
              <h1 className="hero-title">
                <span>Curiosity</span>
                <span>
                  with a <i>build</i>
                </span>
                <span>
                  button<span className="title-dot">.</span>
                </span>
              </h1>
              <p className="cover-intro">
                I’m <strong>Adoni</strong>, a software engineering student building useful digital
                products from complex problems.
              </p>
              <div className="cover-actions">
                <a className="button button-acid" href="#projects">
                  See what I’m building <ArrowDownRight size={17} />
                </a>
                <a
                  className="text-link resume-download"
                  href="/Adonias_Yalew_Resume.pdf"
                  download
                >
                  CLICK ME · DOWNLOAD RÉSUMÉ <Download size={15} />
                </a>
              </div>
              <div className="cover-footnote mono">
                <span>FIELD NOTE 001</span>
                <span>GOOD SOFTWARE STARTS WITH A BETTER QUESTION.</span>
              </div>
            </div>
            <div className="portrait-stage">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="portrait-backdrop" />
              <div className="portrait-frame">
                <img
                  src="/my-image.png"
                  alt="Adonias Yalew, software engineer"
                  fetchPriority="high"
                />
              </div>
              <div className="portrait-tag mono">
                <span>FIG. 01</span>
                <b>
                  THE PERSON
                  <br />
                  BEHIND THE PIXELS
                </b>
              </div>
              <div className="orbit-label mono">
                BUILD <i>↗</i> LEARN <i>↗</i> REPEAT
              </div>
              <span className="burst-mark">✳</span>
            </div>
          </div>
        </section>

        <ExperienceEducation />

        <section className="chapter projects-section" id="projects">
          <SectionHeading
            number="02"
            label="THE PROJECT FILES / 2024—26"
            title={
              <>
                Proof of
                <br />
                <em>curiosity.</em>
              </>
            }
            aside="Selected projects, their challenges, and how they work."
          />
          <div className="project-list">
            {featured.map(
              (p, i) =>
                p && (
                  <article
                    className={`project-entry project-entry-${i + 1} project-entry-${p.slug}`}
                    key={p.slug}
                    data-reveal
                  >
                    <div className="project-meta mono">
                      <span>CASE FILE / {String(i + 1).padStart(3, "0")}</span>
                      <span>{p.year}</span>
                      <span>
                        {p.status || (p.demo && p.demo !== "#" ? "DEMO ONLINE" : "PROJECT FILE")}
                      </span>
                      <span>
                        {String(i + 1).padStart(2, "0")} — {String(featured.length).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="project-layout">
                      <Link
                        className="project-image"
                        to={`/projects/${p.slug}`}
                        aria-label={`Open ${p.title} case study`}
                      >
                        <img src={p.image} alt={`${p.title} product interface`} loading="lazy" />
                        <span className="preview-corner mono">
                          OPEN CASE FILE <ArrowUpRight size={15} />
                        </span>
                        <span className="preview-number">0{i + 1}</span>
                        <span className="preview-hover">
                          TAKE A CLOSER LOOK <ArrowUpRight size={15} />
                        </span>
                      </Link>
                      <div className="project-copy">
                        <p className="project-kicker mono">{projectCategory(p.slug)}</p>
                        <h3>{p.title.replace(" — School Academic Management System", "")}</h3>
                        <p className="project-tagline">{p.tagline}</p>
                        <div className="project-summary">
                          <span className="mono">THE PROBLEM</span>
                          <p>{p.problem}</p>
                        </div>
                        <div className="project-stack">
                          <span className="mono">BUILT WITH</span>
                          <p>{p.tech.slice(0, 5).join(" · ")}</p>
                        </div>
                        <div className="project-actions">
                          <Link className="case-link" to={`/projects/${p.slug}`}>
                            READ THE CASE STUDY <ArrowRight size={16} />
                          </Link>
                          {p.demo && p.demo !== "#" && (
                            <a className="demo-link" href={p.demo} target="_blank" rel="noreferrer">
                              LIVE PREVIEW <MoveUpRight size={14} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ),
            )}
          </div>
          <p className="content-note mono">
            <span>MORE IN THE ARCHIVE</span>
            <span>→</span>
            <Link to="/projects/clinic-booking">CLINIC BOOKING SYSTEM</Link>
            <Link to="/projects/haymanote">HAYMANOTE PLATFORM</Link>
          </p>
        </section>

        <section className="chapter toolkit-section" id="toolkit">
          <SectionHeading
            number="03"
            label="TOOLS I REACH FOR"
            title={
              <>
                The toolkit
                <br />
                <em>keeps growing.</em>
              </>
            }
            aside="Tools I use in my work and studies, chosen for each problem."
          />
          <div className="toolkit-index">
            {skillRows.map(({ number, name, items, logos }) => (
              <div className="tool-row" key={number}>
                <span className="mono">{number}</span>
                <h3>{name}</h3>
                <p>{items}</p>
                {logos.length > 0 && (
                  <div className="tool-logos" aria-label={`${name} technology logos`}>
                    {logos.map(({ name: logoName, icon: Icon }) => (
                      <span key={logoName} title={logoName} aria-label={logoName}>
                        <Icon aria-hidden="true" />
                      </span>
                    ))}
                  </div>
                )}
                <ArrowUpRight size={16} />
              </div>
            ))}
          </div>
          <div className="exploring">
            <span className="mono">CURRENTLY PULLING ON THIS THREAD ↘</span>
            <p>
              Full-stack systems, backend architecture, and usable product design.
            </p>
            <span className="exploring-scribble">still learning!</span>
          </div>
        </section>

        <section className="chapter credentials-section" id="credentials">
          <SectionHeading
            number="04"
            label="THE LEARNING LOG / DOCUMENTED CREDENTIALS"
            title={
              <>
                Learning is
                <br />
                <em>part of the job.</em>
              </>
            }
            aside="Software Engineering at HiLCoE, supported by certificates and training."
          />
          <div className="education-note">
            <span className="mono">EDUCATION / IN PROGRESS</span>
            <h3>Software Engineering</h3>
            <p>Undergraduate studies · HiLCoE School of Science and Technology</p>
            <span className="education-mark">Hi</span>
          </div>
          <div className="credential-grid">
            {credentials.map((item) => (
              <a
                className="credential-item"
                href={item.image}
                target="_blank"
                rel="noreferrer"
                key={item.number}
              >
                <div className="credential-art">
                  <img src={item.image} alt={`${item.title} certificate`} loading="lazy" />
                  <span className="credential-open">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="credential-caption">
                  <span className="mono">DOCUMENT {item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="closing" id="contact">
          <div className="closing-orbit" />
          <div className="closing-top mono">
            <span>05 / THE NEXT CHAPTER</span>
            <span>MY INBOX IS OPEN</span>
          </div>
          <h2>
            Got a good
            <br />
            <em>problem?</em>
          </h2>
          <p>
            Building something useful? I’d be glad to hear about it.
          </p>
          <a className="button button-paper" href={`mailto:${email}`}>
            LET’S TALK <ArrowRight size={17} />
          </a>
          <div className="closing-links">
            <a href={`mailto:${email}`}>
              <Mail size={21} /> EMAIL
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={21} /> LINKEDIN
            </a>
            <a href={github} target="_blank" rel="noreferrer">
              <Github size={21} /> GITHUB
            </a>
            <a href={`tel:${phone}`}>
              <PhoneCall size={21} /> PHONE
            </a>
            <a href="/Adonias_Yalew_Resume.pdf" download>
              RÉSUMÉ <ArrowUpRight size={18} />
            </a>
          </div>
          <form className="contact-note-form" onSubmit={async (event) => {
            event.preventDefault();
            setFormStatus("sending");
            const form = event.currentTarget;
            try {
              const response = await fetch("https://formspree.io/f/xykaowrj", {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
              });
              if (!response.ok) throw new Error("Message could not be sent");
              form.reset();
              setFormStatus("sent");
            } catch {
              setFormStatus("error");
            }
          }}>
            <div className="contact-form-heading"><span className="mono">OR LEAVE A NOTE</span><p>A short message is fine. I’ll reply by email.</p></div>
            <label><span className="mono">YOUR NAME</span><input name="name" autoComplete="name" required /></label>
            <label><span className="mono">YOUR EMAIL</span><input name="email" type="email" autoComplete="email" required /></label>
            <label className="contact-message"><span className="mono">WHAT ARE YOU THINKING ABOUT?</span><textarea name="message" rows={3} required /></label>
            <button className="contact-submit" type="submit" disabled={formStatus === "sending"}>{formStatus === "sending" ? "SENDING…" : formStatus === "sent" ? "NOTE SENT ✓" : "SEND THE NOTE ↗"}</button>
            <p className="contact-form-status" aria-live="polite">{formStatus === "error" ? "That didn’t go through. Please try again or email me directly." : formStatus === "sent" ? "Thanks for the note. I’ll be in touch." : ""}</p>
          </form>
        </section>
        <footer className="site-footer mono">
          <a href="#cover">
            ADONIAS<span> ✳ </span>YALEW
          </a>
          <span>ADONIAS YALEW · MADE IN ADDIS ABABA.</span>
          <span>© {new Date().getFullYear()} ADONIAS YALEW</span>
        </footer>
      </main>
    </>
  );
}

const journey = [
  {
    category: "EDUCATION / HiLCoE",
    title: "B.Sc. in Software Engineering",
    date: "Expected 2027",
    note: "AASTU Freshman",
    gpa: "Current GPA: 3.88",
    detail: "",
  },
  {
    category: "EXPERIENCE / LAKOTEL FABRICA",
    title: "System User Training",
    date: "Feb 2026 – Oct 2026",
    detail: "Hands-on guidance on system features, daily workflows, operational tasks, and basic troubleshooting, with ongoing user support.",
  },
  {
    category: "EXPERIENCE / DR. MIHERTU",
    title: "Website & Technical Support",
    date: "2026",
    detail: "Designed and developed a professional website, provided ongoing website and software support, troubleshot operational issues, and assisted with basic networking and system configuration.",
  },
  {
    category: "TRAINING / INSA",
    title: "Weekend Development",
    date: "Graduate",
    detail: "",
  },
];

function ExperienceEducation() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const items = itemRefs.current.filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.index));
    }, { rootMargin: "-30% 0px -48% 0px", threshold: [0, 0.25, 0.6] });
    items.forEach((item) => observer.observe(item));

    const section = sectionRef.current;
    const updateProgress = () => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.72 - rect.top) / (rect.height - window.innerHeight * 0.28)));
      section.style.setProperty("--journey-progress", `${progress * 100}%`);
      section.style.setProperty("--list-progress", `${progress}`);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        section.style.setProperty("--photo-shift", `${Math.max(-10, Math.min(10, (window.innerHeight * 0.5 - rect.top) * 0.012))}px`);
      }
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const jumpTo = (index: number) => itemRefs.current[index]?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });

  return (
    <section className="chapter intro-section journey-section" id="about" ref={sectionRef}>
      <div className="journey-heading" data-reveal><SectionHeading number="01" label="EXPERIENCE & EDUCATION" title={<>Learning by<br /><em>building</em>.</>} aside="Education, training, and practical experience." /></div>
      <div className="journey-layout">
        <nav className="journey-nav" aria-label="Experience and education timeline">
          {journey.map((item, index) => <button key={item.category} className={active === index ? "is-active" : ""} onClick={() => jumpTo(index)} aria-label={`Go to ${item.category}`} aria-current={active === index ? "step" : undefined}>{String(index + 1).padStart(2, "0")}</button>)}
        </nav>
        <div className="journey-main">
          <div className="journey-intro" data-reveal>
            <span className="mono">A PATH BUILT BY DOING.</span>
            <p>I’m growing as a developer through focused study, hands-on training, and building practical software for real-world needs.</p>
          </div>
          <div className="journey-content">
            <div className={`experience-visual ${active === 3 ? "is-climax" : ""}`}>
              <div className="experience-photo-window"><img src="/my-pic-insa.jpg" alt="Adonias during his development studies at INSA" /></div>
              <span className="photo-caption mono">INSA / DEVELOPMENT STUDIES</span>
              <span className="photo-index mono">2026</span>
            </div>
            <ol className="journey-list">
              {journey.map((item, index) => (
                <li key={item.category} ref={(node) => { itemRefs.current[index] = node; }} data-index={index} className={`${active === index ? "is-active" : ""} ${expanded === index ? "is-expanded" : ""}`}>
                  <span className="journey-dot" aria-hidden="true" />
                  <button className="journey-entry" onClick={() => setExpanded(expanded === index ? null : index)} aria-expanded={expanded === index}>
                    <span className="journey-category mono">{item.category}</span>
                    <span className="journey-title">{item.title}</span>
                    <span className={`journey-date ${index === 3 ? "graduate-stamp" : ""}`}>{item.date}</span>
                    {"note" in item && item.note && <span className="journey-date">{item.note}</span>}
                    {"gpa" in item && item.gpa && <span className="journey-date">{item.gpa}</span>}
                    {item.detail && <span className="journey-detail">{item.detail}</span>}
                    <span className="journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  number,
  label,
  title,
  aside,
}: {
  number: string;
  label: string;
  title: ReactNode;
  aside?: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-marker mono">
        <span>{number}</span>
        <span>{label}</span>
      </div>
      <h2>{title}</h2>
      {aside && <p className="section-aside">{aside}</p>}
    </div>
  );
}

function projectCategory(slug: string) {
  const labels: Record<string, string> = {
    "scholar-academy": "ACADEMIC OPERATIONS / WEB APP",
    "developer-gazette": "PERSONAL PORTFOLIO / EDITORIAL WEB DESIGN",
    "mela-solutions": "STUDENT JOB FINDER / OPPORTUNITY PLATFORM",
    "clinic-booking": "HEALTHCARE / APPOINTMENT WORKFLOW",
    haymanote: "COMMUNITY / MULTI-FAITH PLATFORM",
    "addis-tesfa": "WELLBEING / DIGITAL SUPPORT",
    "tourism-booking": "TRAVEL SYSTEMS / BOOKING",
  };
  return labels[slug] ?? "SOFTWARE PROJECT / FIELD NOTES";
}
