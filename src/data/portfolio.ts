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
};

// Only accept a public Formspree form URL, not an email address or arbitrary endpoint.
const configuredFormEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || "https://formspree.io/f/xbgypogy";
const formspreeEndpoint = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(configuredFormEndpoint)
  ? configuredFormEndpoint
  : "";

export const profile = {
  name: "Khaled Abidi",
  shortName: "Khaled.",
  initials: "KA",
  location: "Ottawa, Ontario, Canada",
  availability: "May – December 2027",
  githubUser: "Khaled-Abidi-Tech",
  githubUrl: "https://github.com/Khaled-Abidi-Tech",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "https://www.linkedin.com/in/khaled-abidi",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  formspreeEndpoint,
};

export const copy = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      journey: "Journey",
      writing: "Notes",
      contact: "Contact",
      github: "GitHub",
    },
    hero: {
      eyebrow: "Available for Co-op",
      period: "May – December 2027",
      greeting: "Hi, I'm",
      role:
        "Software Developer | Computer Programming Student | Seeking CO-OP May–December 2027",
      intro:
        "Computer Programming student at Collège La Cité, building clear, reliable software across mobile, desktop, data, and the web.",
      location: "Ottawa, Ontario, Canada",
      projectCta: "Explore my work",
      cvCta: "View CV",
      atsCta: "Download ATS résumé (PDF)",
      contactCta: "Let's connect",
    },
    section: {
      aboutEyebrow: "A little about me",
      aboutTitle: "Turning coursework into practical software.",
      aboutBody:
        "I'm Khaled Abidi, a Computer Programming student at Collège La Cité in Ottawa. I enjoy translating concrete problems into structured applications, especially when object-oriented design, Android, SQL, and clear user interfaces meet.",
      skillsEyebrow: "Technical toolkit",
      skillsTitle: "Tools I am learning by building.",
      skillsBody:
        "Levels reflect where I can currently contribute. Projects and coursework remain the evidence; I avoid inflated percentages.",
      projectsEyebrow: "Selected work",
      projectsTitle: "Projects with a clear problem to solve.",
      projectsBody:
        "Completed coursework is marked academic. Planned ideas are kept separate, so every claim is easy to verify.",
      journeyEyebrow: "Learning path",
      journeyTitle: "Education first. Progress every project.",
      notesEyebrow: "Technical notes",
      notesTitle: "What I am learning, explained simply.",
      contactEyebrow: "Start a conversation",
      contactTitle: "Have a project, a question, or a CO-OP opportunity?",
    },
    stats: [
      { value: "8", label: "project case studies" },
      { value: "10+", label: "tools used in coursework" },
      { value: "FR · EN", label: "working languages" },
      { value: "2027", label: "CO-OP availability" },
    ],
    skillLevels: {
      proficient: "Used regularly",
      intermediate: "Coursework ready",
      learning: "Currently learning",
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
      demo: "Live demo",
      unavailable: "Source not yet published",
      privateSource: "Academic source kept private",
      overview: "Overview",
      role: "My role",
      challenge: "Challenge",
      outcome: "Outcome",
      features: "Highlights",
    },
    experience: [
      {
        date: "2026",
        title: "Software development — academic projects",
        company: "Collège La Cité · Ottawa",
        body: "Built coursework around object-oriented programming, Android, data, testing, version control, and technical documentation.",
      },
      {
        date: "May 2026 – Present",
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
      },
      {
        topic: "C# · OOP",
        title: "Thinking in objects, not in screens",
        summary:
          "A practical view of classes, responsibilities, validation, and persistence in a college project.",
      },
      {
        topic: "SQL · Data",
        title: "Turning business rules into reliable queries",
        summary:
          "Why constraints, joins, grouping, and explicit validation matter before building a dashboard.",
      },
    ],
    terminal: {
      title: "Try a command",
      placeholder: "Type help and press Enter",
      welcome: "Portfolio shell ready. Type “help” to begin.",
      help: "Commands: help · skills · projects · contact · clear",
      skills: "C# · Java · Kotlin · JavaScript · SQL · Android · Git",
      projects: "CitéHub · Periodic Elements · Snow Operations · BRÉVANO · Portfolio · CV Generator",
      contact: `LinkedIn: ${profile.linkedinUrl} · GitHub: ${profile.githubUrl}`,
      unknown: "Command not found. Try “help”.",
    },
    contact: {
      name: "Full name",
      email: "Work email",
      company: "Company",
      message: "Message",
      submit: "Open email draft",
      sendMessage: "Send message",
      sending: "Sending…",
      delivered: "Your message has been submitted. Thank you for reaching out!",
      deliveryFailed: "Your message could not be submitted. Please try again or contact Khaled on LinkedIn.",
      rateLimited: "Too many requests. Please try again later or contact Khaled on LinkedIn.",
      formspreePrivacy: "Your contact details and message are processed by Formspree to forward your inquiry.",
      copyMessage: "Copy message",
      copied: "Message copied, not sent. Open LinkedIn and paste your message to contact Khaled.",
      sent: "Your email application can open the draft. Review and send it to complete your message.",
      copyFailed: "Couldn't copy the message. You can copy your text manually and contact Khaled on LinkedIn.",
      privacy: "No information is stored by this portfolio.",
      direct: "Contact on LinkedIn",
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
      contact: "Contact",
      github: "GitHub",
    },
    hero: {
      eyebrow: "Disponible en stage CO-OP",
      period: "mai – décembre 2027",
      greeting: "Bonjour, je suis",
      role:
        "Développeur logiciel | Étudiant en programmation informatique | Recherche un stage CO-OP mai–décembre 2027",
      intro:
        "Étudiant en programmation informatique au Collège La Cité. Je construis des logiciels clairs et fiables sur mobile, ordinateur, données et Web.",
      location: "Ottawa, Ontario, Canada",
      projectCta: "Voir mes projets",
      cvCta: "Voir mon CV",
      atsCta: "Télécharger le CV ATS (PDF)",
      contactCta: "Me contacter",
    },
    section: {
      aboutEyebrow: "Un peu de moi",
      aboutTitle: "Transformer les cours en logiciels concrets.",
      aboutBody:
        "Je suis Khaled Abidi, étudiant en programmation informatique au Collège La Cité à Ottawa. J’aime transformer un problème concret en application structurée, surtout lorsque la programmation orientée objet, Android, SQL et une interface claire se rencontrent.",
      skillsEyebrow: "Outils techniques",
      skillsTitle: "Des technologies apprises en construisant.",
      skillsBody:
        "Les niveaux indiquent ma contribution actuelle. Les projets et les laboratoires servent de preuves; aucun pourcentage artificiel.",
      projectsEyebrow: "Projets sélectionnés",
      projectsTitle: "Des projets liés à de vrais problèmes.",
      projectsBody:
        "Les travaux terminés sont identifiés comme académiques. Les idées futures restent clairement séparées des projets réalisés.",
      journeyEyebrow: "Parcours",
      journeyTitle: "L’école d’abord. Des progrès à chaque projet.",
      notesEyebrow: "Notes techniques",
      notesTitle: "Ce que j’apprends, expliqué simplement.",
      contactEyebrow: "Démarrer une conversation",
      contactTitle: "Un projet, une question ou une occasion CO-OP ?",
    },
    stats: [
      { value: "8", label: "études de projets" },
      { value: "10+", label: "outils utilisés en cours" },
      { value: "FR · EN", label: "langues de travail" },
      { value: "2027", label: "disponibilité CO-OP" },
    ],
    skillLevels: {
      proficient: "Utilisé régulièrement",
      intermediate: "Applicable en laboratoire",
      learning: "En apprentissage",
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
      demo: "Démo en direct",
      unavailable: "Code source non publié",
      privateSource: "Code académique conservé privé",
      overview: "Vue d’ensemble",
      role: "Mon rôle",
      challenge: "Défi",
      outcome: "Résultat",
      features: "Points forts",
    },
    experience: [
      {
        date: "2026",
        title: "Développement logiciel — projets académiques",
        company: "Collège La Cité · Ottawa",
        body: "Projets autour de la programmation orientée objet, Android, des données, des tests, de Git et de la documentation technique.",
      },
      {
        date: "Mai 2026 – En cours",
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
      },
      {
        topic: "C# · POO",
        title: "Penser en objets, pas seulement en écrans",
        summary:
          "Une approche pratique des classes, responsabilités, validations et mécanismes de persistance.",
      },
      {
        topic: "SQL · Données",
        title: "Transformer une règle métier en requête fiable",
        summary:
          "Pourquoi les contraintes, jointures, regroupements et validations sont essentiels avant un tableau de bord.",
      },
    ],
    terminal: {
      title: "Essaie une commande",
      placeholder: "Écris help puis Entrée",
      welcome: "Terminal du portfolio prêt. Écris « help ».",
      help: "Commandes : help · skills · projects · contact · clear",
      skills: "C# · Java · Kotlin · JavaScript · SQL · Android · Git",
      projects: "CitéHub · Éléments périodiques · Déneigement · BRÉVANO · Portfolio · Générateur de CV",
      contact: `LinkedIn : ${profile.linkedinUrl} · GitHub : ${profile.githubUrl}`,
      unknown: "Commande inconnue. Essaie « help ».",
    },
    contact: {
      name: "Nom complet",
      email: "Courriel professionnel",
      company: "Entreprise",
      message: "Message",
      submit: "Ouvrir le brouillon de courriel",
      sendMessage: "Envoyer le message",
      sending: "Envoi en cours…",
      delivered: "Votre message a été transmis. Merci de votre intérêt !",
      deliveryFailed: "Votre message n’a pas pu être transmis. Réessayez ou contactez Khaled sur LinkedIn.",
      rateLimited: "Trop de demandes. Réessayez plus tard ou contactez Khaled sur LinkedIn.",
      formspreePrivacy: "Vos coordonnées et votre message sont traités par Formspree pour transmettre votre demande.",
      copyMessage: "Copier le message",
      copied: "Message copié, mais non envoyé. Ouvrez LinkedIn et collez votre message pour joindre Khaled.",
      sent: "Votre application de courriel peut ouvrir le brouillon. Vérifiez le message puis envoyez-le.",
      copyFailed: "La copie a échoué. Vous pouvez copier votre texte manuellement et joindre Khaled sur LinkedIn.",
      privacy: "Ce portfolio ne stocke aucune information.",
      direct: "Contacter sur LinkedIn",
    },
    footer: {
      availability: "Ouvert aux stages CO-OP · mai–décembre 2027",
      source: "Conçu avec Next.js et TypeScript.",
    },
  },
} satisfies Record<Language, unknown>;

export const skillGroups: { title: LocalizedText; skills: Skill[] }[] = [
  {
    title: { en: "Programming", fr: "Programmation" },
    skills: [
      { name: "C#", level: "intermediate" },
      { name: "Java", level: "intermediate" },
      { name: "Kotlin", level: "intermediate" },
      { name: "JavaScript", level: "intermediate" },
      { name: "Python", level: "learning" },
    ],
  },
  {
    title: { en: "Web & mobile", fr: "Web et mobile" },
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
    skills: [
      { name: "SQL", level: "intermediate" },
      { name: "SQL Server", level: "intermediate" },
      { name: "JSON", level: "proficient" },
      { name: ".NET fundamentals", level: "intermediate" },
      { name: "REST concepts", level: "learning" },
    ],
  },
  {
    title: { en: "Engineering tools", fr: "Outils d’ingénierie" },
    skills: [
      { name: "Git / GitHub", level: "intermediate" },
      { name: "Visual Studio", level: "intermediate" },
      { name: "VS Code", level: "proficient" },
      { name: "SSMS", level: "intermediate" },
      { name: "Unit testing", level: "intermediate" },
    ],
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
        "Priority handling, waiting list, and validation",
        "JSON persistence and documentation",
      ],
      fr: [
        "Étudiants, personnel et ressources réservables",
        "Réservation, annulation et conflits",
        "Priorités, file d’attente et validations",
        "Persistance JSON et documentation",
      ],
    },
    role: {
      en: "Designed the class diagram and implemented classes, interfaces, business rules, conflict detection, and JSON persistence in an academic team project.",
      fr: "Conception du diagramme de classes et implémentation des classes, interfaces, règles métier, détection des conflits et persistance JSON dans un projet académique en équipe.",
    },
    challenge: {
      en: "Preventing two reservations from claiming the same resource and time while keeping the model easy to extend.",
      fr: "Empêcher deux réservations de prendre la même ressource au même moment tout en gardant un modèle extensible.",
    },
    outcome: {
      en: "A structured console prototype that demonstrates domain modeling, validation, and explicit persistence.",
      fr: "Un prototype console structuré démontrant la modélisation, la validation et la persistance explicite.",
    },
    accent: "#6C8CFF",
    code: "01",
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
    accent: "#F472B6",
    code: "02",
    repositoryUrl: "https://github.com/Khaled-Abidi-Tech/number-name-reveal-android",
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
    accent: "#60A5FA",
    code: "03",
    repositoryUrl: "https://github.com/Khaled-Abidi-Tech/student-list-android",
  },
  {
    id: "periodic-elements",
    title: "Periodic Table Reference",
    eyebrow: {
      en: "Android · Kotlin · WebView",
      fr: "Android · Kotlin · WebView",
    },
    summary: {
      en: "A native Android grid that loads 119 supplied records, shows six properties, and opens each Wikipedia page.",
      fr: "Une grille Android native qui charge 119 enregistrements fournis, affiche six propriétés et ouvre chaque page Wikipédia.",
    },
    description: {
      en: "This native Kotlin app reads a local JSON file from assets, builds a GridView with a custom BaseAdapter, opens a second activity, and displays the selected Wikipedia page inside a WebView.",
      fr: "Cette application Kotlin native lit un fichier JSON depuis assets, construit un GridView avec BaseAdapter, ouvre une seconde activité et affiche la page Wikipédia choisie dans un WebView.",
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
      en: "A tested debug build with all 119 records, working menus, orientation support, and internal Wikipedia navigation.",
      fr: "Une version de test fonctionnelle avec les 119 enregistrements, menus, orientation et navigation Wikipédia interne.",
    },
    accent: "#2DD4BF",
    code: "04",
    repositoryUrl: "https://github.com/Khaled-Abidi-Tech/periodic-table-reference-android",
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
    accent: "#F8B84E",
    code: "05",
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
    accent: "#C084FC",
    code: "06",
    repositoryUrl: "https://github.com/Khaled-Abidi-Tech/khaled-abidi-tech.github.io",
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
    accent: "#D99A5B",
    code: "07",
    repositoryUrl: "https://github.com/Khaled-Abidi-Tech/brevano-cafe",
    demoUrl: "https://khaled-abidi-tech.github.io/brevano-cafe/",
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
    accent: "#22D3EE",
    code: "08",
    repositoryUrl: "https://github.com/Khaled-Abidi-Tech/khaled-cv-generator",
    demoUrl: "https://khaled-abidi-tech.github.io/khaled-cv-generator/",
  },
  {
    id: "jobtrack",
    title: "JobTrack",
    eyebrow: {
      en: "Planned CO-OP workflow app",
      fr: "Application CO-OP planifiée",
    },
    summary: {
      en: "A planned application for organizing job applications, interviews, reminders, and outcomes.",
      fr: "Une application prévue pour organiser candidatures, entrevues, rappels et résultats.",
    },
    description: {
      en: "JobTrack is a future project concept kept visible in the roadmap without being presented as completed work.",
      fr: "JobTrack est une idée de projet futur visible dans la feuille de route sans être présentée comme un travail terminé.",
    },
    category: "web",
    status: "planned",
    technologies: ["React", "ASP.NET Core", "PostgreSQL", "Authentication"],
    features: {
      en: [
        "Application status workflow",
        "Interview calendar and reminders",
        "Recruiter notes and follow-ups",
        "Personal conversion dashboard",
      ],
      fr: [
        "Suivi du statut des candidatures",
        "Calendrier et rappels d’entrevue",
        "Notes recruteurs et suivis",
        "Tableau de bord personnel",
      ],
    },
    role: {
      en: "Roadmap item planned as a complete full-stack student project.",
      fr: "Projet de feuille de route prévu comme application étudiante full-stack complète.",
    },
    challenge: {
      en: "Designing a workflow that is useful for students and simple enough to use every week.",
      fr: "Concevoir un parcours utile aux étudiants et assez simple pour être utilisé chaque semaine.",
    },
    outcome: {
      en: "A clearly marked next project rather than an invented completed product.",
      fr: "Un prochain projet clairement identifié, plutôt qu’un produit terminé inventé.",
    },
    accent: "#3B82F6",
    code: "09",
  },
];
