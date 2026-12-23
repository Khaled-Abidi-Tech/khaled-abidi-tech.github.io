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
  FileText,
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
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Link from "next/link";
import {
  copy,
  type Language,
  profile,
  projects,
  type Project,
  skillGroups,
  type Skill,
} from "@/data/portfolio";
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePortfolioLanguage } from "@/hooks/usePortfolioLanguage";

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

function LanguageToggle({
  language,
  onChange,
}: {
  language: Language;
  onChange: (language: Language) => void;
}) {
  return (
    <div className="language-toggle" role="group" aria-label={language === "fr" ? "Choix de la langue" : "Language selector"}>
      <button
        type="button"
        className={language === "en" ? "active" : ""}
        onClick={() => onChange("en")}
        lang="en"
        aria-pressed={language === "en"}
      >
        EN
      </button>
      <button
        type="button"
        className={language === "fr" ? "active" : ""}
        onClick={() => onChange("fr")}
        lang="fr"
        aria-pressed={language === "fr"}
      >
        FR
      </button>
    </div>
  );
}

const projectPriority = [
  "citehub", "periodic-elements", "brevano", "snow-operations", "khaled-cv-generator",
  "portfolio", "student-list", "number-name-reveal", "jobtrack",
];
const featuredProjectIds = new Set(["citehub", "periodic-elements", "brevano"]);

const projectPreviews: Record<string, { src: string; mobile: boolean; alt: Record<Language, string> }> = {
  brevano: {
    src: "/project-previews/brevano.webp",
    mobile: false,
    alt: { en: "BRÉVANO café website homepage", fr: "Page d’accueil du site du café BRÉVANO" },
  },
  "khaled-cv-generator": {
    src: "/project-previews/cv-generator.webp",
    mobile: false,
    alt: { en: "CV editor with live document preview", fr: "Éditeur de CV avec aperçu du document en direct" },
  },
  "periodic-elements": {
    src: "/project-previews/periodic-elements.png",
    mobile: true,
    alt: { en: "Android emulator showing the periodic table grid", fr: "Émulateur Android montrant la grille du tableau périodique" },
  },
  "student-list": {
    src: "/project-previews/student-list.png",
    mobile: true,
    alt: { en: "Android student list with sample entries and add button", fr: "Liste Android avec entrées fictives et bouton d’ajout" },
  },
  "number-name-reveal": {
    src: "/project-previews/number-name-reveal.png",
    mobile: true,
    alt: { en: "Android number controls revealing a sample name", fr: "Contrôles numériques Android affichant un nom fictif" },
  },
};

function ProjectMark({ project, language }: { project: Project; language: Language }) {
  const fr = language === "fr";
  const preview = projectPreviews[project.id];
  const accent = { "--project-accent": project.accent } as React.CSSProperties;

  if (project.id === "citehub" || project.id === "snow-operations") {
    const cite = project.id === "citehub";
    return (
      <div className="project-mark project-mark--preview project-mark--uml" style={accent}>
        <div className="preview-browser">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cite ? "/project-previews/citehub-uml-800.webp" : "/project-previews/snow-erd-800.webp"} srcSet={cite ? "/project-previews/citehub-uml-800.webp 800w, /project-previews/citehub-uml.png 1600w" : "/project-previews/snow-erd-800.webp 800w, /project-previews/snow-erd.png 1414w"} sizes="(max-width: 650px) 340px, 600px" alt={cite ? (fr ? "Diagramme UML simplifié des classes du projet CitéHub" : "Simplified class diagram of the CitéHub project") : (fr ? "Schéma relationnel des six tables SQL et de leurs clés" : "Relational diagram of six SQL tables and their keys")} width={cite ? 1600 : 1414} height={cite ? 1137 : 1276} loading="lazy" decoding="async" />
        </div>
        <span className="preview-caption preview-caption--web">{cite ? (fr ? "Diagramme UML" : "UML class diagram") : (fr ? "Schéma relationnel SQL" : "SQL relational schema")}</span>
      </div>
    );
  }

  if (preview) {
    return (
      <div className={`project-mark project-mark--preview ${preview.mobile ? "project-mark--mobile" : "project-mark--web"}`} style={accent}>
        <div className={preview.mobile ? "preview-phone" : "preview-browser"}>
          {/* Static GitHub Pages export; source screenshots are served locally without an image server. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview.mobile ? preview.src.replace(".png", "-400.webp") : preview.src} alt={preview.alt[language]} loading="lazy" decoding="async" />
        </div>
        {preview.mobile ? (
          <div className="preview-mobile-copy">
            <Smartphone aria-hidden="true" />
            <strong>{fr ? "Application Android" : "Android app"}</strong>
            <span>{project.technologies.slice(0, 3).join(" · ")}</span>
            <span className="preview-caption">{fr ? "Capture réelle" : "Actual screenshot"}</span>
          </div>
        ) : (
          <span className="preview-caption preview-caption--web">{fr ? "Capture du site" : "Website screenshot"}</span>
        )}
      </div>
    );
  }

  const isPlanned = project.status === "planned" || project.status === "prototype";
  const visual = project.id === "citehub"
    ? {
        title: "CitéHub · C# / .NET",
        steps: fr ? ["Usagers & ressources", "Réservations", "Persistance JSON"] : ["Users & resources", "Reservations", "JSON persistence"],
        caption: fr ? "Validation des conflits et règles métier" : "Conflict validation and business rules",
        icon: <Server aria-hidden="true" />,
      }
    : project.id === "snow-operations"
      ? {
          title: "Snow Operations · SQL Server",
          steps: ["Clients", "Contrats", "Passages"],
          caption: fr ? "Relations · Tempêtes · Opérateurs · Rapports" : "Relations · Storms · Operators · Reporting",
          icon: <Database aria-hidden="true" />,
        }
      : project.id === "portfolio"
        ? {
            title: "Next.js · TypeScript",
            steps: fr ? ["React", "Export statique", "GitHub Pages"] : ["React", "Static export", "GitHub Pages"],
            caption: fr ? "Interface bilingue · CV · Formulaire de contact" : "Bilingual UI · CV · Contact form",
            icon: <Code2 aria-hidden="true" />,
          }
        : {
            title: "JobTrack",
            steps: fr ? ["Candidatures", "Entrevues", "Suivis"] : ["Applications", "Interviews", "Follow-ups"],
            caption: fr ? "Prototype interactif" : "Interactive prototype",
            icon: <FileText aria-hidden="true" />,
          };

  return (
    <div className={`project-mark project-mark--diagram ${isPlanned ? "project-mark--planned" : ""}`} style={accent}>
      <div className="preview-diagram">
        <div className="preview-diagram-header">
          <span className="preview-diagram-icon">{visual.icon}</span>
          <div>
            <strong>{visual.title}</strong>
            <span>{isPlanned ? (fr ? "Concept planifié" : "Planned concept") : (fr ? "Schéma technique simplifié" : "Simplified technical overview")}</span>
          </div>
        </div>
        <div className="preview-diagram-flow">
          {visual.steps.map((step, index) => (
            <div className="preview-flow-item" key={step}>
              {index > 0 ? <ArrowRight aria-hidden="true" className="preview-flow-arrow" /> : null}
              <span className="preview-flow-node">{step}</span>
            </div>
          ))}
        </div>
        <p>{visual.caption}</p>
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
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const controls = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )).filter((element) => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first || !last) return;
      const outside = !dialogRef.current.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus({ preventScroll: true });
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
        className="project-dialog"
        ref={dialogRef}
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
          ref={closeRef}
        >
          <X aria-hidden="true" />
        </button>
        <ProjectMark project={project} language={language} />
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

          <h4>{t.projectActions.features}</h4>
          <ul className="feature-list">
            {project.features[language].map((feature) => (
              <li key={feature}>
                <Check aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          {project.id === "citehub" ? (
            <section className="technical-proof" aria-label={language === "fr" ? "Scénarios de tests" : "Test scenarios"}>
              <h4>{language === "fr" ? "Cinq suites de tests dans le code source" : "Five test suites in the source"}</h4>
              <p>{language === "fr" ? "Scénarios identifiés dans le dépôt académique privé. L’exécution automatique sur GitHub Actions a réussi le 22 décembre 2026 ; aucune donnée personnelle n’est publiée." : "Scenarios identified in the private academic repository. The automated GitHub Actions run passed on December 22, 2026; no personal data is published."}</p>
              <ul>
                {(language === "fr" ? ["Créneaux : égalité, hachage et limites adjacentes", "Réservations : conflits, priorité, attente, annulation, notification et tarifs", "Formations requises et recherche flexible", "Initialisation répétée sans doublons", "Persistance JSON et restauration des types"] : ["Time slots: equality, hashing and adjacent boundaries", "Bookings: conflicts, priority, waiting, cancellation, notification and fares", "Required training and flexible search", "Repeated initialization without duplicates", "JSON persistence and type restoration"]).map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ) : null}
          {project.id === "snow-operations" ? (
            <section className="technical-proof">
              <h4>{language === "fr" ? "Données et relations vérifiables" : "Verifiable data relationships"}</h4>
              <p>{language === "fr" ? "Six tables et six relations issues du script SQL de création sauvegardé : clés primaires et étrangères, contrainte unique, colonnes obligatoires et règles CHECK. Aucune donnée client n’est publiée." : "Six tables and six relationships from the saved SQL creation script: primary and foreign keys, a unique constraint, required columns and CHECK rules. No client records are published."}</p>
              <a className="text-link uml-full-link" href="/project-previews/snow-erd.png" target="_blank" rel="noreferrer">{language === "fr" ? "Agrandir le schéma relationnel" : "Enlarge the relational schema"} <ExternalLink aria-hidden="true" /></a>
            </section>
          ) : null}
          {project.id === "citehub" ? (
            <a className="text-link uml-full-link" href="/project-previews/citehub-uml.png" target="_blank" rel="noreferrer">
              {language === "fr" ? "Agrandir le diagramme UML simplifié" : "Enlarge the simplified UML diagram"}
              <ExternalLink aria-hidden="true" />
            </a>
          ) : null}

          <div className="tag-list">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <div className="dialog-actions">
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="button button-primary">
                <ExternalLink aria-hidden="true" /> {t.projectActions.demo}
              </a>
            ) : null}
            {project.repositoryUrl ? (
              <a href={project.repositoryUrl} target="_blank" rel="noreferrer" className={`button ${project.demoUrl ? "button-secondary" : "button-primary"}`}>
                <GitFork aria-hidden="true" />
                {t.projectActions.github}
              </a>
            ) : (
              <span className="source-note">{project.status === "academic" ? t.projectActions.privateSource : t.projectActions.unavailable}</span>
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
  const [status, setStatus] = useState<"" | "sent" | "copied" | "copyFailed" | "delivered" | "deliveryFailed" | "rateLimited">("");
  const [isSending, setIsSending] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setStatus("");

    if (profile.formspreeEndpoint) {
      setIsSending(true);
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(profile.formspreeEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: form,
          signal: controller.signal,
        });
        if (response.ok) {
          setStatus("delivered");
          formElement.reset();
        } else {
          setStatus(response.status === 429 ? "rateLimited" : "deliveryFailed");
        }
      } catch {
        setStatus("deliveryFailed");
      } finally {
        window.clearTimeout(timeout);
        setIsSending(false);
      }
      return;
    }

    const subject = `${form.get("company") || form.get("name")} — ${form.get("name")}`;
    const body = [
      `${text.name}: ${form.get("name")}`,
      `${text.email}: ${form.get("email")}`,
      `${text.company}: ${form.get("company") || "—"}`,
      "",
      String(form.get("message") || ""),
    ].join("\n");

    if (profile.email) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }

    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
    }
  };

  return (
    <form className="contact-form" onSubmit={submit} aria-busy={isSending}>
      <div className="field-row">
        <label>
          <span>{text.name}</span>
          <input name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label>
          <span>{text.email}</span>
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
      </div>
      <label>
        <span>{text.company}</span>
        <input name="company" autoComplete="organization" maxLength={120} />
      </label>
      <label>
        <span>{text.message}</span>
        <textarea name="message" rows={6} maxLength={3000} required />
      </label>
      <div className="form-footer">
        <button className="button button-primary" type="submit" disabled={isSending}>
          <Send aria-hidden="true" />
          {isSending
            ? text.sending
            : profile.formspreeEndpoint
              ? text.sendMessage
              : profile.email
                ? text.submit
                : text.copyMessage}
        </button>
        <span>{profile.formspreeEndpoint ? text.formspreePrivacy : text.privacy}</span>
      </div>
      {status ? (
        <p className="form-status" role="status">
          {text[status]}{" "}
          {status !== "sent" && status !== "delivered" ? (
            <a className="text-link" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              {text.direct} <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
        </p>
      ) : null}
    </form>
  );
}

export default function Portfolio() {
  const [language, setLanguage] = usePortfolioLanguage();
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => setSelectedProject(null), []);
  const [showTop, setShowTop] = useState(false);
  const t = copy[language];

  const filteredProjects = useMemo(
    () => [...projects]
      .sort((a, b) => projectPriority.indexOf(a.id) - projectPriority.indexOf(b.id))
      .filter((project) => project.status !== "planned" && project.status !== "prototype" && (filter === "all" || project.category === filter)),
    [filter],
  );

  const featuredProjects = filteredProjects.filter((project) => featuredProjectIds.has(project.id));
  const otherProjects = filteredProjects.filter((project) => !featuredProjectIds.has(project.id));
  const plannedProjects = projects.filter((project) => project.status === "planned" || project.status === "prototype");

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
    [t.nav.projects, "#projects"],
    [t.nav.skills, "#skills"],
    [t.nav.journey, "#journey"],
    [t.nav.writing, "#notes"],
    [t.nav.contact, "#contact"],
  ];

  const renderProject = (project: Project) => (
    <motion.article
                  layout
                  className="project-card"
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                >
                  <ProjectMark project={project} language={language} />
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
                    <div className="project-card-actions">
                      <button
                        type="button"
                        className="project-link"
                        aria-haspopup="dialog"
                        aria-label={`${t.projectActions.details}: ${project.title}`}
                        onClick={() => setSelectedProject(project)}
                      >
                        {t.projectActions.details}
                        <ArrowUpRight aria-hidden="true" />
                      </button>
                      {project.demoUrl ? (
                        <a className="project-link project-demo-link" href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${t.projectActions.demo}: ${project.title}`}>
                          {t.projectActions.demo}
                          <ExternalLink aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
  );

  return (
    <MotionConfig reducedMotion="user">
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{language === "fr" ? "Aller au contenu" : "Skip to content"}</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={language === "fr" ? "K Khaled. — Accueil" : "K Khaled. — Home"}>
          <span className="brand-mark">K</span>
          <span>Khaled<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label={language === "fr" ? "Navigation principale" : "Main navigation"}>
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
            aria-label={language === "fr" ? (theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre") : (theme === "dark" ? "Use light theme" : "Use dark theme")}
          >
            {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="icon-button mobile-menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-label={language === "fr" ? "Afficher ou masquer le menu" : "Toggle menu"}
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
              aria-label={language === "fr" ? "Navigation mobile" : "Mobile navigation"}
            >
              {navItems.map(([label, href]) => (
                <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
              ))}
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero section-shell" id="top">
          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              initial={false}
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
                
              </h2>
              <p className="hero-intro">{t.hero.intro}</p>
              <div className="hero-meta">
                <span><MapPin aria-hidden="true" /> {t.hero.location}</span>
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <GitFork aria-hidden="true" /> {t.nav.github}
                </a>
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                  <ExternalLink aria-hidden="true" /> LinkedIn
                </a>
              </div>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  {t.hero.projectCta}
                  <ArrowDown aria-hidden="true" />
                </a>
                <Link className="button button-secondary" href="/cv">
                  <FileText aria-hidden="true" />
                  {t.hero.cvCta}
                </Link>
                <a className="button button-quiet" href="#contact">{t.hero.contactCta}</a>
              </div>
              <a className="text-link hero-ats-link" href={language === "fr" ? "/Khaled-Abidi-CV-ATS-FR.pdf" : "/Khaled-Abidi-CV-ATS.pdf"} download>
                <Download aria-hidden="true" /> {t.hero.atsCta}
              </a>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={false}
            >
              <div className="visual-grid" aria-hidden="true" />
              <div className="profile-card">
                <div className="profile-card-top">
                  <span className="profile-status"><CircleDot aria-hidden="true" /> CO-OP 2027</span>
                  <span>OTTAWA · CA</span>
                </div>
                <div className="profile-avatar">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="profile-photo" src="/khaled-abidi-400.webp" srcSet="/khaled-abidi-400.webp 400w, /khaled-abidi.webp 1254w" sizes="(max-width: 650px) 145px, 185px" alt={language === "en" ? "Professional portrait of Khaled Abidi" : "Portrait professionnel de Khaled Abidi"} width={1254} height={1254} fetchPriority="high" />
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
              <div className="about-links">
                <a className="text-link" href="#contact">
                  {t.hero.contactCta}
                  <ArrowRight aria-hidden="true" />
                </a>
                <Link className="text-link" href="/cv">
                  {t.hero.cvCta}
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

        <section className="section-shell section-block" id="projects">
          <motion.div className="section-heading" {...fadeUp}>
            <div>
              <span className="section-kicker">{t.section.projectsEyebrow}</span>
              <h2>{filter === "all" ? t.section.projectsTitle : t.section.filteredProjects}</h2>
            </div>
            <p>{t.section.projectsBody}</p>
          </motion.div>
          <div className="filter-bar" role="group" aria-label={language === "fr" ? "Filtres des projets" : "Project filters"}>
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
          <motion.div layout className={`projects-grid ${filter === "all" ? "featured-projects-grid" : ""}`}>
            <AnimatePresence mode="popLayout">
              {(filter === "all" ? featuredProjects : filteredProjects).map(renderProject)}
            </AnimatePresence>
          </motion.div>
          {filter === "all" && otherProjects.length > 0 ? (
            <div className="more-projects">
              <h3 className="projects-subheading">{t.section.moreProjects}</h3>
              <motion.div layout className="projects-grid">
                <AnimatePresence mode="popLayout">{otherProjects.map(renderProject)}</AnimatePresence>
              </motion.div>
            </div>
          ) : null}
          {filter === "all" && plannedProjects.length > 0 ? (
            <aside className="project-roadmap" aria-label={t.section.roadmapTitle}>
              <h3 className="projects-subheading">{t.section.roadmapTitle}</h3>
              {plannedProjects.map((project) => (
                <div className="roadmap-item" key={project.id}>
                  <div className="roadmap-copy">
                    <span className="project-status status-planned">{t.projectStatus[project.status]}</span>
                    <h4>{project.title}</h4>
                    <p>{project.summary[language]}</p>
                    <div className="tag-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  </div>
                  {project.demoUrl ? <a className="button button-primary" href={project.demoUrl}>{language === "fr" ? "Essayer la démo" : "Try the demo"} <ArrowUpRight aria-hidden="true" /></a> : null}
                  <button type="button" className="project-link" aria-haspopup="dialog" onClick={() => setSelectedProject(project)}>
                    {language === "fr" ? "Voir les détails" : "View details"}
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              ))}
            </aside>
          ) : null}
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
              <Link className="text-link" href="/cv">
                {t.hero.cvCta}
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
              <TerminalPanel language={language} />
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
            {t.notes.map((note) => (
              <article className="note-card" key={note.id} id={note.id}>
                <BookOpen aria-hidden="true" />
                <span>{note.topic}</span>
                <h3>{note.title}</h3>
                <p>{note.summary}</p>
                <details className="technical-article">
                  <summary>
                    <span className="note-read-label">{t.section.readNote}</span>
                    <span className="note-close-label">{t.section.closeNote}</span>
                    <ChevronRight aria-hidden="true" />
                  </summary>
                  <div className="technical-article-body">
                    {note.article.map((part) => (
                      <section key={part.heading}>
                        <h4>{part.heading}</h4>
                        <p>{part.body}</p>
                      </section>
                    ))}
                    <figure className="technical-code">
                      <figcaption>{note.exampleLabel}</figcaption>
                      <pre tabIndex={0}><code>{note.code}</code></pre>
                    </figure>
                  </div>
                </details>
              </article>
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
        {selectedProject ? (
          <ProjectDialog
            project={selectedProject}
            language={language}
            onClose={closeProject}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {showTop ? (
          <motion.button
            type="button"
            className="scroll-top"
            aria-label={language === "fr" ? "Retour en haut" : "Back to top"}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
          >
            <ArrowUp aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
