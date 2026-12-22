export type Language = "en" | "fr";

export type LocalizedText = Record<Language, string>;

export type Skill = {
  name: string;
  level: "proficient" | "intermediate" | "learning";
};

export type Project = {
  id: string;
  title: string;
  eyebrow: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  category: "dotnet" | "android" | "sql" | "web";
  status: "complete" | "academic" | "planned";
  technologies: string[];
  features: Record<Language, string[]>;
  role: LocalizedText;
  challenge: LocalizedText;
  outcome: LocalizedText;
  accent: string;
  code: string;
  repositoryUrl?: string;
  demoUrl?: string;
  architecture?: LocalizedText;
  tests?: LocalizedText;
  featuredOrder?: number;
  highlight?: LocalizedText;
  previewImage?: string;
};

export type RoadmapProject = {
  id: string;
  title: string;
  code: string;
  eyebrow: LocalizedText;
  problem: LocalizedText;
  summary: LocalizedText;
  technologies: string[];
  accent: string;
  category: "dotnet" | "web" | "data" | "platform";
  priority: "primary" | "secondary" | "explore";
};

export const profile = {
  name: "Khaled Abidi",
  shortName: "Khaled.",
  initials: "KA",
  location: "Ottawa · Gatineau · Kanata, Canada",
  availability: "May – December 2027",
  githubUser: "khaledabidi42-lgtm",
  githubUrl: "https://github.com/khaledabidi42-lgtm",
  websiteUrl: "https://khaledabidi42-lgtm.github.io",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
};

export const copy = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      journey: "Journey",
      writing: "Notes",
      roadmap: "Roadmap",
      contact: "Contact",
      github: "GitHub",
    },
    hero: {
      eyebrow: "Available for Co-op",
      period: "May – December 2027",
      greeting: "Hi, I'm",
      role: "Software Developer | Computer Programming Student",
      intro:
        "Building reliable software solutions with C#, .NET, SQL, Android, and modern web technologies.",
      location: "Ottawa · Gatineau · Kanata, Canada",
      projectCta: "View my projects",
      cvCta: "Download CV",
      cvPageCta: "View full CV",
      contactCta: "Contact me",
    },
    section: {
      aboutEyebrow: "A little about me",
      aboutTitle: "Turning coursework into practical software.",
      aboutBody:
        "I'm Khaled Abidi, a Computer Programming student at Collège La Cité in Ottawa. I enjoy translating concrete problems into structured applications, especially when object-oriented design, Android, SQL, and clear user interfaces meet.",
      aboutStrengths: [
        "Breaking problems into clear responsibilities",
        "Testing state, validation, and failure paths",
        "Documenting decisions and tradeoffs",
      ],
      skillsEyebrow: "Technical toolkit",
      skillsTitle: "Tools I am learning by building.",
      skillsBody:
        "Levels reflect where I can currently contribute. Projects and coursework remain the evidence; I avoid inflated percentages.",
      focusEyebrow: "Market focus",
      focusTitle: "A learning plan tied to Canadian software roles.",
      projectsEyebrow: "Selected work",
      projectsTitle: "Projects with a clear problem to solve.",
      projectsBody:
        "Completed coursework is marked academic. Planned ideas are kept separate, so every claim is easy to verify.",
      featuredEyebrow: "Start here",
      featuredTitle: "Four projects to present first.",
      featuredBody:
        "These case studies show the strongest current evidence across C#, software architecture, SQL, JavaScript, and web delivery.",
      journeyEyebrow: "Learning path",
      journeyTitle: "Education first. Progress every project.",
      notesEyebrow: "Technical notes",
      notesTitle: "What I am learning, explained simply.",
      roadmapEyebrow: "Next projects",
      roadmapTitle: "Five concepts. One evidence-first roadmap.",
      roadmapBody:
        "These are project concepts to build next, not completed work. CitéHub 2.0 and JobTrack are the priorities; each will enter the selected work only after code, tests, and a live demonstration exist.",
      contactEyebrow: "Start a conversation",
      contactTitle: "Have a project, a question, or a CO-OP opportunity?",
    },
    stats: [
      { value: "8", label: "verified project case studies" },
      { value: "10+", label: "tools used in coursework" },
      { value: "FR · EN", label: "working languages" },
      { value: "2027", label: "CO-OP availability" },
    ],
    skillLevels: {
      proficient: "Used regularly",
      intermediate: "Coursework ready",
      learning: "Currently learning",
    },
    learningPriorities: {
      "very-high": "Very high priority",
      high: "High priority",
      develop: "Develop next",
      targeted: "Targeted for some roles",
    },
    roadmapLabels: {
      concept: "Concept — not completed",
      problem: "Problem",
      priority: "Build priority",
      primary: "Priority 1",
      secondary: "Priority 2",
      explore: "Explore next",
    },
    projectFilters: {
      all: "All work",
      dotnet: "C# / .NET",
      android: "Android",
      sql: "SQL",
      web: "Web",
    },
    projectStatus: {
      complete: "Completed",
      academic: "Academic",
      planned: "Planned",
    },
    projectActions: {
      details: "View case study",
      close: "Close",
      github: "Open GitHub",
      demo: "Open live demo",
      unavailable: "Source link pending",
      overview: "Overview",
      role: "My role",
      challenge: "Challenge",
      outcome: "Outcome",
      features: "Highlights",
      architecture: "Architecture",
      validation: "Validation",
    },
    experience: [
      {
        date: "2026",
        title: "Software development — academic projects",
        company: "Collège La Cité · Ottawa",
        body: "Built coursework around object-oriented programming, Android, data, testing, version control, and technical documentation.",
      },
      {
        date: "Ongoing",
        title: "Computer Programming student",
        company: "Collège La Cité",
        body: "Developing a broad foundation in programming, software analysis, databases, mobile applications, and quality assurance.",
      },
    ],
    education: {
      school: "Collège La Cité",
      program: "Computer Programming",
      location: "Ottawa, Ontario",
      courses: [
        "Object-oriented programming",
        "Android mobile development",
        "Relational databases",
        "Software quality assurance",
        "Web development",
        "Git and GitHub",
      ],
      certification:
        "No professional certification is claimed yet. Evidence comes from projects, builds, and tested coursework.",
    },
    github: {
      eyebrow: "Public development",
      title: "A portfolio that grows with my work.",
      body: "Live public data comes directly from GitHub. Private coursework remains private.",
      repos: "Public repositories",
      followers: "Followers",
      updated: "Recently updated",
      loading: "Loading GitHub activity…",
      fallback: "GitHub is unavailable right now. The public profile is still accessible.",
      open: "Explore my GitHub",
    },
    notes: [
      {
        topic: "Android · Kotlin",
        title: "Keeping a WebView inside an application",
        summary:
          "How WebViewClient, Serializable extras, and layouts work together in a two-activity Android app.",
        body: [
          "An Intent can carry the selected record as Serializable data, but the receiving activity should still validate the expected type before rendering it. That keeps navigation explicit and makes state restoration easier to reason about.",
          "WebViewClient is the boundary that keeps clicked links inside the application instead of handing them to an external browser. The WebView remains the presentation detail; the selected model and navigation arguments stay owned by the Kotlin activity.",
          "In the periodic-table project, the practical sequence is local JSON → parsed model → BaseAdapter → detail activity → WebView. Testing that path in both orientations catches the most common state and navigation regressions.",
        ],
      },
      {
        topic: "C# · OOP",
        title: "Thinking in objects, not in screens",
        summary:
          "A practical view of classes, responsibilities, validation, and persistence in a college project.",
        body: [
          "A reservation model should own its data, while conflict validation belongs in a focused service or domain rule. The user interface should request an operation, not duplicate the scheduling rules.",
          "Separating a JSON repository from the domain model keeps storage replaceable. A later SQL Server or API implementation can change persistence without rewriting every booking rule.",
          "The useful test is behavioral: valid reservations succeed, overlapping reservations fail, cancellation changes state predictably, and saved data can be loaded again.",
        ],
      },
      {
        topic: "SQL · Data",
        title: "Turning business rules into reliable queries",
        summary:
          "Why constraints, joins, grouping, and explicit validation matter before building a dashboard.",
        body: [
          "Start with the business grain: one row per client, contract, storm event, or assignment. Primary keys and foreign keys protect that meaning before a report is written.",
          "Join only the tables needed for the question, then aggregate at a deliberate level. Costs and revenue can be misleading when a one-to-many join duplicates rows before SUM is applied.",
          "A dashboard should come after repeatable SQL answers. For Snow Operations, validating each relationship and result makes a future Power BI or web report explainable.",
        ],
      },
      {
        topic: "SQL · Python · C# · AI",
        title: "Four layers of a data-driven application",
        summary:
          "A practical mental model: trustworthy tables, validated services, useful interfaces, and AI grounded in evidence.",
        body: [
          "The first layer is trustworthy data: explicit schema, constraints, and repeatable inputs. The second is a validated service that exposes allowed operations instead of letting a user or model touch tables directly.",
          "The interface then presents one useful task at a time. An AI feature belongs behind the same service boundary and should cite or retrieve visible source evidence rather than inventing an answer.",
          "This layered model is a design goal for future full-stack projects, not a claim that the roadmap concepts are already implemented.",
        ],
      },
    ],
    terminal: {
      title: "Try a command",
      placeholder: "Type help and press Enter",
      welcome: "Portfolio shell ready. Type “help” to begin.",
      help: "Commands: help · skills · projects · contact · clear",
      skills: "C# · Java · Kotlin · JavaScript · SQL · Android · Git",
      projects: "CitéHub · BRÉVANO · Snow Operations · CV Generator · Android projects · Portfolio",
      contact: "GitHub: github.com/khaledabidi42-lgtm",
      unknown: "Command not found. Try “help”.",
    },
    contact: {
      name: "Full name",
      email: "Work email",
      company: "Company",
      message: "Message",
      submit: "Prepare message",
      copied:
        "Your message was copied. Open the GitHub profile to connect with Khaled.",
      sent: "Your email application is ready with the message.",
      missingEmail:
        "A public email has not been added yet; GitHub is the available direct contact.",
      copyFailed:
        "Clipboard access was blocked. Copy the prepared message below and open Khaled’s GitHub profile.",
      manualCopy: "Prepared message",
      privacy: "No information is stored by this portfolio.",
      direct: "Connect on GitHub",
    },
    footer: {
      availability: "Open to CO-OP opportunities · May–December 2027",
      source: "Built with Next.js and TypeScript.",
    },
  },
  fr: {
    nav: {
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      journey: "Parcours",
      writing: "Notes",
      roadmap: "Feuille de route",
      contact: "Contact",
      github: "GitHub",
    },
    hero: {
      eyebrow: "Disponible en stage CO-OP",
      period: "mai – décembre 2027",
      greeting: "Bonjour, je suis",
      role: "Développeur logiciel | Étudiant en programmation informatique",
      intro:
        "Je construis des solutions logicielles fiables avec C#, .NET, SQL, Android et les technologies Web modernes.",
      location: "Ottawa · Gatineau · Kanata, Canada",
      projectCta: "Voir mes projets",
      cvCta: "Télécharger le CV",
      cvPageCta: "Voir le CV complet",
      contactCta: "Me contacter",
    },
    section: {
      aboutEyebrow: "Un peu de moi",
      aboutTitle: "Transformer les cours en logiciels concrets.",
      aboutBody:
        "Je suis Khaled Abidi, étudiant en programmation informatique au Collège La Cité à Ottawa. J’aime transformer un problème concret en application structurée, surtout lorsque la programmation orientée objet, Android, SQL et une interface claire se rencontrent.",
      aboutStrengths: [
        "Décomposer les problèmes en responsabilités claires",
        "Tester les états, validations et cas d’échec",
        "Documenter les décisions et les compromis",
      ],
      skillsEyebrow: "Outils techniques",
      skillsTitle: "Des technologies apprises en construisant.",
      skillsBody:
        "Les niveaux indiquent ma contribution actuelle. Les projets et les laboratoires servent de preuves; aucun pourcentage artificiel.",
      focusEyebrow: "Priorités marché",
      focusTitle: "Un plan d’apprentissage lié aux emplois logiciels au Canada.",
      projectsEyebrow: "Projets sélectionnés",
      projectsTitle: "Des projets liés à de vrais problèmes.",
      projectsBody:
        "Les travaux terminés sont identifiés comme académiques. Les idées futures restent clairement séparées des projets réalisés.",
      featuredEyebrow: "À voir d’abord",
      featuredTitle: "Les quatre projets à mettre en avant.",
      featuredBody:
        "Ces études de cas démontrent le mieux mes preuves actuelles en C#, architecture logicielle, SQL, JavaScript et livraison Web.",
      journeyEyebrow: "Parcours",
      journeyTitle: "L’école d’abord. Des progrès à chaque projet.",
      notesEyebrow: "Notes techniques",
      notesTitle: "Ce que j’apprends, expliqué simplement.",
      roadmapEyebrow: "Prochains projets",
      roadmapTitle: "Cinq concepts. Une feuille de route fondée sur des preuves.",
      roadmapBody:
        "Ces idées sont des projets à construire, pas des réalisations terminées. CitéHub 2.0 et JobTrack sont prioritaires; chacun n’entrera dans les projets terminés qu’après le code, les tests et une démonstration en ligne.",
      contactEyebrow: "Démarrer une conversation",
      contactTitle: "Un projet, une question ou une occasion CO-OP ?",
    },
    stats: [
      { value: "8", label: "études de projets vérifiées" },
      { value: "10+", label: "outils utilisés en cours" },
      { value: "FR · EN", label: "langues de travail" },
      { value: "2027", label: "disponibilité CO-OP" },
    ],
    skillLevels: {
      proficient: "Utilisé régulièrement",
      intermediate: "Applicable en laboratoire",
      learning: "En apprentissage",
    },
    learningPriorities: {
      "very-high": "Priorité très élevée",
      high: "Priorité élevée",
      develop: "À développer",
      targeted: "Ciblé pour certains postes",
    },
    roadmapLabels: {
      concept: "Concept — non terminé",
      problem: "Problème",
      priority: "Priorité de réalisation",
      primary: "Priorité 1",
      secondary: "Priorité 2",
      explore: "À explorer",
    },
    projectFilters: {
      all: "Tous",
      dotnet: "C# / .NET",
      android: "Android",
      sql: "SQL",
      web: "Web",
    },
    projectStatus: {
      complete: "Terminé",
      academic: "Académique",
      planned: "Prévu",
    },
    projectActions: {
      details: "Voir l’étude de cas",
      close: "Fermer",
      github: "Ouvrir GitHub",
      demo: "Ouvrir la démo",
      unavailable: "Code source à ajouter",
      overview: "Vue d’ensemble",
      role: "Mon rôle",
      challenge: "Défi",
      outcome: "Résultat",
      features: "Points forts",
      architecture: "Architecture",
      validation: "Validation",
    },
    experience: [
      {
        date: "2026",
        title: "Développement logiciel — projets académiques",
        company: "Collège La Cité · Ottawa",
        body: "Projets autour de la programmation orientée objet, Android, des données, des tests, de Git et de la documentation technique.",
      },
      {
        date: "En cours",
        title: "Étudiant en programmation informatique",
        company: "Collège La Cité",
        body: "Développement d’une base solide en programmation, analyse logicielle, bases de données, applications mobiles et assurance qualité.",
      },
    ],
    education: {
      school: "Collège La Cité",
      program: "Programmation informatique",
      location: "Ottawa, Ontario",
      courses: [
        "Programmation orientée objet",
        "Développement mobile Android",
        "Bases de données relationnelles",
        "Assurance qualité logicielle",
        "Développement Web",
        "Git et GitHub",
      ],
      certification:
        "Aucune certification professionnelle n’est revendiquée pour l’instant. Les preuves viennent des projets, builds et laboratoires vérifiés.",
    },
    github: {
      eyebrow: "Développement public",
      title: "Un portfolio qui évolue avec mon travail.",
      body: "Les données publiques sont chargées directement depuis GitHub. Les travaux privés restent privés.",
      repos: "Dépôts publics",
      followers: "Abonnés",
      updated: "Mis à jour récemment",
      loading: "Chargement de l’activité GitHub…",
      fallback: "GitHub est temporairement indisponible. Le profil public reste accessible.",
      open: "Explorer mon GitHub",
    },
    notes: [
      {
        topic: "Android · Kotlin",
        title: "Garder une page Web dans une application",
        summary:
          "Comment WebViewClient, les extras Serializable et les layouts travaillent ensemble dans une application à deux activités.",
        body: [
          "Un Intent peut transporter l’enregistrement choisi sous forme Serializable, mais l’activité de destination doit encore valider le type attendu avant l’affichage. La navigation reste ainsi explicite et la restauration d’état devient plus prévisible.",
          "WebViewClient garde les liens ouverts à l’intérieur de l’application au lieu de les confier à un navigateur externe. La WebView présente le contenu; le modèle choisi et les arguments de navigation restent la responsabilité de l’activité Kotlin.",
          "Dans le projet de tableau périodique, le parcours est JSON local → modèle → BaseAdapter → activité détaillée → WebView. Le tester dans les deux orientations permet de détecter les régressions d’état et de navigation.",
        ],
      },
      {
        topic: "C# · POO",
        title: "Penser en objets, pas seulement en écrans",
        summary:
          "Une approche pratique des classes, responsabilités, validations et mécanismes de persistance.",
        body: [
          "Un modèle de réservation doit porter ses données, tandis que la détection de conflit appartient à un service ou à une règle métier ciblée. L’interface demande une opération sans recopier les règles d’horaire.",
          "Séparer le dépôt JSON du modèle de domaine rend le stockage remplaçable. Une future base SQL Server ou une API pourrait changer la persistance sans réécrire toutes les règles de réservation.",
          "Le test utile porte sur le comportement : une réservation valide réussit, un chevauchement échoue, l’annulation change l’état de façon prévisible et les données sauvegardées peuvent être relues.",
        ],
      },
      {
        topic: "SQL · Données",
        title: "Transformer une règle métier en requête fiable",
        summary:
          "Pourquoi les contraintes, jointures, regroupements et validations sont essentiels avant un tableau de bord.",
        body: [
          "Commencer par le grain métier : une ligne par client, contrat, tempête ou affectation. Les clés primaires et étrangères protègent ce sens avant même l’écriture d’un rapport.",
          "Joindre uniquement les tables nécessaires à la question, puis agréger à un niveau défini. Les coûts et revenus deviennent trompeurs si une relation un-à-plusieurs duplique les lignes avant SUM.",
          "Un tableau de bord vient après des réponses SQL répétables. Dans Snow Operations, valider chaque relation et chaque résultat rend un futur rapport Power BI ou Web explicable.",
        ],
      },
      {
        topic: "SQL · Python · C# · IA",
        title: "Les quatre couches d’une application pilotée par les données",
        summary:
          "Un modèle pratique : tables fiables, services validés, interfaces utiles et IA fondée sur des preuves.",
        body: [
          "La première couche est une base fiable : schéma explicite, contraintes et données répétables. La deuxième est un service validé qui expose les opérations permises au lieu de laisser un utilisateur ou un modèle toucher directement aux tables.",
          "L’interface présente ensuite une tâche utile à la fois. Une fonction d’IA reste derrière la même frontière de service et devrait citer ou récupérer une preuve visible au lieu d’inventer une réponse.",
          "Ce modèle en couches est un objectif pour les futurs projets full-stack, pas une affirmation que les concepts de la feuille de route sont déjà réalisés.",
        ],
      },
    ],
    terminal: {
      title: "Essaie une commande",
      placeholder: "Écris help puis Entrée",
      welcome: "Terminal du portfolio prêt. Écris « help ».",
      help: "Commandes : help · skills · projects · contact · clear",
      skills: "C# · Java · Kotlin · JavaScript · SQL · Android · Git",
      projects: "CitéHub · BRÉVANO · Déneigement · Générateur de CV · Projets Android · Portfolio",
      contact: "GitHub : github.com/khaledabidi42-lgtm",
      unknown: "Commande inconnue. Essaie « help ».",
    },
    contact: {
      name: "Nom complet",
      email: "Courriel professionnel",
      company: "Entreprise",
      message: "Message",
      submit: "Préparer le message",
      copied:
        "Ton message a été copié. Ouvre le profil GitHub pour joindre Khaled.",
      sent: "Ton application de courriel est prête avec le message.",
      missingEmail:
        "Aucun courriel public n’a encore été ajouté; GitHub reste le contact direct.",
      copyFailed:
        "L’accès au presse-papiers est bloqué. Copie le message préparé ci-dessous, puis ouvre le profil GitHub.",
      manualCopy: "Message préparé",
      privacy: "Ce portfolio ne stocke aucune information.",
      direct: "Contacter sur GitHub",
    },
    footer: {
      availability: "Ouvert aux stages CO-OP · mai–décembre 2027",
      source: "Conçu avec Next.js et TypeScript.",
    },
  },
} satisfies Record<Language, unknown>;

export const skillGroups: {
  title: LocalizedText;
  evidence: LocalizedText;
  skills: Skill[];
}[] = [
  {
    title: { en: "Programming", fr: "Programmation" },
    evidence: {
      en: "CitéHub, Android labs, and the live web projects.",
      fr: "CitéHub, laboratoires Android et projets Web en ligne.",
    },
    skills: [
      { name: "C#", level: "intermediate" },
      { name: "Java", level: "intermediate" },
      { name: "Kotlin", level: "intermediate" },
      { name: "JavaScript", level: "intermediate" },
      { name: "TypeScript", level: "intermediate" },
      { name: "Python", level: "learning" },
    ],
  },
  {
    title: { en: "Web & mobile", fr: "Web et mobile" },
    evidence: {
      en: "BRÉVANO, this portfolio, CV Generator, and three Android apps.",
      fr: "BRÉVANO, ce portfolio, le Générateur de CV et trois applications Android.",
    },
    skills: [
      { name: "HTML / CSS", level: "intermediate" },
      { name: "React", level: "learning" },
      { name: "Next.js", level: "learning" },
      { name: "Android Studio", level: "intermediate" },
      { name: "XML Views", level: "proficient" },
    ],
  },
  {
    title: { en: "Data & backend", fr: "Données et backend" },
    evidence: {
      en: "Snow Operations, CitéHub JSON persistence, and Android model parsing.",
      fr: "Snow Operations, persistance JSON de CitéHub et modèles Android.",
    },
    skills: [
      { name: "SQL", level: "intermediate" },
      { name: "SQL Server", level: "intermediate" },
      { name: "JSON", level: "proficient" },
      { name: ".NET fundamentals", level: "intermediate" },
      { name: "REST APIs", level: "learning" },
    ],
  },
  {
    title: { en: "Engineering tools", fr: "Outils d’ingénierie" },
    evidence: {
      en: "GitHub Pages deployments, SSMS labs, QA scenarios, and documented builds.",
      fr: "Déploiements GitHub Pages, laboratoires SSMS, scénarios QA et builds documentés.",
    },
    skills: [
      { name: "Git / GitHub", level: "intermediate" },
      { name: "Visual Studio", level: "intermediate" },
      { name: "VS Code", level: "proficient" },
      { name: "SSMS", level: "intermediate" },
      { name: "Unit testing", level: "intermediate" },
      { name: "Docker / CI/CD", level: "learning" },
    ],
  },
];

export const learningPriorities = [
  {
    priority: "very-high" as const,
    title: { en: "Core job-ready stack", fr: "Socle directement applicable" },
    body: {
      en: "Deepen C#/.NET, SQL Server, Git, and REST APIs through complete applications with tests and deployment.",
      fr: "Approfondir C#/.NET, SQL Server, Git et les API REST dans des applications complètes avec tests et déploiement.",
    },
    items: ["C#", ".NET", "SQL Server", "Git", "REST APIs"],
  },
  {
    priority: "high" as const,
    title: { en: "Full-stack breadth", fr: "Polyvalence full-stack" },
    body: {
      en: "Use Python, React, and TypeScript to connect useful interfaces to validated services and data.",
      fr: "Utiliser Python, React et TypeScript pour relier des interfaces utiles à des services et des données validés.",
    },
    items: ["Python", "React", "TypeScript"],
  },
  {
    priority: "develop" as const,
    title: { en: "Delivery and cloud foundations", fr: "Livraison et bases cloud" },
    body: {
      en: "Add containers, repeatable CI/CD, Azure or AWS, and practical AI integration without overstating experience.",
      fr: "Ajouter les conteneurs, le CI/CD reproductible, Azure ou AWS et une intégration pratique de l’IA sans surévaluer l’expérience.",
    },
    items: ["Docker", "CI/CD", "Azure / AWS", "AI integration"],
  },
  {
    priority: "targeted" as const,
    title: { en: "Kanata technology roles", fr: "Postes technologiques de Kanata" },
    body: {
      en: "Build targeted C/C++ and networking evidence for roles in telecommunications and network-focused teams.",
      fr: "Développer des preuves ciblées en C/C++ et en réseaux pour les équipes de télécommunications et de surveillance réseau.",
    },
    items: ["C / C++", "TCP/IP", "Linux", "Networking"],
  },
];

export const projects: Project[] = [
  {
    id: "citehub",
    title: "CitéHub",
    eyebrow: {
      en: "Campus resource management",
      fr: "Gestion des ressources du campus",
    },
    summary: {
      en: "A C# academic system for bookings, resources, conflict detection, and JSON persistence.",
      fr: "Un système académique en C# pour les réservations, les ressources, les conflits horaires et la persistance JSON.",
    },
    description: {
      en: "CitéHub models the main workflow of a campus reservation service: resources are registered, requests are validated, conflicts are detected, and data is saved in a structured format.",
      fr: "CitéHub modélise le fonctionnement d’un service de réservation : les ressources sont enregistrées, les demandes validées, les conflits détectés et les données sauvegardées dans un format structuré.",
    },
    category: "dotnet",
    status: "academic",
    technologies: ["C#", ".NET", "JSON", "OOP", "Git"],
    features: {
      en: [
        "Students, staff, and reservable resources",
        "Booking, cancellation, and conflict rules",
        "Priority handling and validation",
        "JSON persistence and documentation",
      ],
      fr: [
        "Étudiants, personnel et ressources réservables",
        "Réservation, annulation et conflits",
        "Priorités et validations",
        "Persistance JSON et documentation",
      ],
    },
    role: {
      en: "Academic team project contribution focused on object design, business rules, and maintainable C# code.",
      fr: "Contribution de projet académique axée sur la conception objet, les règles métier et un code C# maintenable.",
    },
    challenge: {
      en: "Preventing two reservations from claiming the same resource and time while keeping the model easy to extend.",
      fr: "Empêcher deux réservations de prendre la même ressource au même moment tout en gardant un modèle extensible.",
    },
    outcome: {
      en: "A structured console prototype that demonstrates domain modeling, validation, and explicit persistence.",
      fr: "Un prototype console structuré démontrant la modélisation, la validation et la persistance explicite.",
    },
    architecture: {
      en: "Console workflow → C# domain and validation → reservation rules → JSON repository → documented scenarios.",
      fr: "Parcours console → domaine et validation C# → règles de réservation → dépôt JSON → scénarios documentés.",
    },
    tests: {
      en: "Academic scenarios covering valid bookings, conflicts, cancellation, priority rules, and persistence.",
      fr: "Scénarios académiques couvrant réservations valides, conflits, annulations, priorités et persistance.",
    },
    accent: "#6C8CFF",
    code: "01",
    featuredOrder: 1,
    highlight: {
      en: "Software architecture and C#",
      fr: "Architecture logicielle et C#",
    },
  },
  {
    id: "number-name-reveal",
    title: "Number Name Reveal",
    eyebrow: {
      en: "Android · Kotlin · View state",
      fr: "Android · Kotlin · État d’interface",
    },
    summary: {
      en: "A Kotlin Android app that reveals or hides six preset names from numbered image controls.",
      fr: "Une application Android en Kotlin qui affiche ou masque six noms prédéfinis à partir d’images numérotées.",
    },
    description: {
      en: "The single-screen app connects six numbered images to independent name rows. Tapping a number toggles its associated name, and the visibility state is restored when Android recreates the activity.",
      fr: "Cette application sur un seul écran relie six images numérotées à des lignes de noms indépendantes. Toucher un chiffre affiche ou masque son nom, et l’état reste conservé après la recréation de l’activité par Android.",
    },
    category: "android",
    status: "academic",
    technologies: ["Kotlin", "Android", "ImageView", "ConstraintLayout"],
    features: {
      en: [
        "Six independent reveal and hide controls",
        "Preset names linked to numbered images",
        "Visibility state restoration after recreation",
        "Android 8.0+ support",
      ],
      fr: [
        "Six contrôles indépendants d’affichage",
        "Noms prédéfinis liés aux images numérotées",
        "Restauration de l’état après recréation",
        "Prise en charge d’Android 8.0 et plus",
      ],
    },
    role: {
      en: "Implemented the single-screen interaction, individual visibility rules, and saved-state behavior in Kotlin.",
      fr: "Implémentation de l’interaction sur un écran, des règles d’affichage individuelles et de la restauration d’état en Kotlin.",
    },
    challenge: {
      en: "Keeping each numbered control independent while restoring all visible names after an activity recreation.",
      fr: "Conserver l’indépendance de chaque contrôle tout en restaurant les noms visibles après une recréation de l’activité.",
    },
    outcome: {
      en: "An emulator-verified academic app with working reveal, hide, and state-restoration flows.",
      fr: "Une application académique vérifiée dans l’émulateur avec affichage, masquage et restauration d’état fonctionnels.",
    },
    architecture: {
      en: "ConstraintLayout controls → MainActivity click handling → independent row visibility → saved instance state.",
      fr: "Contrôles ConstraintLayout → gestion des clics dans MainActivity → visibilité indépendante → état sauvegardé.",
    },
    tests: {
      en: "Emulator checks for each toggle, mixed visible states, and activity recreation.",
      fr: "Vérifications dans l’émulateur pour chaque bascule, les états mixtes et la recréation de l’activité.",
    },
    accent: "#F472B6",
    code: "06",
    repositoryUrl: "https://github.com/khaledabidi42-lgtm/number-name-reveal-android",
  },
  {
    id: "student-list",
    title: "Student List",
    eyebrow: {
      en: "Android · Kotlin · Navigation",
      fr: "Android · Kotlin · Navigation",
    },
    summary: {
      en: "A Kotlin Android app for adding, removing, viewing, and resetting a shuffled list of 20 sample students.",
      fr: "Une application Android en Kotlin pour ajouter, retirer, consulter et réinitialiser une liste mélangée de 20 étudiants fictifs.",
    },
    description: {
      en: "Student List keeps a shuffled source queue and a displayed list. The floating action button adds the next name, a tap removes a visible entry, a long press opens its detail screen, and the reset menu starts a fresh flow.",
      fr: "Student List conserve une file mélangée et une liste affichée. Le bouton flottant ajoute le prochain nom, un appui retire une entrée visible, un appui long ouvre son détail et le menu réinitialise le parcours.",
    },
    category: "android",
    status: "academic",
    technologies: ["Kotlin", "Android", "View Binding", "Navigation"],
    features: {
      en: [
        "Twenty shuffled sample names",
        "Incremental add and tap-to-remove actions",
        "Long-press detail navigation",
        "Reset action with instance-state restoration",
      ],
      fr: [
        "Vingt noms d’exemple mélangés",
        "Ajout progressif et retrait par appui",
        "Navigation détaillée par appui long",
        "Réinitialisation et restauration d’état",
      ],
    },
    role: {
      en: "Implemented list state, View Binding interactions, Navigation-based detail flow, and reset behavior.",
      fr: "Implémentation de l’état des listes, des interactions View Binding, de la navigation détaillée et de la réinitialisation.",
    },
    challenge: {
      en: "Separating the remaining queue from the displayed list while preserving the current screen state during activity recreation.",
      fr: "Séparer la file restante de la liste affichée tout en conservant l’état courant pendant la recréation de l’activité.",
    },
    outcome: {
      en: "An emulator-verified list workflow covering add, remove, detail navigation, and reset.",
      fr: "Un parcours vérifié dans l’émulateur couvrant ajout, retrait, navigation détaillée et réinitialisation.",
    },
    architecture: {
      en: "Shuffled source queue → visible list state → View Binding actions → Navigation component → detail activity.",
      fr: "File source mélangée → état de liste affichée → actions View Binding → composant Navigation → activité détaillée.",
    },
    tests: {
      en: "Emulator flows for add, remove, long-press navigation, reset, and instance-state restoration.",
      fr: "Parcours émulateur pour ajout, retrait, navigation longue, réinitialisation et restauration d’état.",
    },
    accent: "#60A5FA",
    code: "07",
    repositoryUrl: "https://github.com/khaledabidi42-lgtm/student-list-android",
  },
  {
    id: "periodic-elements",
    title: "Periodic Table Reference",
    eyebrow: {
      en: "Android · Kotlin · WebView",
      fr: "Android · Kotlin · WebView",
    },
    summary: {
      en: "A native Android grid that loads 119 supplied records, shows six properties, and opens the related Wikipedia page.",
      fr: "Une grille Android native qui charge 119 enregistrements fournis, affiche six propriétés et ouvre la page Wikipédia associée.",
    },
    description: {
      en: "This native Kotlin app reads a local JSON file from assets, builds a GridView with a custom BaseAdapter, and opens each record in WebView. The supplied dataset has 118 officially recognized elements plus Ununennium, a hypothetical element 119 entry.",
      fr: "Cette application Kotlin native lit un JSON local, construit un GridView avec BaseAdapter et ouvre chaque fiche dans WebView. Les données fournies contiennent les 118 éléments reconnus et l’Ununennium, une entrée hypothétique pour l’élément 119.",
    },
    category: "android",
    status: "academic",
    technologies: ["Kotlin", "Android", "BaseAdapter", "ConstraintLayout", "JSON"],
    features: {
      en: [
        "Immediate loading from local JSON",
        "GridView with six visible properties",
        "Explicit Intent and Serializable transfer",
        "Portrait and landscape layouts",
      ],
      fr: [
        "Chargement immédiat depuis un JSON local",
        "GridView avec six propriétés visibles",
        "Intent explicite et transfert Serializable",
        "Layouts portrait et paysage",
      ],
    },
    role: {
      en: "Implemented the complete app flow, layouts, menus, data handling, adapter, navigation, and WebView integration.",
      fr: "Implémentation complète du parcours, des layouts, menus, données, adaptateur, navigation et intégration WebView.",
    },
    challenge: {
      en: "Keeping the interface readable and functional in portrait and landscape while preserving the selected element after recreation.",
      fr: "Garder l’interface lisible et fonctionnelle en portrait et paysage tout en conservant l’élément sélectionné après recréation.",
    },
    outcome: {
      en: "A tested debug build with all 119 supplied records, explicit clarification of the hypothetical 119th entry, working menus, orientation support, and internal Wikipedia navigation.",
      fr: "Une version de test avec les 119 enregistrements fournis, une clarification explicite de l’entrée 119 hypothétique, des menus, l’orientation et la navigation Wikipédia interne.",
    },
    architecture: {
      en: "Local JSON assets → model parsing → BaseAdapter/GridView → detail activity → WebView with explicit Intent data.",
      fr: "Assets JSON locaux → analyse des modèles → BaseAdapter/GridView → activité détaillée → WebView avec Intent explicite.",
    },
    tests: {
      en: "Debug build checks for 119 supplied records, the explicit 118-recognized plus hypothetical-119 distinction, both orientations, menus, transfer, and WebView navigation.",
      fr: "Version debug vérifiée avec 119 entrées fournies, la distinction entre 118 éléments reconnus et le 119 hypothétique, deux orientations, menus, transfert et WebView.",
    },
    accent: "#2DD4BF",
    code: "08",
    repositoryUrl: "https://github.com/khaledabidi42-lgtm/periodic-table-reference-android",
  },
  {
    id: "snow-operations",
    title: "Snow Operations",
    eyebrow: {
      en: "Relational data · SQL Server",
      fr: "Données relationnelles · SQL Server",
    },
    summary: {
      en: "A SQL coursework model for clients, contracts, storm events, operators, costs, and revenue.",
      fr: "Un modèle SQL de cours pour les clients, contrats, tempêtes, opérateurs, coûts et revenus.",
    },
    description: {
      en: "The project explores the database design of a snow-removal operation, from normalized entities and constraints to joins, grouping, and operational reporting.",
      fr: "Le projet explore la conception d’une base de données de déneigement, des entités normalisées aux contraintes, jointures, regroupements et rapports.",
    },
    category: "sql",
    status: "academic",
    technologies: ["SQL Server", "T-SQL", "DDL", "Joins", "GROUP BY"],
    features: {
      en: [
        "Client, contract, storm, and operator entities",
        "Keys, constraints, and relationships",
        "Operational joins and aggregate reports",
        "Cost and revenue questions",
      ],
      fr: [
        "Entités client, contrat, tempête et opérateur",
        "Clés, contraintes et relations",
        "Jointures et rapports agrégés",
        "Questions de coûts et revenus",
      ],
    },
    role: {
      en: "Designed and queried relational structures using the concepts practiced in database labs.",
      fr: "Conception et interrogation de structures relationnelles selon les notions pratiquées en laboratoire.",
    },
    challenge: {
      en: "Keeping the schema aligned with real business rules and producing reports that remain readable.",
      fr: "Aligner le schéma sur les règles métier et produire des rapports lisibles.",
    },
    outcome: {
      en: "A strong foundation for a future ASP.NET Core dashboard with verified SQL questions and results.",
      fr: "Une base solide pour un futur tableau de bord ASP.NET Core avec des requêtes SQL vérifiées.",
    },
    architecture: {
      en: "Normalized SQL entities → keys and constraints → business-rule joins → GROUP BY revenue and cost reports.",
      fr: "Entités SQL normalisées → clés et contraintes → jointures métier → rapports GROUP BY des revenus et coûts.",
    },
    tests: {
      en: "Executed data questions, integrity checks, joins, and aggregate reports against representative coursework data.",
      fr: "Requêtes de données, contrôles d’intégrité, jointures et agrégats exécutés sur des données de laboratoire représentatives.",
    },
    accent: "#F8B84E",
    code: "03",
    featuredOrder: 3,
    highlight: {
      en: "Relational databases and SQL",
      fr: "Bases de données et SQL",
    },
  },
  {
    id: "portfolio",
    title: "Developer Portfolio",
    eyebrow: {
      en: "Next.js · TypeScript · Accessibility",
      fr: "Next.js · TypeScript · Accessibilité",
    },
    summary: {
      en: "This bilingual, responsive portfolio with filtering, themes, GitHub data, a terminal, and a printable CV.",
      fr: "Ce portfolio bilingue et adaptatif avec filtres, thèmes, données GitHub, terminal et CV imprimable.",
    },
    description: {
      en: "The portfolio itself is a production-oriented web project: it combines content management, client interactions, live public API data, accessible components, and a print-ready resume.",
      fr: "Le portfolio est lui-même un projet Web orienté production : contenu centralisé, interactions client, API publique, composants accessibles et CV imprimable.",
    },
    category: "web",
    status: "complete",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Motion"],
    features: {
      en: [
        "French and English content",
        "Dark and light themes",
        "Project filters and case studies",
        "Live GitHub profile and printable CV",
      ],
      fr: [
        "Contenu français et anglais",
        "Thèmes sombre et clair",
        "Filtres et études de projet",
        "Profil GitHub en direct et CV imprimable",
      ],
    },
    role: {
      en: "Designed the visual system, information architecture, interactions, accessibility, and deployment-ready project structure.",
      fr: "Conception du système visuel, de l’architecture d’information, des interactions, de l’accessibilité et de la structure de déploiement.",
    },
    challenge: {
      en: "Presenting real evidence in under 30 seconds without hiding incomplete or unverified information.",
      fr: "Présenter des preuves réelles en moins de 30 secondes sans cacher les informations incomplètes ou non vérifiées.",
    },
    outcome: {
      en: "A fast single-page portfolio that can grow with future projects, articles, certifications, and a configured contact address.",
      fr: "Un portfolio rapide pouvant évoluer avec les futurs projets, articles, certifications et une adresse de contact configurée.",
    },
    architecture: {
      en: "Central TypeScript data → Next.js client components → Motion interactions → static export → GitHub Pages.",
      fr: "Données TypeScript centralisées → composants client Next.js → interactions Motion → export statique → GitHub Pages.",
    },
    tests: {
      en: "ESLint, TypeScript, production build, GitHub Actions deployment, desktop/mobile browser checks, and live link verification.",
      fr: "ESLint, TypeScript, build de production, déploiement GitHub Actions, tests navigateur et liens publics vérifiés.",
    },
    accent: "#C084FC",
    code: "05",
    repositoryUrl: "https://github.com/khaledabidi42-lgtm/khaledabidi42-lgtm.github.io",
    demoUrl: "https://khaledabidi42-lgtm.github.io/",
  },
  {
    id: "brevano",
    title: "BRÉVANO",
    eyebrow: {
      en: "Responsive café concept · Static web",
      fr: "Concept de café adaptatif · Web statique",
    },
    summary: {
      en: "A completed five-page café concept with a searchable menu, product quick views, and a persistent selection.",
      fr: "Un concept de café terminé en cinq pages avec catalogue filtrable, fiches produit et sélection persistante.",
    },
    description: {
      en: "BRÉVANO is a responsive HTML, CSS, and JavaScript demonstration for a Montréal café. It combines credited illustrative photography with clearly identified demo information, transparent CAD pricing, Bariolo-inspired references, and daily closing at 22:00.",
      fr: "BRÉVANO est une démonstration adaptative en HTML, CSS et JavaScript pour un café montréalais. Elle associe des photos d’illustration créditées à des informations de démonstration explicites, des prix transparents en dollars canadiens, des références inspirées de Bariolo et une fermeture à 22 h chaque jour.",
    },
    category: "web",
    status: "complete",
    technologies: ["HTML", "CSS", "JavaScript", "localStorage"],
    features: {
      en: [
        "Five static pages with responsive navigation",
        "Menu filtering, text search, and product quick views",
        "Persistent selection with quantities and copy-to-clipboard",
        "Credited photos, mille-feuille, ice cream, and Bariolo-inspired references",
        "Clearly marked demonstration hours, prices, and contact details",
      ],
      fr: [
        "Cinq pages statiques avec navigation adaptative",
        "Filtres, recherche textuelle et fiches produit rapides",
        "Sélection persistante avec quantités et copie de la liste",
        "Photos créditées, mille-feuille, glaces et références inspirées de Bariolo",
        "Horaires, prix et coordonnées clairement indiqués comme démonstration",
      ],
    },
    role: {
      en: "Built the five-page information architecture, responsive presentation, catalogue interactions, quick views, and persistent selection.",
      fr: "Conception de l’architecture sur cinq pages, de la présentation adaptative, des interactions du catalogue, des fiches rapides et de la sélection persistante.",
    },
    challenge: {
      en: "Giving the concept a polished commercial feel while clearly separating public references, illustrations, demo contacts, and unconfirmed prices.",
      fr: "Donner au concept une présentation commerciale soignée tout en distinguant clairement les références publiques, illustrations, contacts fictifs et prix à confirmer.",
    },
    outcome: {
      en: "A complete responsive static site with a usable catalogue flow and explicit disclaimers; the local selection is not a confirmed order.",
      fr: "Un site statique adaptatif complet avec un parcours de catalogue fonctionnel et des avertissements explicites; la sélection locale ne vaut pas commande confirmée.",
    },
    architecture: {
      en: "Five static HTML pages → shared responsive CSS → JavaScript filtering, dialog, selection, and localStorage → GitHub Pages.",
      fr: "Cinq pages HTML statiques → CSS adaptatif partagé → JavaScript pour filtres, dialogue, sélection et localStorage → GitHub Pages.",
    },
    tests: {
      en: "Browser verification for navigation, filters, search, quick view, persistent quantities, mobile layout, and local contact preview.",
      fr: "Navigation, filtres, recherche, fiches, quantités persistantes, mobile et aperçu local du contact vérifiés dans le navigateur.",
    },
    accent: "#D99A5B",
    code: "02",
    featuredOrder: 2,
    highlight: {
      en: "Web development and UX",
      fr: "Développement Web et UX",
    },
    previewImage: "/project-previews/brevano.webp",
    repositoryUrl: "https://github.com/khaledabidi42-lgtm/brevano-cafe",
    demoUrl: "https://khaledabidi42-lgtm.github.io/brevano-cafe/",
  },
  {
    id: "khaled-cv-generator",
    title: "Khaled Abidi — CV Generator",
    eyebrow: {
      en: "Responsive CV builder · Static web",
      fr: "Générateur de CV adaptatif · Web statique",
    },
    summary: {
      en: "A responsive HTML, CSS, and JavaScript CV builder with a live preview, dynamic sections, three themes, and print-to-PDF output.",
      fr: "Un générateur de CV adaptatif en HTML, CSS et JavaScript avec aperçu en direct, sections dynamiques, trois thèmes et impression PDF.",
    },
    description: {
      en: "This static browser-based CV builder turns editable profile, experience, education, and competency fields into a live document preview, with theme choices and a responsive print-ready layout.",
      fr: "Ce générateur de CV statique transforme les champs modifiables du profil, des expériences, de la formation et des compétences en aperçu en direct, avec plusieurs thèmes et une mise en page prête pour l’impression.",
    },
    category: "web",
    status: "complete",
    technologies: ["HTML", "CSS", "JavaScript", "Print CSS"],
    features: {
      en: [
        "Live CV preview while editing",
        "Dynamic experience and education rows",
        "Competency fields and three visual themes",
        "Responsive 390px layout",
        "Print and save-as-PDF workflow",
      ],
      fr: [
        "Aperçu du CV mis à jour en direct",
        "Lignes d’expérience et de formation dynamiques",
        "Compétences et trois thèmes visuels",
        "Mise en page adaptative à 390 px",
        "Impression et enregistrement en PDF",
      ],
    },
    role: {
      en: "Built the complete static CV editor, live preview, dynamic rows, theme system, responsive layout, and print workflow.",
      fr: "Réalisation complète de l’éditeur statique, de l’aperçu en direct, des lignes dynamiques, des thèmes, de la mise en page adaptative et de l’impression.",
    },
    challenge: {
      en: "Keeping the form and live CV synchronized while maintaining a usable narrow layout and a clean printed result.",
      fr: "Synchroniser le formulaire et le CV en direct tout en gardant une interface lisible sur petit écran et un rendu imprimé propre.",
    },
    outcome: {
      en: "A completed, publicly deployed CV generator with verified editing, responsive, theme, and PDF-printing flows.",
      fr: "Un générateur de CV terminé et déployé publiquement avec des parcours d’édition, de thèmes, d’affichage adaptatif et d’impression vérifiés.",
    },
    architecture: {
      en: "HTML form → JavaScript input events → CV module and dynamic DOM preview → responsive print CSS.",
      fr: "Formulaire HTML → événements JavaScript → module CV et aperçu DOM dynamique → CSS adaptatif d’impression.",
    },
    tests: {
      en: "Live update, dynamic rows, three themes, 390px responsive layout, print preview, and public GitHub Pages checks.",
      fr: "Mise à jour en direct, lignes dynamiques, trois thèmes, écran 390 px, aperçu d’impression et GitHub Pages vérifiés.",
    },
    accent: "#22D3EE",
    code: "04",
    featuredOrder: 4,
    highlight: {
      en: "JavaScript and interactive tooling",
      fr: "JavaScript et outils interactifs",
    },
    previewImage: "/project-previews/cv-generator.webp",
    repositoryUrl: "https://github.com/khaledabidi42-lgtm/khaled-cv-generator",
    demoUrl: "https://khaledabidi42-lgtm.github.io/khaled-cv-generator/",
  },
];

export const roadmapProjects: RoadmapProject[] = [
  {
    id: "citehub-2",
    title: "CitéHub 2.0",
    code: "01",
    eyebrow: {
      en: "Full-stack campus reservation platform",
      fr: "Plateforme full-stack de réservation campus",
    },
    problem: {
      en: "Students and staff need one reliable workflow to discover, reserve, and manage campus resources without schedule conflicts.",
      fr: "Les étudiants et le personnel ont besoin d’un seul parcours fiable pour trouver, réserver et gérer les ressources du campus sans conflit.",
    },
    summary: {
      en: "Evolve the academic prototype into an API-backed web application with durable data, roles, testing, and a documented deployment.",
      fr: "Faire évoluer le prototype académique en application Web connectée à une API avec données durables, rôles, tests et déploiement documenté.",
    },
    technologies: ["C#", "ASP.NET Core", "SQL Server", "React"],
    accent: "#6C8CFF",
    category: "dotnet",
    priority: "primary",
  },
  {
    id: "jobtrack",
    title: "JobTrack",
    code: "02",
    eyebrow: {
      en: "Application and interview tracker",
      fr: "Suivi des candidatures et entrevues",
    },
    problem: {
      en: "Job seekers need a dependable way to track applications, deadlines, interviews, reminders, and follow-ups in one place.",
      fr: "Les candidats ont besoin d’un outil fiable pour suivre candidatures, échéances, entrevues, rappels et suivis au même endroit.",
    },
    summary: {
      en: "Build a complete student-focused workflow with authentication, status transitions, recruiter notes, and personal reporting.",
      fr: "Construire un parcours complet pour étudiants avec authentification, transitions d’état, notes recruteurs et rapports personnels.",
    },
    technologies: ["C#", "React", "PostgreSQL", "REST API"],
    accent: "#3B82F6",
    category: "web",
    priority: "secondary",
  },
  {
    id: "document-assistant",
    title: "AI Document Assistant",
    code: "03",
    eyebrow: {
      en: "Grounded PDF question answering",
      fr: "Questions-réponses fondées sur PDF",
    },
    problem: {
      en: "Long documents are difficult to search when answers must remain tied to visible source passages.",
      fr: "Les longs documents sont difficiles à rechercher lorsque les réponses doivent rester liées à des passages sources visibles.",
    },
    summary: {
      en: "Experiment with document ingestion, retrieval, citations, and guarded AI responses through a practical FastAPI service.",
      fr: "Expérimenter l’ingestion, la recherche, les citations et des réponses IA encadrées dans un service FastAPI concret.",
    },
    technologies: ["Python", "FastAPI", "RAG", "AI API"],
    accent: "#A78BFA",
    category: "web",
    priority: "explore",
  },
  {
    id: "snow-dashboard",
    title: "Snow Operations Dashboard",
    code: "04",
    eyebrow: {
      en: "Operational data and reporting",
      fr: "Données opérationnelles et rapports",
    },
    problem: {
      en: "A snow-removal operation needs clear answers about storm costs, crew usage, client revenue, and service performance.",
      fr: "Une opération de déneigement doit répondre clairement sur les coûts, les équipes, les revenus clients et la performance.",
    },
    summary: {
      en: "Turn the existing SQL model into a documented reporting pipeline with reproducible data and a focused dashboard.",
      fr: "Transformer le modèle SQL existant en pipeline de rapports documenté avec données reproductibles et tableau de bord ciblé.",
    },
    technologies: ["SQL Server", "Power BI", "Python", "ETL"],
    accent: "#F8B84E",
    category: "data",
    priority: "explore",
  },
  {
    id: "network-monitor",
    title: "Network Monitor",
    code: "05",
    eyebrow: {
      en: "Service availability and performance",
      fr: "Disponibilité et performance des services",
    },
    problem: {
      en: "Small teams need a clear view of service availability, response times, and network failures before users report them.",
      fr: "Les petites équipes ont besoin d’une vue claire de la disponibilité, des temps de réponse et des pannes réseau avant les usagers.",
    },
    summary: {
      en: "Build a containerized monitoring tool with checks, status history, API data, and an operational dashboard.",
      fr: "Construire un outil conteneurisé avec contrôles, historique d’état, API et tableau de bord opérationnel.",
    },
    technologies: ["Python", "TCP/IP", "REST API", "Docker"],
    accent: "#22D3A7",
    category: "platform",
    priority: "explore",
  },
];
