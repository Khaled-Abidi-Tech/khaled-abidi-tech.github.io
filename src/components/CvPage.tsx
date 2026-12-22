"use client";

import { ArrowLeft, Download, ExternalLink, GitFork, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/portfolio";
import { cvCopy, cvEmail, cvPortfolioUrl } from "@/data/cv";
import { usePortfolioLanguage } from "@/hooks/usePortfolioLanguage";
import { useEffect } from "react";

export default function CvPage() {
  const [language, setLanguage] = usePortfolioLanguage();
  const isFrench = language === "fr";
  const t = cvCopy[language];
  const pdf = isFrench ? "Khaled-Abidi-CV-FR.pdf" : "Khaled-Abidi-CV.pdf";
  const atsPdf = isFrench ? "Khaled-Abidi-CV-ATS-FR.pdf" : "Khaled-Abidi-CV-ATS.pdf";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <main className="cv-page">
      <div className="cv-toolbar">
        <Link href="/">
          <ArrowLeft aria-hidden="true" />
          {isFrench ? "Retour au portfolio" : "Back to portfolio"}
        </Link>
        <div className="cv-toolbar-actions">
          <div className="cv-language" role="group" aria-label={isFrench ? "Langue du CV" : "CV language"}>
            <button type="button" lang="en" aria-pressed={!isFrench} onClick={() => setLanguage("en")}>EN</button>
            <button type="button" lang="fr" aria-pressed={isFrench} onClick={() => setLanguage("fr")}>FR</button>
          </div>
          <a className="cv-download-primary" href={`/${pdf}`} download={pdf}>
            <Download aria-hidden="true" />
            {isFrench ? "CV PDF" : "Resume PDF"}
          </a>
          <a href={`/${atsPdf}`} download={atsPdf} title={isFrench ? "Version à une colonne pour les candidatures en ligne" : "Single-column version for online applications"}>
            <Download aria-hidden="true" />
            {isFrench ? "CV ATS" : "ATS resume"}
          </a>
        </div>
      </div>

      <article className="cv-paper">
        <header className="cv-header">
          <div>
            <h1>{profile.name}</h1>
            <p>{t.title}</p>
            <p className="cv-availability">{t.location}</p>
          </div>
          <div className="cv-header-meta">
            <span><Mail aria-hidden="true" /> <a href={`mailto:${cvEmail}`}>{cvEmail}</a></span>
            <span><MapPin aria-hidden="true" /> Ottawa · Kanata · Gatineau</span>
            <span><ExternalLink aria-hidden="true" /> <a href={cvPortfolioUrl}>Portfolio</a></span>
            <span><GitFork aria-hidden="true" /> <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a></span>
            <span><ExternalLink aria-hidden="true" /> <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn · Khaled Abidi</a></span>
          </div>
        </header>

        <div className="cv-layout">
          <aside>
            <section className="cv-section">
              <h2>{t.sections.profile}</h2>
              <p>{t.summary}</p>
            </section>
            <section className="cv-section">
              <h2>{t.sections.skills}</h2>
              {t.skills.map((skill) => (
                <div className="cv-skill-group" key={skill.title}>
                  <h3>{skill.title}</h3>
                  <p>{skill.body}</p>
                </div>
              ))}
            </section>
            <section className="cv-section">
              <h2>{t.sections.education}</h2>
              <h3>{t.education}</h3>
              <p>{t.edu_detail}</p>
              <p>{t.courses}</p>
            </section>
            <section className="cv-section">
              <h2>{t.sections.languages}</h2>
              {t.languages.split(" | ").map((item) => <p key={item}>{item}</p>)}
            </section>
          </aside>

          <section className="cv-section">
            <h2>{t.sections.projects}</h2>
            {t.projects.map((project) => (
              <div className="cv-project" key={project.title}>
                <h3>{project.url ? <a href={project.url} target="_blank" rel="noreferrer">{project.title}</a> : project.title}</h3>
                <strong>{project.tech}</strong>
                <ul>{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
            ))}
          </section>
        </div>
      </article>
    </main>
  );
}
