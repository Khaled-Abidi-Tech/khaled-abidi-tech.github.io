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
  status: "complete" | "academic" | "planned" | "prototype";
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
  email: "2758272@collegelacite.ca",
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
        "Software Development Student",
      intro:
        "Computer Programming at Collège La Cité. I build practical applications with C#, .NET, SQL, Android and web technologies.",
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
      projectsEyebrow: "Portfolio",
      projectsTitle: "Featured projects",
      moreProjects: "More completed projects",
      filteredProjects: "Projects",
      roadmapTitle: "Interactive prototype",
      projectsBody:
        "Three selected projects demonstrate different skills: .NET architecture, native Android and responsive web development. Explore all eight completed projects below.",
      journeyEyebrow: "Learning path",
      journeyTitle: "Education first. Progress every project.",
      notesEyebrow: "Technical notes",
      notesTitle: "Technical articles",
      readNote: "Read article",
      closeNote: "Close article",
      contactEyebrow: "Start a conversation",
      contactTitle: "Have a project, a question, or a CO-OP opportunity?",
    },
    stats: [
      { value: "8", label: "completed project case studies" },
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
      prototype: "Prototype",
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
        id: "android-webview",
        article: [
          {
            "heading": "The problem",
            "body": "A reference app needs to display a list of records and open the selected record’s web page without interrupting the user’s navigation. In a two-activity Android design, the list remains responsible for selection and the detail activity for presenting the chosen content."
          },
          {
            "heading": "Passing only what the next screen needs",
            "body": "An explicit Intent opens the detail activity. A Serializable data object can carry a small selected record; the destination checks that data is present before reading the URL. For larger records, passing an identifier and loading the data locally is often a better separation."
          },
          {
            "heading": "Keeping navigation predictable",
            "body": "A WebViewClient handles navigation inside the WebView. Load trusted HTTPS addresses, keep JavaScript disabled unless the page genuinely requires it, and handle missing or invalid URLs. The layout should remain readable in portrait and landscape orientations."
          },
          {
            "heading": "What to test",
            "body": "Select different records, rotate the device, use the back button, and try loading a page without a network connection. These cases help separate problems in selection, activity recreation and remote content loading."
          }
        ],
        exampleLabel: "Illustrative Kotlin fragment (not a copy of the project source)",
        code: "webView.webViewClient = WebViewClient()\nwebView.settings.javaScriptEnabled = false\nwebView.loadUrl(\"https://en.wikipedia.org/wiki/Helium\")",
      },
      {
        topic: "C# · OOP",
        title: "Thinking in objects, not in screens",
        summary:
          "A practical view of classes, responsibilities, validation, and persistence in a college project.",
        id: "csharp-oop",
        article: [
          {
            "heading": "Start from the domain",
            "body": "CitéHub manages campus users, resources and reservations. A student and a staff member share a common user abstraction. Rooms, equipment and workshops share a resource abstraction while retaining their distinct rules. This makes the model easier to extend than a menu containing all the rules."
          },
          {
            "heading": "Keep business rules in the service",
            "body": "A reservation request must pass validation before it changes state. The service coordinates resource availability, training requirements, capacity, priorities and requests already in progress. Separating validation from the console interface means the same rules can be reused later by another interface."
          },
          {
            "heading": "Model time explicitly",
            "body": "Two time ranges overlap when the first starts before the second ends and ends after the second starts. Strict inequalities allow adjacent bookings to meet at a boundary. Validate each range first: its end must follow its start."
          },
          {
            "heading": "Make persistence replaceable",
            "body": "A generic repository interface separates domain logic from storage. CitéHub has in-memory and JSON-backed repositories. This makes testing the business rules independently from file I/O easier; JSON persistence also lets records survive an application restart."
          }
        ],
        exampleLabel: "Illustrative C# overlap rule",
        code: "static bool Overlaps(DateTime startA, DateTime endA,\n                     DateTime startB, DateTime endB)\n{\n    return startA < endB && startB < endA;\n}",
      },
      {
        topic: "SQL · Data",
        title: "Turning business rules into reliable queries",
        summary:
          "Why constraints, joins, grouping, and explicit validation matter before building a dashboard.",
        id: "sql-business-rules",
        article: [
          {
            "heading": "Design before querying",
            "body": "A snow-removal database links clients, contracts, operators, storm events and service visits. Primary keys identify records; foreign keys connect them. NOT NULL, uniqueness and appropriate CHECK constraints help keep impossible data out of the database."
          },
          {
            "heading": "Choose the join for the question",
            "body": "INNER JOIN returns matching rows. LEFT JOIN preserves all rows from the left table, even when no match exists. When counting contracts for every client, LEFT JOIN and COUNT on the contract key return zero for clients with no contracts."
          },
          {
            "heading": "Filter and aggregate in the right order",
            "body": "WHERE filters individual rows before grouping. GROUP BY combines rows into groups, and HAVING filters the resulting groups, for example to keep only clients with at least three contracts. Use explicit sorting to make reports predictable."
          },
          {
            "heading": "Validate the results",
            "body": "Test clients without contracts, clients with several contracts, inactive contracts and records at date boundaries. Compare a few results with small hand-calculated examples before showing totals in a dashboard."
          }
        ],
        exampleLabel: "Illustrative SQL Server query using a simplified schema",
        code: "SELECT Clients.ClientID,\n       COUNT(Contrats.ContratID) AS NbContrats\nFROM Clients\nLEFT JOIN Contrats\n    ON Clients.ClientID = Contrats.ClientID\nGROUP BY Clients.ClientID\nORDER BY NbContrats DESC, Clients.ClientID;",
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
      directEmail: "Email me directly",
      sending: "Sending…",
      delivered: "Your message was accepted by the form service. If you do not hear back, you can also reach Khaled directly by email or on LinkedIn.",
      deliveryFailed: "Your message could not be submitted. Please try again or contact Khaled by email or on LinkedIn.",
      rateLimited: "Too many requests. Please try again later or contact Khaled by email or on LinkedIn.",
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
        "Étudiant en développement logiciel",
      intro:
        "Programmation informatique au Collège La Cité. Je développe des applications concrètes avec C#, .NET, SQL, Android et les technologies Web.",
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
      projectsEyebrow: "Portfolio",
      projectsTitle: "Projets à la une",
      moreProjects: "Autres projets réalisés",
      filteredProjects: "Projets",
      roadmapTitle: "Prototype interactif",
      projectsBody:
        "Trois projets illustrent des compétences complémentaires : architecture .NET, Android natif et développement Web adaptatif. Découvrez les huit projets réalisés ci-dessous.",
      journeyEyebrow: "Parcours",
      journeyTitle: "L’école d’abord. Des progrès à chaque projet.",
      notesEyebrow: "Notes techniques",
      notesTitle: "Articles techniques",
      readNote: "Lire l’article",
      closeNote: "Fermer l’article",
      contactEyebrow: "Démarrer une conversation",
      contactTitle: "Un projet, une question ou une occasion CO-OP ?",
    },
    stats: [
      { value: "8", label: "projets réalisés" },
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
      prototype: "Prototype",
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
        id: "android-webview",
        article: [
          {
            "heading": "Le problème",
            "body": "Une application de référence doit afficher une liste d’enregistrements et ouvrir la page Web de l’élément choisi sans interrompre la navigation. Avec deux activités Android, la liste gère la sélection et l’activité de détail affiche le contenu choisi."
          },
          {
            "heading": "Transmettre seulement les données nécessaires",
            "body": "Un Intent explicite ouvre l’activité de détail. Un petit objet Serializable peut transporter l’enregistrement sélectionné; l’activité de destination vérifie la présence des données avant de lire l’URL. Pour des objets plus volumineux, transmettre un identifiant et charger les données localement offre souvent une meilleure séparation."
          },
          {
            "heading": "Garder une navigation prévisible",
            "body": "WebViewClient gère la navigation à l’intérieur du WebView. Il faut charger des adresses HTTPS dignes de confiance, laisser JavaScript désactivé sauf nécessité et gérer les liens absents ou invalides. La mise en page doit rester lisible en portrait et en paysage."
          },
          {
            "heading": "Les vérifications à effectuer",
            "body": "Sélectionner plusieurs éléments, faire tourner l’appareil, utiliser le bouton Retour et essayer un chargement sans réseau. Ces cas permettent de distinguer les problèmes de sélection, de recréation de l’activité et de chargement du contenu distant."
          }
        ],
        exampleLabel: "Extrait Kotlin illustratif (pas une copie du code source)",
        code: "webView.webViewClient = WebViewClient()\nwebView.settings.javaScriptEnabled = false\nwebView.loadUrl(\"https://en.wikipedia.org/wiki/Helium\")",
      },
      {
        topic: "C# · POO",
        title: "Penser en objets, pas seulement en écrans",
        summary:
          "Une approche pratique des classes, responsabilités, validations et mécanismes de persistance.",
        id: "csharp-oop",
        article: [
          {
            "heading": "Partir du domaine métier",
            "body": "CitéHub gère les usagers, les ressources et les réservations du campus. L’étudiant et le personnel partagent une abstraction d’usager. Les salles, les équipements et les ateliers partagent une abstraction de ressource tout en conservant leurs règles propres. Le modèle est ainsi plus facile à faire évoluer qu’un menu qui contient toutes les règles."
          },
          {
            "heading": "Garder les règles métier dans le service",
            "body": "Une demande de réservation doit passer les validations avant de changer d’état. Le service coordonne les disponibilités, les exigences de formation, la capacité, les priorités et les demandes existantes. Séparer la validation de l’interface console permet de réutiliser les mêmes règles avec une autre interface."
          },
          {
            "heading": "Modéliser les créneaux explicitement",
            "body": "Deux créneaux se chevauchent lorsque le premier commence avant la fin du second et se termine après le début du second. Les inégalités strictes autorisent deux réservations consécutives. Il faut d’abord vérifier que chaque date de fin suit sa date de début."
          },
          {
            "heading": "Rendre la persistance interchangeable",
            "body": "Une interface générique de dépôt sépare la logique métier du stockage. CitéHub dispose de dépôts en mémoire et de dépôts sauvegardés en JSON. Cette séparation facilite les tests des règles métier sans lecture ni écriture de fichier; le JSON permet aussi de retrouver les données après un redémarrage."
          }
        ],
        exampleLabel: "Règle de chevauchement illustrative en C#",
        code: "static bool Chevauche(DateTime debutA, DateTime finA,\n                      DateTime debutB, DateTime finB)\n{\n    return debutA < finB && debutB < finA;\n}",
      },
      {
        topic: "SQL · Données",
        title: "Transformer une règle métier en requête fiable",
        summary:
          "Pourquoi les contraintes, jointures, regroupements et validations sont essentiels avant un tableau de bord.",
        id: "sql-business-rules",
        article: [
          {
            "heading": "Concevoir avant d’interroger",
            "body": "Une base de données de déneigement relie les clients, les contrats, les opérateurs, les tempêtes et les passages. Les clés primaires identifient les enregistrements; les clés étrangères les relient. Les contraintes NOT NULL, d’unicité et CHECK adaptées empêchent l’insertion de données incohérentes."
          },
          {
            "heading": "Choisir la jointure selon la question",
            "body": "INNER JOIN retourne les correspondances. LEFT JOIN conserve toutes les lignes de la table de gauche, même sans correspondance. Pour compter les contrats de chaque client, LEFT JOIN et COUNT de la clé du contrat donnent zéro lorsqu’un client n’a aucun contrat."
          },
          {
            "heading": "Filtrer et agréger au bon moment",
            "body": "WHERE filtre les lignes avant le regroupement. GROUP BY rassemble les lignes en groupes et HAVING filtre les groupes obtenus, par exemple pour conserver les clients qui ont au moins trois contrats. Un tri explicite rend le résultat prévisible."
          },
          {
            "heading": "Valider les résultats",
            "body": "Tester les clients sans contrat, ceux avec plusieurs contrats, les contrats inactifs et les dates limites. Comparer quelques résultats à de petits exemples calculés manuellement avant d’afficher les totaux dans un tableau de bord."
          }
        ],
        exampleLabel: "Requête SQL Server illustrative sur un schéma simplifié",
        code: "SELECT Clients.ClientID,\n       COUNT(Contrats.ContratID) AS NbContrats\nFROM Clients\nLEFT JOIN Contrats\n    ON Clients.ClientID = Contrats.ClientID\nGROUP BY Clients.ClientID\nORDER BY NbContrats DESC, Clients.ClientID;",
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
      directEmail: "Écrire par courriel",
      sending: "Envoi en cours…",
      delivered: "Votre demande a été acceptée par le service d’envoi. Sans réponse, vous pouvez aussi joindre Khaled directement par courriel ou sur LinkedIn.",
      deliveryFailed: "Votre message n’a pas pu être envoyé. Réessayez ou contactez Khaled par courriel ou sur LinkedIn.",
      rateLimited: "Trop de demandes. Réessayez plus tard ou contactez Khaled par courriel ou sur LinkedIn.",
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
    eyebrow: { en: "AI-assisted CO-OP tracker prototype", fr: "Prototype de suivi CO-OP assisté par IA" },
    summary: {
      en: "Try a bilingual application tracker with search, filters, status, deadlines and a personal dashboard. Public demo uses browser storage.",
      fr: "Essayez un suivi bilingue des candidatures avec recherche, filtres, statuts, échéances et tableau de bord. La démo publique utilise le stockage du navigateur.",
    },
    description: {
      en: "An AI-assisted prototype with a React interface and optional local ASP.NET Core / PostgreSQL backend. No visitor account is required; actual applications stay in the browser or local database.",
      fr: "Un prototype assisté par IA avec interface React et serveur local ASP.NET Core / PostgreSQL facultatif. Aucun compte visiteur n’est requis ; les candidatures restent dans le navigateur ou la base locale.",
    },
    category: "web",
    status: "prototype",
    technologies: ["React", "TypeScript", "ASP.NET Core", "PostgreSQL"],
    features: {
      en: ["Create, edit and delete applications", "Search and filter by status", "Deadline and next-action tracking", "Local storage or optional local API"],
      fr: ["Ajouter, modifier et supprimer des candidatures", "Recherche et filtre par statut", "Suivi des échéances et prochaines actions", "Stockage navigateur ou API locale facultative"],
    },
    role: { en: "AI-assisted prototype prepared for further student development and review.", fr: "Prototype assisté par IA préparé pour approfondissement et révision par l’étudiant." },
    challenge: { en: "Separate the public demonstration from personal data and the local database.", fr: "Séparer la démonstration publique des données personnelles et de la base locale." },
    outcome: { en: "Try the browser prototype; the source includes tested local PostgreSQL CRUD and an optional read-only API for fictional examples. The public sample service is not yet connected.", fr: "Essayez le prototype navigateur ; le dépôt comprend le CRUD PostgreSQL local testé et une API facultative en lecture seule pour des exemples fictifs. Le service public d’exemples n’est pas encore connecté." },
    repositoryUrl: "https://github.com/Khaled-Abidi-Tech/khaled-abidi-tech.github.io/tree/main/projects/jobtrack",
    demoUrl: "/jobtrack/",
    accent: "#3B82F6",
    code: "09",
  },
];
