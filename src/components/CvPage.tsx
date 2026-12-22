"use client";

import {
  ArrowLeft,
  Download,
  GitFork,
  Globe2,
  MapPin,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { profile, projects } from "@/data/portfolio";
import { useEffect, useState } from "react";

export default function CvPage() {
  const [language, setLanguage] = useState<"en" | "fr">("en");
  const [isAts, setIsAts] = useState(false);
  const isFrench = language === "fr";

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const searchParams = new URLSearchParams(window.location.search);
      const requestedLanguage = searchParams.get("lang");
      if (requestedLanguage === "en" || requestedLanguage === "fr") {
        setLanguage(requestedLanguage);
      }
      setIsAts(searchParams.get("layout") === "ats");
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleLanguage = () => {
    const nextLanguage = isFrench ? "en" : "fr";
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLanguage);
    window.history.replaceState({}, "", url);
    setLanguage(nextLanguage);
  };

  const toggleLayout = () => {
    const url = new URL(window.location.href);
    if (isAts) url.searchParams.delete("layout");
    else url.searchParams.set("layout", "ats");
    window.history.replaceState({}, "", url);
    setIsAts(!isAts);
  };

  const visibleProjectIds = [
    "citehub",
    "brevano",
    "snow-operations",
    "khaled-cv-generator",
    "portfolio",
  ];
  const visibleProjects = visibleProjectIds.slice(0, isAts ? 4 : visibleProjectIds.length)
    .map((id) => projects.find((project) => project.id === id))
    .filter((project) => project !== undefined);

  return (
    <main className={`cv-page${isAts ? " cv-ats" : ""}`}>
      <div className="cv-toolbar">
        <Link href="/">
          <ArrowLeft aria-hidden="true" />
          {isFrench ? "Retour au portfolio" : "Back to portfolio"}
        </Link>
        <div className="cv-toolbar-actions">
          <button type="button" onClick={toggleLanguage}>
            {isFrench ? "EN" : "FR"}
          </button>
          <button type="button" onClick={toggleLayout}>
            {isAts
              ? (isFrench ? "Version visuelle" : "Visual version")
              : (isFrench ? "Version ATS" : "ATS version")}
          </button>
          <a
            href={isFrench ? "/Khaled-Abidi-CV-FR.pdf" : "/Khaled-Abidi-CV.pdf"}
            download={isFrench ? "Khaled-Abidi-CV-FR.pdf" : "Khaled-Abidi-CV.pdf"}
          >
            <Download aria-hidden="true" />
            {isFrench ? "Télécharger le PDF" : "Download PDF"}
          </a>
          <a
            href={isFrench ? "/Khaled-Abidi-CV-ATS-FR.pdf" : "/Khaled-Abidi-CV-ATS.pdf"}
            download={isFrench ? "Khaled-Abidi-CV-ATS-FR.pdf" : "Khaled-Abidi-CV-ATS.pdf"}
          >
            <Download aria-hidden="true" />
            {isFrench ? "PDF ATS" : "ATS PDF"}
          </a>
        </div>
      </div>

      <article className="cv-paper">
        <header className="cv-header">
          <div>
            <h1>{profile.name}</h1>
            <p>
              {isFrench
                ? "Étudiant en programmation informatique · Développeur logiciel"
                : "Computer Programming Student · Software Developer"}
            </p>
          </div>
          <div className="cv-header-meta">
            <span><MapPin aria-hidden="true" /> Ottawa, Ontario, Canada</span>
            <span>
              <Globe2 aria-hidden="true" />
              <a href={profile.websiteUrl} target="_blank" rel="noreferrer">khaledabidi42-lgtm.github.io</a>
            </span>
            <span><GitFork aria-hidden="true" /> github.com/{profile.githubUser}</span>
            <span><Sparkles aria-hidden="true" /> {isFrench ? "Stage CO-OP : mai–décembre 2027" : "CO-OP: May–December 2027"}</span>
          </div>
        </header>

        <div className="cv-layout">
          <aside>
            <section className="cv-section">
              <h2>{isFrench ? "Profil" : "Profile"}</h2>
              <p>
                {isFrench
                  ? "Étudiant bilingue en programmation informatique au Collège La Cité. Je conçois des applications structurées en C#/.NET, SQL, Android et Web, avec une attention portée aux règles métier, aux tests et à la documentation."
                  : "Bilingual Computer Programming student at Collège La Cité building structured C#/.NET, SQL, Android, and web applications with attention to business rules, testing, and documentation."}
              </p>
            </section>
            <section className="cv-section">
              <h2>{isFrench ? "Compétences" : "Skills"}</h2>
              <div className="cv-chips">
                  {["C# / .NET", "Java", "Kotlin", "JavaScript", "TypeScript", "SQL Server", "Android", "React / Next.js", "HTML / CSS", "Git / GitHub"].map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>
            <section className="cv-section">
              <h2>{isFrench ? "Formation" : "Education"}</h2>
              <h3>Collège La Cité</h3>
              <p>{isFrench ? "Programmation informatique" : "Computer Programming"}</p>
              <span>{isFrench ? "Ottawa, Ontario · en cours" : "Ottawa, Ontario · in progress"}</span>
            </section>
            <section className="cv-section">
              <h2>{isFrench ? "Cours pertinents" : "Relevant courses"}</h2>
              <ul>
                <li>{isFrench ? "Programmation orientée objet" : "Object-oriented programming"}</li>
                <li>{isFrench ? "Développement Android" : "Android development"}</li>
                <li>{isFrench ? "Bases de données relationnelles" : "Relational databases"}</li>
                <li>{isFrench ? "Assurance qualité logicielle" : "Software quality assurance"}</li>
              </ul>
            </section>
            <section className="cv-section">
              <h2>{isFrench ? "Disponibilité" : "Availability"}</h2>
              <p>{isFrench ? "Stage CO-OP de huit mois, de mai à décembre 2027, à Ottawa, Gatineau ou Kanata." : "Eight-month CO-OP placement from May to December 2027 in Ottawa, Gatineau, or Kanata."}</p>
            </section>
          </aside>

          <div>
            <section className="cv-section">
              <h2>{isFrench ? "Projets sélectionnés" : "Selected projects"}</h2>
              {visibleProjects.map((project) => (
                <div className="cv-project" key={project.id}>
                  <h3>{project.title}</h3>
                  <div className="cv-project-meta">
                    <strong>{project.technologies.join(" · ")}</strong>
                    <span>
                      {project.repositoryUrl ? (
                        <a href={project.repositoryUrl} target="_blank" rel="noreferrer">
                          {isFrench ? "Code" : "Source"}
                        </a>
                      ) : null}
                      {project.demoUrl ? (
                        <a href={project.demoUrl} target="_blank" rel="noreferrer">
                          {isFrench ? "Démo" : "Live"}
                        </a>
                      ) : null}
                    </span>
                  </div>
                  <p>{project.summary[language]}</p>
                  <ul>
                    {project.features[language].slice(0, isAts ? 1 : 2).map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
            <section className="cv-section">
              <h2>{isFrench ? "Approche de travail" : "Working approach"}</h2>
              <ul>
                <li>{isFrench ? "Comprendre le problème avant de coder." : "Understand the problem before coding."}</li>
                <li>{isFrench ? "Décomposer les fonctionnalités en responsabilités claires." : "Break features into clear responsibilities."}</li>
                <li>{isFrench ? "Valider les entrées, les erreurs et les changements d’état." : "Validate inputs, errors, and state changes."}</li>
                <li>{isFrench ? "Documenter les décisions et tester le résultat." : "Document decisions and test the result."}</li>
              </ul>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
