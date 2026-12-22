"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Braces,
  Check,
  ChevronRight,
  CircleDot,
  Code2,
  Database,
  Download,
  ExternalLink,
  GitFork,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Send,
  Server,
  Smartphone,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import {
  copy,
  learningPriorities,
  type Language,
  profile,
  projects,
  roadmapProjects,
  type Project,
  skillGroups,
  type Skill,
} from "@/data/portfolio";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type Theme = "dark" | "light";

type GitHubProfile = {
  avatar_url: string;
  public_repos: number;
  followers: number;
  updated_at: string;
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: "easeOut" as const },
};

const orderedProjects = [...projects].sort(
  (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
    || Number(a.code) - Number(b.code),
);

const featuredProjects = orderedProjects.filter(
  (project) => project.featuredOrder !== undefined,
);

function LanguageToggle({
  language,
  onChange,
}: {
  language: Language;
  onChange: (language: Language) => void;
}) {
  return (
    <div
      className="language-toggle"
      aria-label={language === "en" ? "Language selector" : "Sélecteur de langue"}
    >
      <button
        type="button"
        className={language === "en" ? "active" : ""}
        onClick={() => onChange("en")}
        aria-pressed={language === "en"}
      >
        EN
      </button>
      <button
        type="button"
        className={language === "fr" ? "active" : ""}
        onClick={() => onChange("fr")}
        aria-pressed={language === "fr"}
      >
        FR
      </button>
    </div>
  );
}

function ProjectMark({ project }: { project: Project }) {
  const icons = {
    dotnet: <Server aria-hidden="true" />,
    android: <Smartphone aria-hidden="true" />,
    sql: <Database aria-hidden="true" />,
    web: <Code2 aria-hidden="true" />,
  };

  return (
    <div className="project-mark" style={{ "--project-accent": project.accent } as React.CSSProperties}>
      <span className="project-number">{project.code}</span>
      <div className="project-orbit">
        <span className="orbit orbit-one" />
        <span className="orbit orbit-two" />
        <div className="project-icon">{icons[project.category]}</div>
      </div>
      <div className="project-code">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function FeaturedProjectVisual({
  project,
  language,
}: {
  project: Project;
  language: Language;
}) {
  if (project.previewImage) {
    return (
      <div
        className="featured-project-visual featured-project-preview"
        role="img"
        aria-label={language === "en"
          ? `Public live demo preview for ${project.title}`
          : `Aperçu de la démonstration publique de ${project.title}`}
        style={{ backgroundImage: `url(${project.previewImage})` }}
      >
        <span className="featured-live-badge">
          <CircleDot aria-hidden="true" />
          {language === "en" ? "Live demo capture" : "Capture de la démo"}
        </span>
      </div>
    );
  }

  if (project.id === "citehub") {
    return (
      <div
        className="featured-project-visual architecture-preview"
        role="img"
        aria-label={language === "en"
          ? "CitéHub architecture from resources and reservations to validation and JSON persistence"
          : "Architecture de CitéHub, des ressources et réservations à la validation et à la persistance JSON"}
      >
        <div className="visual-window-bar">
          <span />
          <span />
          <span />
          <strong>{language === "en" ? "CitéHub architecture" : "Architecture CitéHub"}</strong>
        </div>
        <div className="architecture-flow">
          <span>{language === "en" ? "Resource" : "Ressource"}</span>
          <ArrowRight aria-hidden="true" />
          <span>{language === "en" ? "Reservation" : "Réservation"}</span>
          <ArrowRight aria-hidden="true" />
          <span>{language === "en" ? "Conflict rules" : "Règles de conflit"}</span>
          <ArrowRight aria-hidden="true" />
          <span>JSON</span>
        </div>
        <div className="visual-code">
          <span>{language === "en" ? "Validate(request)" : "Valider(requête)"}</span>
          <span>{language === "en" ? "→ conflict check" : "→ contrôle du conflit"}</span>
          <span>{language === "en" ? "→ persist state" : "→ sauvegarde de l’état"}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="featured-project-visual sql-preview"
      role="img"
      aria-label={language === "en"
        ? "Snow Operations relational model and aggregate SQL report"
        : "Modèle relationnel et rapport SQL agrégé de Snow Operations"}
    >
      <div className="sql-entities">
        <span>Clients</span>
        <span>{language === "en" ? "Contracts" : "Contrats"}</span>
        <span>{language === "en" ? "Storm events" : "Événements météo"}</span>
        <span>{language === "en" ? "Operators" : "Opérateurs"}</span>
      </div>
      <div className="sql-query">
        <small>{language === "en" ? "SQL report preview" : "Aperçu du rapport SQL"}</small>
        <code>SELECT storm_id, <strong>SUM(cost)</strong></code>
        <code>FROM operations</code>
        <code>GROUP BY storm_id;</code>
      </div>
    </div>
  );
}

function SkillPill({ skill }: { skill: Skill }) {
  return (
    <span className={`skill-pill skill-${skill.level}`}>
      <span aria-hidden="true" />
      {skill.name}
    </span>
  );
}

function ProjectDialog({
  project,
  language,
  onClose,
}: {
  project: Project;
  language: Language;
  onClose: () => void;
}) {
  const t = copy[language];
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const pageShell = document.querySelector<HTMLElement>(".site-shell");
    const previousOverflow = document.body.style.overflow;

    pageShell?.setAttribute("aria-hidden", "true");
    if (pageShell) pageShell.inert = true;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
      ));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>(".dialog-close")?.focus();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (pageShell) {
        pageShell.inert = false;
        pageShell.removeAttribute("aria-hidden");
      }
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="dialog-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.article
        ref={dialogRef}
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        aria-describedby="project-dialog-description"
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
      >
        <button
          type="button"
          className="icon-button dialog-close"
          onClick={onClose}
          aria-label={t.projectActions.close}
        >
          <X aria-hidden="true" />
        </button>
        <ProjectMark project={project} />
        <div className="dialog-body">
          <span className="section-kicker">{project.eyebrow[language]}</span>
          <h3 id="project-dialog-title">{project.title}</h3>
          <p className="dialog-lead" id="project-dialog-description">{project.description[language]}</p>

          <div className="project-dialog-grid">
            <div>
              <h4>{t.projectActions.role}</h4>
              <p>{project.role[language]}</p>
            </div>
            <div>
              <h4>{t.projectActions.challenge}</h4>
              <p>{project.challenge[language]}</p>
            </div>
            <div>
              <h4>{t.projectActions.outcome}</h4>
              <p>{project.outcome[language]}</p>
            </div>
          </div>

          {project.architecture || project.tests ? (
            <div className="project-evidence-grid">
              {project.architecture ? (
                <div>
                  <h4>{t.projectActions.architecture}</h4>
                  <p>{project.architecture[language]}</p>
                </div>
              ) : null}
              {project.tests ? (
                <div>
                  <h4>{t.projectActions.validation}</h4>
                  <p>{project.tests[language]}</p>
                </div>
              ) : null}
            </div>
          ) : null}

          <h4>{t.projectActions.features}</h4>
          <ul className="feature-list">
            {project.features[language].map((feature) => (
              <li key={feature}>
                <Check aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="tag-list">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <div className="dialog-actions">
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="button button-primary">
                <ExternalLink aria-hidden="true" />
                {t.projectActions.demo}
              </a>
            ) : null}
            {project.repositoryUrl ? (
              <a href={project.repositoryUrl} target="_blank" rel="noreferrer" className="button button-primary">
                <GitFork aria-hidden="true" />
                {t.projectActions.github}
              </a>
            ) : (
              <button type="button" className="button button-secondary" disabled>
                {t.projectActions.unavailable}
              </button>
            )}
            <button type="button" className="button button-secondary" onClick={onClose}>
              {t.projectActions.close}
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function TerminalPanel({ language }: { language: Language }) {
  const terminal = copy[language].terminal;
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([terminal.welcome]);

  const runCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = command.trim().toLowerCase();
    if (!value) return;
    if (value === "clear") {
      setHistory([terminal.welcome]);
      setCommand("");
      return;
    }

    const output =
      value === "help"
        ? terminal.help
        : value === "skills"
          ? terminal.skills
          : value === "projects"
            ? terminal.projects
            : value === "contact"
              ? terminal.contact
              : terminal.unknown;

    setHistory((items) => [...items, `$ ${value}`, output].slice(-8));
    setCommand("");
  };

  return (
    <div className="terminal-card">
      <div className="terminal-header">
        <div className="terminal-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>{terminal.title}</span>
        <span className="terminal-status">khaled@portfolio</span>
      </div>
      <div className="terminal-output" aria-live="polite">
        {history.map((line, index) => (
          <p className={line.startsWith("$") ? "terminal-command" : ""} key={`${line}-${index}`}>
            {line}
          </p>
        ))}
      </div>
      <form className="terminal-input" onSubmit={runCommand}>
        <span aria-hidden="true">$</span>
        <input
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          placeholder={terminal.placeholder}
          aria-label={terminal.placeholder}
          spellCheck={false}
        />
      </form>
    </div>
  );
}

function GitHubPanel({ language }: { language: Language }) {
  const text = copy[language].github;
  const [data, setData] = useState<GitHubProfile | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${profile.githubUser}`, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub ${response.status}`);
        return response.json() as Promise<GitHubProfile>;
      })
      .then(setData)
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  return (
    <motion.aside className="github-card" {...fadeUp}>
      <div className="github-topline">
        <span className="github-logo">
          <GitFork aria-hidden="true" />
        </span>
        <div>
          <span className="section-kicker">{text.eyebrow}</span>
          <h3>@{profile.githubUser}</h3>
        </div>
      </div>
      <p>{text.body}</p>
      {!data && !failed ? <p className="github-loading">{text.loading}</p> : null}
      {failed ? <p className="github-loading">{text.fallback}</p> : null}
      {data ? (
        <div className="github-stats">
          <div>
            <strong>{data.public_repos}</strong>
            <span>{text.repos}</span>
          </div>
          <div>
            <strong>{data.followers}</strong>
            <span>{text.followers}</span>
          </div>
          <div>
            <strong>{new Date(data.updated_at).getFullYear()}</strong>
            <span>{text.updated}</span>
          </div>
        </div>
      ) : null}
      <a className="text-link" href={profile.githubUrl} target="_blank" rel="noreferrer">
        {text.open}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </motion.aside>
  );
}

function ContactForm({ language }: { language: Language }) {
  const text = copy[language].contact;
  const [status, setStatus] = useState("");
  const [manualMessage, setManualMessage] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `${form.get("company") || form.get("name")} — ${form.get("name")}`;
    const body = [
      `${text.name}: ${form.get("name")}`,
      `${text.email}: ${form.get("email")}`,
      `${text.company}: ${form.get("company") || "—"}`,
      "",
      String(form.get("message") || ""),
    ].join("\n");

    const preparedMessage = `${subject}\n\n${body}`;

    if (profile.email) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setManualMessage("");
      setStatus(text.sent);
      return;
    }

    try {
      await navigator.clipboard.writeText(preparedMessage);
      setManualMessage("");
      setStatus(`${text.copied} ${text.missingEmail}`);
    } catch {
      setManualMessage(preparedMessage);
      setStatus(text.copyFailed);
    }
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field-row">
        <label>
          <span>{text.name}</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>{text.email}</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        <span>{text.company}</span>
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        <span>{text.message}</span>
        <textarea name="message" rows={6} required />
      </label>
      <div className="form-footer">
        <button className="button button-primary" type="submit">
          <Send aria-hidden="true" />
          {text.submit}
        </button>
        <span>{text.privacy}</span>
      </div>
      {status ? <p className="form-status" role="status">{status}</p> : null}
      {manualMessage ? (
        <label className="manual-message">
          <span>{text.manualCopy}</span>
          <textarea
            readOnly
            value={manualMessage}
            rows={8}
            onFocus={(event) => event.currentTarget.select()}
          />
        </label>
      ) : null}
    </form>
  );
}

export default function Portfolio() {
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showTop, setShowTop] = useState(false);
  const t = copy[language];

  const filteredProjects = useMemo(
    () => orderedProjects.filter((project) => filter === "all" || project.category === filter),
    [filter],
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;
    document.documentElement.style.colorScheme = theme;
  }, [language, theme]);

  useEffect(() => {
    const updateTopButton = () => setShowTop(window.scrollY > 760);
    updateTopButton();
    window.addEventListener("scroll", updateTopButton, { passive: true });
    return () => window.removeEventListener("scroll", updateTopButton);
  }, []);

  const navItems = [
    [t.nav.about, "#about"],
    [t.nav.skills, "#skills"],
    [t.nav.projects, "#projects"],
    [t.nav.roadmap, "#roadmap"],
    [t.nav.journey, "#journey"],
    [t.nav.writing, "#notes"],
    [t.nav.contact, "#contact"],
  ];

  return (
    <>
      <div className="site-shell">
      <header className="site-header">
        <a
          className="brand"
          href="#top"
          aria-label={language === "en" ? "K Khaled. home" : "K Khaled. accueil"}
        >
          <span className="brand-mark">K</span>
          <span>Khaled<span className="brand-dot">.</span></span>
        </a>
        <nav
          className="desktop-nav"
          aria-label={language === "en" ? "Main navigation" : "Navigation principale"}
        >
          {navItems.map(([label, href]) => (
            <a href={href} key={href}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageToggle language={language} onChange={setLanguage} />
          <button
            type="button"
            className="icon-button"
            onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
            aria-label={
              theme === "dark"
                ? (language === "en" ? "Use light theme" : "Utiliser le thème clair")
                : (language === "en" ? "Use dark theme" : "Utiliser le thème sombre")
            }
          >
            {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="icon-button mobile-menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-label={language === "en" ? "Toggle menu" : "Afficher ou masquer le menu"}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              className="mobile-nav"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              aria-label={language === "en" ? "Mobile navigation" : "Navigation mobile"}
            >
              {navItems.map(([label, href]) => (
                <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
              ))}
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      <main>
        <section className="hero section-shell" id="top">
          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="availability-badge">
                <span className="status-dot" />
                <span>{t.hero.eyebrow}</span>
                <strong>{t.hero.period}</strong>
              </div>
              <p className="hero-overline">{t.hero.greeting}</p>
              <h1>
                Khaled Abidi<span className="accent-dot">.</span>
              </h1>
              <h2>
                {t.hero.role}
                <span className="typing-caret" aria-hidden="true" />
              </h2>
              <p className="hero-intro">{t.hero.intro}</p>
              <div className="hero-meta">
                <span><MapPin aria-hidden="true" /> {t.hero.location}</span>
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <GitFork aria-hidden="true" /> {t.nav.github}
                </a>
              </div>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  {t.hero.projectCta}
                  <ArrowDown aria-hidden="true" />
                </a>
                <a
                  className="button button-secondary"
                  href={language === "fr" ? "/Khaled-Abidi-CV-FR.pdf" : "/Khaled-Abidi-CV.pdf"}
                  download={language === "fr" ? "Khaled-Abidi-CV-FR.pdf" : "Khaled-Abidi-CV.pdf"}
                >
                  <Download aria-hidden="true" />
                  {t.hero.cvCta}
                </a>
                <a className="button button-quiet" href="#contact">{t.hero.contactCta}</a>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12 }}
            >
              <div className="visual-grid" aria-hidden="true" />
              <div className="profile-card">
                <div className="profile-card-top">
                  <span className="profile-status"><CircleDot /> ONLINE</span>
                  <span>OTTAWA · CA</span>
                </div>
                <div className="profile-avatar">
                  <span>{profile.initials}</span>
                  <i className="avatar-ring ring-one" />
                  <i className="avatar-ring ring-two" />
                </div>
                <div className="profile-card-copy">
                  <strong>{profile.name}</strong>
                  <span>{language === "en" ? "Student software developer" : "Étudiant développeur logiciel"}</span>
                </div>
                <div className="profile-code">
                  <span><i>const</i> focus =</span>
                  <strong>[&quot;mobile&quot;, &quot;data&quot;, &quot;web&quot;]</strong>
                </div>
              </div>
              <div className="floating-chip chip-kotlin"><Smartphone /> Kotlin</div>
              <div className="floating-chip chip-sql"><Database /> SQL</div>
              <div className="floating-chip chip-dotnet"><Braces /> C#</div>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about">
            <span>{language === "en" ? "Scroll to discover" : "Défiler pour découvrir"}</span>
            <ArrowDown aria-hidden="true" />
          </a>
        </section>

        <section className="section-shell section-block" id="about">
          <motion.div className="section-grid about-grid" {...fadeUp}>
            <div>
              <span className="section-kicker">{t.section.aboutEyebrow}</span>
              <h2>{t.section.aboutTitle}</h2>
            </div>
            <div className="about-copy">
              <p>{t.section.aboutBody}</p>
              <p>
                {language === "en"
                  ? "I am looking for an eight-month CO-OP placement in Ottawa, Gatineau, or Kanata where I can contribute, learn from a team, and deliver dependable work."
                  : "Je cherche un stage CO-OP de huit mois à Ottawa, Gatineau ou Kanata afin de contribuer, d’apprendre avec une équipe et de livrer un travail fiable."}
              </p>
              <div className="about-strengths" aria-label={language === "en" ? "Working strengths" : "Forces professionnelles"}>
                {t.section.aboutStrengths.map((strength) => (
                  <span key={strength}>
                    <Check aria-hidden="true" />
                    {strength}
                  </span>
                ))}
              </div>
              <div className="about-links">
                <a className="text-link" href="#contact">
                  {t.hero.contactCta}
                  <ArrowRight aria-hidden="true" />
                </a>
                <Link className="text-link" href="/cv">
                  {t.hero.cvPageCta}
                  <ExternalLink aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
          <div className="stats-grid">
            {t.stats.map((stat, index) => (
              <motion.div
                className="stat-card"
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section-shell section-block" id="skills">
          <motion.div className="section-heading" {...fadeUp}>
            <div>
              <span className="section-kicker">{t.section.skillsEyebrow}</span>
              <h2>{t.section.skillsTitle}</h2>
            </div>
            <p>{t.section.skillsBody}</p>
          </motion.div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <motion.article
                className="skill-card"
                key={group.title.en}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="skill-heading">
                  <span>0{index + 1}</span>
                  <h3>{group.title[language]}</h3>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => <SkillPill skill={skill} key={skill.name} />)}
                </div>
                <div className="skill-evidence">
                  <span>{language === "en" ? "Evidence in" : "Preuves dans"}</span>
                  <p>{group.evidence[language]}</p>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="skill-legend">
            {(["proficient", "intermediate", "learning"] as const).map((level) => (
              <span className={`legend-${level}`} key={level}>
                <i />
                {t.skillLevels[level]}
              </span>
            ))}
          </div>
          <div className="learning-focus-heading">
            <span className="section-kicker">{t.section.focusEyebrow}</span>
            <h3>{t.section.focusTitle}</h3>
          </div>
          <div className="learning-priority-grid">
            {learningPriorities.map((item, index) => (
              <motion.article
                className={`learning-priority-card priority-${item.priority}`}
                key={item.title.en}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="learning-priority-topline">
                  <span>0{index + 1}</span>
                  <strong>{t.learningPriorities[item.priority]}</strong>
                </div>
                <h4>{item.title[language]}</h4>
                <p>{item.body[language]}</p>
                <div className="tag-list">
                  {item.items.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-shell section-block" id="projects">
          <motion.div className="section-heading" {...fadeUp}>
            <div>
              <span className="section-kicker">{t.section.projectsEyebrow}</span>
              <h2>{t.section.projectsTitle}</h2>
            </div>
            <p>{t.section.projectsBody}</p>
          </motion.div>

          <div className="featured-showcase">
            <div className="featured-showcase-heading">
              <div>
                <span className="section-kicker">{t.section.featuredEyebrow}</span>
                <h3>{t.section.featuredTitle}</h3>
              </div>
              <p>{t.section.featuredBody}</p>
            </div>
            <div className="featured-projects-grid">
              {featuredProjects.map((project, index) => (
                <motion.article
                  className="featured-project-card"
                  key={project.id}
                  style={{ "--featured-accent": project.accent } as React.CSSProperties}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                >
                  <FeaturedProjectVisual project={project} language={language} />
                  <div className="featured-project-copy">
                    <span>{project.highlight?.[language] ?? project.eyebrow[language]}</span>
                    <h4>{project.title}</h4>
                    <button type="button" onClick={() => setSelectedProject(project)}>
                      {t.projectActions.details}
                      <ArrowUpRight aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="filter-bar" role="group" aria-label={language === "en" ? "Project filters" : "Filtres des projets"}>
            {Object.entries(t.projectFilters).map(([key, label]) => (
              <button
                type="button"
                key={key}
                className={filter === key ? "active" : ""}
                onClick={() => setFilter(key)}
                aria-pressed={filter === key}
              >
                {label}
              </button>
            ))}
          </div>
          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  layout
                  className="project-card"
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                >
                  <ProjectMark project={project} />
                  <div className="project-card-body">
                    <div className="project-card-topline">
                      <span>{project.eyebrow[language]}</span>
                      <span className={`project-status status-${project.status}`}>
                        {t.projectStatus[project.status]}
                      </span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.summary[language]}</p>
                    <div className="tag-list">
                      {project.technologies.slice(0, 4).map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="project-link"
                      onClick={() => setSelectedProject(project)}
                    >
                      {t.projectActions.details}
                      <ArrowUpRight aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section className="section-shell section-block roadmap-section" id="roadmap">
          <motion.div className="section-heading" {...fadeUp}>
            <div>
              <span className="section-kicker">{t.section.roadmapEyebrow}</span>
              <h2>{t.section.roadmapTitle}</h2>
            </div>
            <p>{t.section.roadmapBody}</p>
          </motion.div>
          <div className="roadmap-grid">
            {roadmapProjects.map((project, index) => {
              const icons = {
                dotnet: <Server aria-hidden="true" />,
                web: <Code2 aria-hidden="true" />,
                data: <Database aria-hidden="true" />,
                platform: <Braces aria-hidden="true" />,
              };
              return (
                <motion.article
                  className={`roadmap-card roadmap-${project.priority}`}
                  key={project.id}
                  style={{ "--roadmap-accent": project.accent } as React.CSSProperties}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                >
                  <div className="roadmap-card-top">
                    <span className="roadmap-icon">{icons[project.category]}</span>
                    <span className="roadmap-number">{project.code}</span>
                  </div>
                  <div className="roadmap-status-row">
                    <span>{t.roadmapLabels.concept}</span>
                    <strong>{t.roadmapLabels[project.priority]}</strong>
                  </div>
                  <span className="section-kicker">{project.eyebrow[language]}</span>
                  <h3>{project.title}</h3>
                  <p>{project.summary[language]}</p>
                  <div className="roadmap-problem">
                    <small>{t.roadmapLabels.problem}</small>
                    <p>{project.problem[language]}</p>
                  </div>
                  <div className="tag-list">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
          <div className="roadmap-disclaimer">
            <span aria-hidden="true" />
            <p>
              {language === "en"
                ? "These concepts are intentionally separated from completed work. Public repositories, screenshots, tests, architecture, and live demos will be added only after each project is built."
                : "Ces concepts sont volontairement séparés des travaux terminés. Dépôts publics, captures, tests, architecture et démos seront ajoutés seulement après leur réalisation."}
            </p>
          </div>
        </section>

        <section className="section-shell section-block" id="journey">
          <motion.div className="section-heading" {...fadeUp}>
            <div>
              <span className="section-kicker">{t.section.journeyEyebrow}</span>
              <h2>{t.section.journeyTitle}</h2>
            </div>
          </motion.div>
          <div className="journey-grid">
            <div className="timeline">
              {t.experience.map((item, index) => (
                <motion.article
                  className="timeline-item"
                  key={`${item.date}-${item.title}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <span className="timeline-dot" />
                  <div className="timeline-date">{item.date}</div>
                  <h3>{item.title}</h3>
                  <span className="timeline-company">{item.company}</span>
                  <p>{item.body}</p>
                </motion.article>
              ))}
            </div>
            <motion.article className="education-card" {...fadeUp}>
              <div className="education-icon"><GraduationCap aria-hidden="true" /></div>
              <span className="section-kicker">{language === "en" ? "Education" : "Formation"}</span>
              <h3>{t.education.school}</h3>
              <strong>{t.education.program}</strong>
              <span className="education-location"><MapPin aria-hidden="true" /> {t.education.location}</span>
              <div className="course-grid">
                {t.education.courses.map((course) => (
                  <span key={course}><ChevronRight aria-hidden="true" /> {course}</span>
                ))}
              </div>
              <div className="certification-note">
                <BookOpen aria-hidden="true" />
                <p>{t.education.certification}</p>
              </div>
              <Link className="text-link" href="/cv">
                {t.hero.cvPageCta}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </motion.article>
          </div>
        </section>

        <section className="section-shell section-block github-section">
          <div className="github-layout">
            <motion.div {...fadeUp}>
              <span className="section-kicker">{t.github.eyebrow}</span>
              <h2>{t.github.title}</h2>
              <p>{t.github.body}</p>
              <TerminalPanel key={language} language={language} />
            </motion.div>
            <GitHubPanel language={language} />
          </div>
        </section>

        <section className="section-shell section-block" id="notes">
          <motion.div className="section-heading" {...fadeUp}>
            <div>
              <span className="section-kicker">{t.section.notesEyebrow}</span>
              <h2>{t.section.notesTitle}</h2>
            </div>
          </motion.div>
          <div className="notes-grid">
            {t.notes.map((note, index) => (
              <motion.article
                className="note-card"
                key={note.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="note-index">0{index + 1}</div>
                <BookOpen aria-hidden="true" />
                <span>{note.topic}</span>
                <h3>{note.title}</h3>
                <p>{note.summary}</p>
                <details className="note-details">
                  <summary>
                    {language === "en" ? "Read technical note" : "Lire la note technique"}
                    <ArrowRight aria-hidden="true" />
                  </summary>
                  <div className="note-body">
                    {note.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </details>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell contact-grid">
            <motion.div className="contact-copy" {...fadeUp}>
              <span className="section-kicker">{t.section.contactEyebrow}</span>
              <h2>{t.section.contactTitle}</h2>
              <p>
                {language === "en"
                  ? "I am preparing for an eight-month CO-OP placement in 2027. Send a project, a technical question, or an opportunity."
                  : "Je me prépare pour un stage CO-OP de huit mois en 2027. Envoie un projet, une question technique ou une occasion."}
              </p>
              <div className="contact-links">
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <GitFork aria-hidden="true" />
                  <span>
                    <small>GitHub</small>
                    @{profile.githubUser}
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
                {profile.linkedinUrl ? (
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    <span>
                      <small>LinkedIn</small>
                      {language === "en" ? "View my profile" : "Voir mon profil"}
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                ) : null}
                {profile.email ? (
                  <a href={`mailto:${profile.email}`}>
                    <Mail aria-hidden="true" />
                    <span>
                      <small>{language === "en" ? "Email" : "Courriel"}</small>
                      {profile.email}
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                ) : null}
                <div className="contact-location">
                  <MapPin aria-hidden="true" />
                  <span>
                    <small>{language === "en" ? "Based in" : "Basé à"}</small>
                    Ottawa · Gatineau · Kanata
                  </span>
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeUp}>
              <ContactForm language={language} />
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="brand" href="#top">
            <span className="brand-mark">K</span>
            <span>Khaled<span className="brand-dot">.</span></span>
          </a>
          <p>{t.footer.availability}</p>
          <span>© 2026 Khaled Abidi · {t.footer.source}</span>
        </div>
      </footer>

      <AnimatePresence>
        {showTop ? (
          <motion.button
            type="button"
            className="scroll-top"
            aria-label={language === "en" ? "Back to top" : "Retour en haut"}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedProject ? (
          <ProjectDialog
            project={selectedProject}
            language={language}
            onClose={() => setSelectedProject(null)}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
