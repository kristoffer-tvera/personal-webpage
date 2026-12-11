import { useState, type PointerEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Activity,
  Code2,
  BriefcaseBusiness,
  Asterisk,
  Swords,
} from "lucide-react";
import "./App.css";

type Project = {
  number: string;
  title: string;
  category: "Web" | "Addons";
  label: string;
  meta: string;
  url: string;
  art: string;
  artNote: string;
  tone: "mint" | "blue" | "coral";
  image?: string;
  icon?: string;
  alt: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "BSSK Scoreboard",
    category: "Web",
    label: "Scoreboard web app",
    meta: "Live",
    url: "https://bssk.bzl.no/",
    art: "BSSK",
    artNote: "SCOREBOARD",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=85",
    alt: "Sculptural white architecture against a clear sky",
    tone: "mint",
  },
  {
    number: "02",
    title: "Booking",
    category: "Web",
    label: "Booking web app",
    meta: "Live",
    url: "https://booking.bzl.no/",
    art: "book.",
    artNote: "BOOKING",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",
    alt: "Sunlight catching the texture of an ocean wave",
    tone: "blue",
  },
  {
    number: "03",
    title: "Is my group cooked",
    category: "Addons",
    label: "Judge if your fresh group is ready for content, or bail politely",
    meta: "Lua addon",
    url: "https://www.curseforge.com/wow/addons/is-my-group-cooked",
    art: "",
    artNote: "WOW ADDON",
    icon: "/addons/is-my-group-cooked.png",
    alt: "Is my group cooked addon icon",
    tone: "coral",
  },
  {
    number: "04",
    title: "Power Infusion Roulette",
    category: "Addons",
    label: "Randomly pick raid members to receive Power Infusion",
    meta: "Lua addon",
    url: "https://www.curseforge.com/wow/addons/power-infusion-roulette",
    art: "",
    artNote: "WOW ADDON",
    icon: "/addons/power-infusion-roulette.png",
    alt: "Power Infusion Roulette addon icon",
    tone: "mint",
  },
  {
    number: "05",
    title: "M+ Tooltip",
    category: "Addons",
    label: "Current season M+ score in the player tooltip",
    meta: "Lua addon",
    url: "https://www.curseforge.com/wow/addons/m-tooltip",
    art: "",
    artNote: "WOW ADDON",
    icon: "/addons/m-plus-tooltip.png",
    alt: "M+ Tooltip addon icon",
    tone: "blue",
  },
];
const career = [
  { years: "2025 – now", company: "Norwegian Air Shuttle ASA", role: "Developer" },
  { years: "2020 – 2025", company: "Widerøe AS", role: "Developer" },
  { years: "2016 – 2020", company: "1881 Digitale Medier", role: "Junior developer" },
];

const filters = ["All", "Web", "Addons"] as const;
const currentYear = new Date().getFullYear();
type Filter = (typeof filters)[number];

function moveHighlight(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--pointer-x",
    `${event.clientX - bounds.left}px`,
  );
  event.currentTarget.style.setProperty(
    "--pointer-y",
    `${event.clientY - bounds.top}px`,
  );
}

function App() {
  const [filter, setFilter] = useState<Filter>("All");
  const visibleProjects = projects.filter(
    (project) => filter === "All" || project.category === filter,
  );

  return (
    <>
      <header className="site-header" id="top">
        <a className="wordmark" href="#top" aria-label="BZL home">
          bzl<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <a className="work-link" href="#work">
            Selected work <ArrowDown size={13} />
          </a>
          <span className="nav-divider" aria-hidden="true" />
          <a href="https://bssk.bzl.no/" target="_blank" rel="noreferrer">
            BSSK Scoreboard <ArrowUpRight size={14} />
          </a>
          <a href="https://booking.bzl.no/" target="_blank" rel="noreferrer">
            Booking <ArrowUpRight size={14} />
          </a>
        </nav>
        <span className="header-note">
          <span className="status-dot" /> Open for freelance
        </span>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2400&q=90"
            alt="Glass skyscrapers viewed from below"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow hero-eyebrow">
              <span className="tiny-cross">+</span> Personal portfolio{" "}
              <span className="edition">Vol. 001 / 2026</span>
            </div>
            <h1 id="hero-title">
              BZL<span className="hero-period">.</span>
              <Asterisk className="hero-asterisk" aria-hidden="true" />
            </h1>
            <p className="hero-statement">
              Kristoffer Tvera.
              <br />
              <span>.NET developer, full stack.</span>
            </p>
            <div className="hero-bottom">
              <a className="round-link" href="#work">
                <span className="round-icon">
                  <ArrowDown size={20} />
                </span>{" "}
                Explore the work
              </a>
              <p>
                .NET developer since 2016. I build web apps and
                <br className="desktop-break" /> write Lua addons for the game I
                raid in.
              </p>
              <span className="hero-coordinate">C# / REACT / LUA</span>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1, 2, 3].map((item) => (
              <span className="ticker-group" key={item}>
                .NET developer <Asterisk /> C# <Asterisk /> React <Asterisk /> Lua addons{" "}
                <Asterisk /> Open for freelance <Asterisk />
              </span>
            ))}
          </div>
        </div>

        <section
          className="work-section section-shell"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-kicker">
            <span className="tiny-cross">+</span> Things I have built{" "}
            <span>01 / 03</span>
          </div>
          <div className="section-heading">
            <h2 id="work-title">
              Selected work
              <span className="heading-count">
                ({String(projects.length).padStart(2, "0")})
              </span>
            </h2>
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                  {item === "All" && <span>03</span>}
                </button>
              ))}
            </div>
          </div>
          <div className="project-grid" aria-live="polite" aria-atomic="true">
            {visibleProjects.map((project) => (
              <article
                className={`project-card ${project.tone}`}
                key={project.number}
                onPointerMove={moveHighlight}
                tabIndex={0}
                aria-label={`${project.title}, ${project.label}`}
              >
                <div className="project-visual">
                  {project.image && (
                    <img src={project.image} alt="" loading="lazy" />
                  )}
                  <span className="project-index">/{project.number}</span>
                  <span className="project-category">{project.category}</span>
                  <div
                    className={`project-art${project.icon ? " has-icon" : ""}`}
                    aria-hidden={project.icon ? undefined : true}
                  >
                    {project.icon ? (
                      <img
                        className="project-icon"
                        src={project.icon}
                        alt={project.alt}
                        width={256}
                        height={256}
                        loading="lazy"
                      />
                    ) : (
                      project.art
                    )}
                    <span>{project.artNote}</span>
                  </div>
                  <span className="card-pulse" aria-hidden="true">
                    <Activity size={21} />
                  </span>
                </div>
                <div className="project-info">
                  <div>
                    <h3>
                      <a
                        className="project-link"
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.title} <ArrowUpRight size={15} />
                      </a>
                    </h3>
                    <p>{project.label}</p>
                  </div>
                  <span className="project-year">{project.meta}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="work-footnote">
            <span>
              <span className="status-dot" /> Live projects and addons I
              maintain.
            </span>
            <span>More on GitHub and CurseForge.</span>
          </div>
        </section>

        <section
          className="about-section section-shell"
          aria-labelledby="about-title"
        >
          <div className="section-kicker">
            <span className="tiny-cross">+</span> About{" "}
            <span>02 / 03</span>
          </div>
          <div className="about-layout">
            <div className="about-symbol" aria-hidden="true">
              <Asterisk strokeWidth={1} />
            </div>
            <div className="about-copy">
              <h2 id="about-title">
                .NET developer by trade.
                <br />
                <span>Guild leader after hours.</span>
              </h2>
              <p>
                I am a .NET developer who covers the lot: C#, JavaScript and
                TypeScript, React and Angular, PostgreSQL and SQL Server, and
                containers. React is my frontend of choice. I also lead a
                successful raiding guild in World of Warcraft, which is why I
                build and maintain Lua addons for it. Open for freelance.
              </p>
              <div className="about-tags">
                <span>.NET / C#</span>
                <span>JavaScript / TypeScript</span>
                <span>React</span>
                <span>Angular</span>
                <span>PostgreSQL</span>
                <span>SQL Server</span>
                <span>Containers</span>
                <span>Lua addons</span>
              </div>
              <ol className="career" aria-label="Employment history">
                {career.map((job) => (
                  <li key={job.company}>
                    <span className="career-years">{job.years}</span>
                    <span className="career-company">{job.company}</span>
                    <span className="career-role">{job.role}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <section
          className="contact-section section-shell"
          aria-labelledby="contact-title"
        >
          <div className="section-kicker">
            <span className="tiny-cross">+</span> Contact{" "}
            <span>03 / 03</span>
          </div>
          <div className="contact-heading">
            <h2 id="contact-title">
              Got something to build?
              <br />
              <span>Let us talk.</span>
            </h2>
            <ArrowUpRight aria-hidden="true" />
          </div>
          <p>Open for freelance work. LinkedIn is the best way to reach me.</p>
          <div className="social-links">
            <a
              href="https://github.com/kristoffer-tvera"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={18} /> GitHub <ArrowUpRight size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/kristoffer-tvera/"
              target="_blank"
              rel="noreferrer"
            >
              <BriefcaseBusiness size={18} /> LinkedIn{" "}
              <ArrowUpRight size={16} />
            </a>
            <a
              href="https://www.curseforge.com/members/b_z_l/projects"
              target="_blank"
              rel="noreferrer"
            >
              <Swords size={18} /> CurseForge <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
        <div className="site-footer section-shell">
          <a className="wordmark" href="#top" aria-label="BZL home">
            bzl<span>.</span>
          </a>
          <span>© {currentYear} Kristoffer Tvera.</span>
          <a className="back-top" href="#top">
            Back to top <ArrowUp size={16} />
          </a>
          <span className="footer-signoff">
            Open for freelance <ArrowRight size={14} />
          </span>
        </div>
      </footer>
    </>
  );
}

export default App;
