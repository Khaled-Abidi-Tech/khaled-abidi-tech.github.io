"use client";

import {
  ArrowLeft,
  Download,
  ExternalLink,
  GitFork,
  MapPin,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { profile, projects } from "@/data/portfolio";
import { useEffect, useState } from "react";

export default function CvPage() {
  const [language, setLanguage] = useState<"en" | "fr">("en");
  const isFrench = language === "fr";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const visibleProjectIds = new Set([
    "citehub",
    "periodic-elements",
    "snow-operations",
    "portfolio",
    "brevano",
    "khaled-cv-generator",
  ]);
  const visibleProjects = projects.filter((project) => visibleProjectIds.has(project.id));

  return (
    <main className="cv-page">
      <div className="cv-toolbar">
        <Link href="/">
          <ArrowLeft aria-hidden="true" />
          {isFrench ? "Retour au portfolio" : "Back to portfolio"}
        </Link>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" onClick={() => setLanguage(isFrench ? "en" : "fr")}>
            {isFrench ? "EN" : "FR"}
          </button>
          <a
            href={isFrench ? "/Khaled-Abidi-CV-FR.pdf" : "/Khaled-Abidi-CV.pdf"}
            download={isFrench ? "Khaled-Abidi-CV-FR.pdf" : "Khaled-Abidi-CV.pdf"}
          >
            <Download aria-hidden="true" />
            {isFrench ? "Télécharger le PDF" : "Download PDF"}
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
            <span><GitFork aria-hidden="true" /> <a href={profile.githubUrl} target="_blank" rel="noreferrer">github.com/{profile.githubUser}</a></span>
            <span><ExternalLink aria-hidden="true" /> <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn · Khaled Abidi</a></span>
            {profile.email ? <span><a href={`mailto:${profile.email}`}>{profile.email}</a></span> : null}
            <span><Sparkles aria-hidden="true" /> {isFrench ? "Stage CO-OP : mai–décembre 2027" : "CO-OP: May–December 2027"}</span>
          </div>
        </header>

        <div className="cv-layout">
          <aside>
            <section className="cv-section">
              <h2>{isFrench ? "Profil" : "Profile"}</h2>
              <p>
                {isFrench
                  ? "Étudiant au Collège La Cité, intéressé par la programmation orientée objet, les applications Android, les bases de données et le développement Web."
                  : "Collège La Cité student interested in object-oriented programming, Android applications, databases, and web development."}
              </p>
            </section>
            <section className="cv-section">
              <h2>{isFrench ? "Compétences" : "Skills"}</h2>
              <div className="cv-chips">
                {["C#", "Java", "Kotlin", "JavaScript", "SQL", "Android", "HTML / CSS", "Git", "Next.js"].map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>
            <section className="cv-section">
              <h2>{isFrench ? "Formation" : "Education"}</h2>
              <h3>Collège La Cité</h3>
              <p>{isFrench ? "Programmation informatique" : "Computer Programming"}</p>
              <span>Ottawa, Ontario</span>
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
              <p>{isFrench ? "Stage CO-OP de mai à décembre 2027." : "CO-OP placement from May to December 2027."}</p>
            </section>
          </aside>

          <div>
            <section className="cv-section">
              <h2>{isFrench ? "Projets sélectionnés" : "Selected projects"}</h2>
              {visibleProjects.map((project) => (
                <div className="cv-project" key={project.id}>
                  <h3>{project.title}</h3>
                  <strong>{project.technologies.join(" · ")}</strong>
                  <p>{project.summary[language]}</p>
                  <ul>
                    {project.features[language].slice(0, 3).map((feature) => (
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
