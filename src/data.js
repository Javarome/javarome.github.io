// Résumé content & translations. Language-independent data (dates, skill keys,
// URLs) lives here; per-language strings are provided as {en, fr} pairs.

export const PERSON = {
  first: "Jérôme",
  last: "Beau",
  aka: "Javarome",
  location: "Nanterre, France",
  website: "https://javarome.com"
}

export const LINKS = [
  {name: "LinkedIn", url: "https://www.linkedin.com/in/javarome"},
  {name: "GitHub", url: "https://github.com/javarome"},
  {name: "Stack Overflow", url: "https://stackoverflow.com/users/650104"},
  {name: "Codepen", url: "https://codepen.io/Javarome"},
  {name: "X", url: "https://x.com/javarome"},
  {name: "Email", url: "mailto:javarome@gmail.com"}
]

// UI strings + hero copy per language.
export const TXT = {
  en: {
    otherSite: "Personal site",
    title: "Senior developer & team leader",
    statement: "30+ years of front and back development, leading and motivating developer teams. I design my projects to stay maintainable and to welcome change quickly. Specialised in standard, vanilla web. I can take a project from requirements to production.",
    skills: "Skills",
    skill: "Skill",
    work: "Work Experience",
    workIn: "Experience in",
    projects: "Side Projects",
    projectsIntro: "Now that AI writes more and more of the code, this may be the most important section. Side projects show what remains ours: spotting a real need, designing a product that meets it, making it appealing, and giving it an experience that is both pleasant and efficient.",
    articles: "Articles",
    articlesIntro: "With AI writing more and more of the code, what we have to say about our craft matters as much as what we produce.",
    cv: "Résumé", allCv: "Full résumé", allProjects: "All {n} projects", allArticles: "All {n} articles",
    comment: "Comment on Medium", onMedium: "View on Medium", back: "Back to articles", openSite: "Open the site", toc: "In this article", anchor: "Link to this section", code: "Code excerpt", copy: "Copy", copied: "Copied", failed: "Failed", newer: "Newer: ", older: "Older: ",
    print: "Print or save as PDF", chips: "Filter by subject", fewerChips: "fewer", noResult: "No match",
    searchProjects: "Search projects 🔎", searchArticles: "Search articles 🔎", follow: "Follow on Medium",
    education: "Education",
    postBac: "(post-secondary)",
    present: "Present", searchPlaceholder: "Filter by skill 🔎", filteredBy: "Filtered by",
    clear: "clear", earlyLink: "I started earlier", earlyTitle: "'s early computer history",
    earlyExit: "click anywhere or press [ESC] to exit_"
  },
  fr: {
    otherSite: "Site personnel",
    title: "Développeur sénior & responsable d'équipe",
    statement: "Plus de 30 ans de développement front et back, à encadrer et motiver des équipes de développeurs. Je conçois mes projets pour rester maintenables et accueillir le changement rapidement. Spécialisé dans le web standard & vanilla. Je peux prendre un projet en charge de l'expression des besoins jusqu'à la mise en production.",
    skills: "Compétences",
    skill: "Compétence",
    work: "Expérience",
    workIn: "Expérience en",
    projects: "Projets personnels",
    projectsIntro: "Maintenant que l'IA écrit une part croissante du code, cette section est peut-être la plus importante. Un projet personnel montre ce qui reste de notre ressort : repérer un vrai besoin, concevoir un produit qui y répond, le rendre attrayant et offrir une expérience à la fois agréable et efficace.",
    articles: "Articles",
    articlesIntro: "Quand l'IA écrit une part croissante du code, ce que nous avons à dire de notre métier compte autant que ce que nous produisons.",
    cv: "CV", allCv: "CV complet", allProjects: "Les {n} projets", allArticles: "Les {n} articles",
    comment: "Commenter sur Medium", onMedium: "Voir sur Medium", back: "Retour aux articles", openSite: "Ouvrir le site", toc: "Dans cet article", anchor: "Lien vers cette section", code: "Extrait de code", copy: "Copier", copied: "Copié", failed: "Échec", newer: "Plus récent : ", older: "Plus ancien : ",
    print: "Imprimer ou enregistrer en PDF", chips: "Filtrer par sujet", fewerChips: "moins", noResult: "Aucun résultat",
    searchProjects: "Chercher un projet 🔎", searchArticles: "Chercher un article 🔎", follow: "Suivre sur Medium",
    education: "Formation",
    postBac: "(post Bac)",
    present: "Aujourd'hui", searchPlaceholder: "Filtrer par compétence 🔎", filteredBy: "Filtré par",
    clear: "effacer", earlyLink: "j'ai commencé plus tôt", earlyTitle: " — mes débuts en informatique",
    earlyExit: "cliquez n'importe où ou [Échap] pour quitter_"
  }
}

// Overrides of TXT for the personal site (see site.js).
export const TXT_PERSONAL = {
  en: {
    otherSite: "Professional site",
    title: "Developer, curious about physics & unexplained phenomena",
    statement: "What I build on my own time: open-source web tools, a theory of emergent physics, and an encyclopaedia of unexplained phenomena started in 1998.",
    articlesIntro: "What these projects teach me: UFO data, replaying sightings, AI, and a few memories."
  },
  fr: {
    otherSite: "Site professionnel",
    title: "Développeur, curieux de physique & de phénomènes inexpliqués",
    statement: "Ce que je construis sur mon temps libre : des outils web open source, une théorie de la physique émergente et une encyclopédie des phénomènes inexpliqués commencée en 1998.",
    articlesIntro: "Ce que ces projets m'apprennent : les données ovni, la reconstitution d'observations, l'IA et quelques souvenirs."
  }
}

export const CATLBL = {
  lang: {en: "Languages", fr: "Langages"},
  frontend: {en: "Frontend & Web", fr: "Frontend & Web"},
  backend: {en: "Backend & Server", fr: "Backend & Serveur"},
  data: {en: "Databases", fr: "Bases de données"},
  java: {en: "Java ecosystem", fr: "Écosystème Java"},
  devops: {en: "Tools & DevOps", fr: "Outils & DevOps"},
  ai: {en: "AI / ML", fr: "IA / ML"},
  blockchain: {en: "Blockchain", fr: "Blockchain"},
  physics: {en: "Physics", fr: "Physique"},
  security: {en: "Security", fr: "Sécurité"},
  management: {en: "Management", fr: "Management"},
  other: {en: "Other", fr: "Autres"}
}

// Work-mode indicator per experience (derived from the location recorded in the old resume data:
// a home address meant remote, a company office address meant on-site).
export const MODELBL = {
  remote: {en: "Remote", fr: "Télétravail", icon: "🏡"},
  hybrid: {en: "Hybrid", fr: "Hybride", icon: "🔀"},
  onsite: {en: "On-site", fr: "Sur site", icon: "🏢"}
}

// Professional experience, most recent first. Dates are [year, month].
// e = null means "still ongoing". sk = skill keys (see skills.js).
export const WORK = [
  {
    org: "Mobkoi",
    url: "https://mobkoi.com",
    descEn: "Premium mobile-advertising company (part of The Brandtech Group) delivering full-screen, app-like ad experiences for luxury brands through direct deals with premium publishers.",
    descFr: "Société de publicité mobile premium (groupe The Brandtech) proposant des formats publicitaires plein écran, façon application, pour les marques de luxe via des accords directs avec des éditeurs premium.",
    mode: "remote",
    s: [2025, 3],
    e: null,
    tEn: "Tech Lead → Engineering Manager",
    tFr: "Responsable technique → Responsable d'ingénierie",
    projects: [
      {
        en: "Library to render ads using different original formats",
        fr: "Bibliothèque permettant le rendu des publicités dans différents formats originaux",
        dEn: "Built and led a library rendering bespoke ad formats across publishers, with a framework-agnostic runtime.",
        dFr: "Conception et pilotage d'une bibliothèque rendant des formats publicitaires sur mesure chez différents éditeurs, avec un runtime agnostique aux frameworks.",
        sk: ["peopleManagement", "techLeading", "webComponents", "vanillaJS", "vanillaTS", "oop", "oauth", "github", "gcp", "css", "html", "jira", "vite", "nodeTest>vitest", "claude", "codex"]
      },
      {
        en: "Graphical tool to create and manage ads",
        fr: "Outil graphique de création et gestion de publicités",
        dEn: "Led development of a browser-based visual editor letting teams compose and manage ad creatives, built on top of the rendering library.",
        dFr: "Pilotage d'un éditeur visuel dans le navigateur permettant aux équipes de composer et gérer les créations publicitaires, adossé à la bibliothèque de rendu.",
        sk: ["peopleManagement", "techLeading", "webComponents", "vanillaJS", "vanillaTS", "oop", "oauth", "github", "gcp", "css", "html", "jira", "vite", "nodeTest>vitest", "claude", "codex"]
      }
    ]
  },
  {
    org: "Ringover",
    url: "https://ringover.com",
    descEn: "Cloud business-telephony (VoIP) SaaS: call management, IVR, analytics, AI call summaries and CRM integrations.",
    descFr: "SaaS de téléphonie d'entreprise dans le cloud (VoIP) : gestion d'appels, SVI, analytics, résumés d'appels par IA et intégrations CRM.",
    mode: "hybrid",
    s: [2024, 11],
    e: [2025, 1],
    tEn: "Tech Lead",
    tFr: "Responsable technique de projets",
    projects: [
      {
        en: `<a href="https://www.ringover.com/sales-enablement">Empower</a> uses AI to provide insights on telephony assets`,
        fr: `<a href="https://www.ringover.fr/sales-enablement">Empower</a> fournit des services d'IA au-dessus de la téléphonie numérique`,
        dEn: "Technical lead on Empower, a web app layering AI-driven insights (transcripts, summaries) on top of call data.",
        dFr: "Responsable technique d'Empower, application web ajoutant des analyses par IA (transcriptions, résumés) au-dessus des données d'appels.",
        sk: ["techLeading", "vanillaJS", "webComponents", "oop", "go", "css", "html", "jira", "vite"]
      },
      {
        en: "Design system with fine-grained imports of styles and web components",
        fr: "Système de composants UI avec import fin de styles et de composants web",
        dEn: "Built a UI component library with tree-shakeable, fine-grained imports of styles and components, shared across Ringover apps.",
        dFr: "Réalisation d'une bibliothèque de composants UI à imports fins et tree-shakables (styles et composants), partagée entre les applications Ringover.",
        sk: ["techLeading", "vanillaJS", "webComponents", "oop", "go", "css", "html", "jira", "vite", "npm"]
      }
    ]
  },
  {
    org: "Arianee",
    url: "https://arianee.com",
    descEn: "Web3 platform issuing blockchain-based digital product passports that let brands (notably luxury) authenticate products and engage owners after purchase.",
    descFr: "Plateforme Web3 émettant des passeports produits numériques sur blockchain, permettant aux marques (notamment du luxe) d'authentifier leurs produits et d'engager leurs clients après l'achat.",
    mode: "remote",
    s: [2022, 11],
    e: [2023, 11],
    tEn: "Web3 tooling tech lead",
    tFr: "Responsable de l'équipe outils Web3",
    projects: [
      {
        en: `Maintenance and end-of-life of a Web3 <abbr title="Content Management System">CMS</abbr>`,
        fr: `Maintenance et fin de vie d'un <abbr title="Content Management System">CMS</abbr> Web3`,
        dEn: "Led maintenance and controlled end-of-life of a Web3 CMS, keeping it stable for existing brands while migrating them to newer tooling.",
        dFr: "Pilotage de la maintenance et de la fin de vie maîtrisée d'un CMS Web3, en le gardant stable pour les marques existantes tout en les migrant vers les nouveaux outils.",
        sk: ["peopleManagement", "techLeading", "angular", "oop", "mongodb", "sass", "circleci"]
      },
      {
        en: `<a href="https://arianee.notion.site/ARN-User-Guide-c2aeabd71df94190aa1b7988bbdfb4c1">Tools box + SaaS</a> to create Web3 websites`,
        fr: `<a href="https://arianee.notion.site/ARN-User-Guide-c2aeabd71df94190aa1b7988bbdfb4c1">Bibliothèque d'outils + SaaS</a> pour créer des sites Web3`,
        dEn: "Led ARN, a toolbox + SaaS to build Web3 websites, from reusable UI components to server APIs and blockchain wallet connection.",
        dFr: "Pilotage d'ARN, boîte à outils + SaaS pour créer des sites Web3, des composants UI réutilisables aux API serveur et à la connexion de portefeuilles blockchain.",
        sk: ["peopleManagement", "techLeading", "webComponents", "angular", "oop", "nx", "fastify", "ethers", "npm", "walletConnect", "mongodb", "netlify", "sass", "circleci"]
      },
      {
        en: `<a href="https://app.arianee.com"><abbr title="Decentralized App">dApp</abbr> Wallet</a>`,
        fr: `<a href="https://app.arianee.com"><abbr title="Decentralized App">dApp</abbr> de Wallet</a>`,
        dEn: "Led the Arianee wallet dApp letting users hold and manage their digital product passports, connecting to the blockchain.",
        dFr: "Pilotage de la dApp de wallet Arianee permettant aux utilisateurs de détenir et gérer leurs passeports produits, connectée à la blockchain.",
        sk: ["peopleManagement", "techLeading", "angular", "oop", "nx", "nodejs", "gcp", "ethers", "walletConnect", "netlify", "pwa", "sass", "circleci"]
      }
    ]
  },
  {
    org: "Beam",
    url: "https://www.beamapp.co",
    descEn: "Startup building a privacy-first web browser and note-taking app that captures and connects knowledge from your browsing, with end-to-end encryption.",
    descFr: "Startup développant un navigateur web et une application de prise de notes chiffrés de bout en bout, qui capture et relie les connaissances issues de votre navigation.",
    mode: "remote",
    s: [2021, 3],
    e: [2022, 9],
    tEn: "Lead Web Developer",
    tFr: "Responsable des développements web",
    projects: [
      {
        en: "Responsive web app to browse / search / edit notes",
        fr: "Application web réactive de consultation / recherche / édition de notes",
        dEn: "Led a responsive app to browse, search and edit notes, with client-side end-to-end encryption.",
        dFr: "Pilotage d'une application web responsive pour consulter, rechercher et éditer des notes, avec chiffrement de bout en bout côté client.",
        sk: ["peopleManagement", "techLeading", "vanillaTS", "webComponents", "oop", "graphql", "rest", "webCrypto", "jest", "netlify", "sass", "linear"]
      },
      {
        en: `Web server to publish notes with <abbr title="Server-Side Rendering">SSR</abbr>`,
        fr: `Serveur web pour publier des notes servies en <abbr title="Server-Side Rendering">SSR</abbr>`,
        dEn: "Built the web server that publishes notes with server-side rendering, reusing the shared components.",
        dFr: "Réalisation du serveur web publiant les notes en rendu côté serveur (SSR), en réutilisant les composants partagés.",
        sk: ["peopleManagement", "techLeading", "vanillaTS", "webComponents", "oop", "fastify", "rest", "gcp", "gitlab", "docker", "linear"]
      }
    ]
  },
  {
    org: "Zelros",
    url: "https://zelros.com",
    descEn: "AI SaaS for insurance distribution: a recommendation engine helping advisors suggest the right coverage, with IDD-compliant traceability (acquired by Earnix in 2025).",
    descFr: "SaaS d'IA pour la distribution d'assurance : moteur de recommandation aidant les conseillers à proposer la bonne couverture, avec une traçabilité conforme à la DDA (racheté par Earnix en 2025).",
    mode: "hybrid",
    s: [2019, 1],
    e: [2021, 2],
    tEn: "Lead software developer",
    tFr: "Responsable technique de projets",
    projects: [
      {
        en: `"AiCO", an intelligent, multilingual virtual assistant for insurance phone counsellors`,
        fr: `« AiCO », un assistant virtuel intelligent et multilingue pour les téléopérateurs d'assurance`,
        dEn: "Led AiCO, a multilingual virtual assistant helping insurance phone advisors.",
        dFr: "Pilotage d'AiCO, assistant virtuel multilingue aidant les téléconseillers en assurance.",
        sk: ["techLeading", "ts", "oop", "express", "jira"]
      },
      {
        en: `"Anna" knowledge management web app`,
        fr: `Application web de gestion des connaissances « Anna »`,
        dEn: "Led 'Anna', a knowledge-management web app for insurers, structuring and searching their internal content.",
        dFr: "Pilotage d'« Anna », application web de gestion des connaissances pour les assureurs, structurant et interrogeant leurs contenus internes.",
        sk: ["techLeading", "ts", "oop", "nlp", "postgresql", "keycloak", "mongoose", "jira"]
      },
      {
        en: `Machine Learning pipeline`,
        fr: `Pipeline de <abbr title="Machine Learning">ML</abbr>`,
        dEn: "Built a machine-learning pipeline orchestrating models behind production services.",
        dFr: "Réalisation d'un pipeline de machine learning orchestrant des modèles derrière des services de production.",
        sk: ["techLeading", "ts", "oop", "fastify", "nodejs", "python", "redis", "azure", "docker", "sass", "protoBuffers", "jira"]
      },
      {
        en: "Automatic approval or rejection of medical files using ML",
        fr: "Approbation ou rejet automatique de dossiers médicaux à l'aide d'un modèle de ML",
        dEn: "Built an automated decisioning flow approving or rejecting medical files via machine-learning models.",
        dFr: "Réalisation d'un traitement automatisé approuvant ou rejetant des dossiers médicaux via des modèles de machine learning.",
        sk: ["techLeading", "python", "oop", "docker", "airflow", "jenkins", "jira"]
      }
    ]
  },
  {
    org: "Famicity",
    url: "https://famicity.com",
    descEn: "Private, ad-free family social network built around a family tree, to share and preserve family memories across generations.",
    descFr: "Réseau social familial privé et sans publicité, organisé autour d'un arbre généalogique, pour partager et préserver les souvenirs de famille au fil des générations.",
    mode: "hybrid",
    s: [2015, 1],
    e: [2018, 11],
    tEn: "Senior Web Developer",
    tFr: "Développeur web sénior",
    projects: [
      {
        en: "Social network web & mobile apps for families, with feed and family tree",
        fr: "Réseau social web & mobile pour les familles, avec feed et arbre généalogique",
        dEn: "Developed the family social-network web & mobile apps (feed, family tree), modernising a legacy frontend codebase.",
        dFr: "Développement des applications web & mobile du réseau social familial (feed, arbre généalogique), en modernisant une base de code frontend historique.",
        sk: ["ts", "oop", "angular", "angularJS", "sass", "github"]
      }
    ]
  },
  {
    org: "Traveldoo",
    url: "https://www.traveldoo.com",
    descEn: "Corporate travel-booking and expense-management software (an Amadeus company).",
    descFr: "Éditeur de logiciels de réservation de voyages d'affaires et de gestion de notes de frais (filiale d'Amadeus).",
    mode: "onsite",
    s: [2013, 1],
    e: [2014, 12],
    tEn: "Senior Web Developer",
    tFr: "Développeur web sénior",
    projects: [
      {
        en: "Itinerary app",
        fr: "Application de calcul d'itinéraire",
        dEn: "Built an itinerary app computing multimodal routes, interfacing an external routing service.",
        dFr: "Réalisation d'une application de calcul d'itinéraires multimodaux, s'appuyant sur un service de routage externe.",
        sk: ["js", "angularJS", "rome2rio", "gwt"]
      },
      {
        en: "Hotel booking web & mobile app",
        fr: "Application web & mobile de réservation d'hôtel",
        dEn: "Built a hotel-booking web & mobile app, packaged as a native mobile app.",
        dFr: "Réalisation d'une application web & mobile de réservation d'hôtel, packagée en application mobile native.",
        sk: ["js", "angularJS", "phonegap"]
      }
    ]
  },
  {
    org: "Xooloo",
    url: "https://xooloo.com",
    descEn: "Parental-control apps that coach children toward healthy digital habits rather than simply blocking usage.",
    descFr: "Applications de contrôle parental qui accompagnent les enfants vers de bons usages numériques plutôt que de simplement bloquer.",
    mode: "onsite",
    s: [2010, 9],
    e: [2012, 11],
    tEn: "Senior developer & quality manager",
    tFr: "Développeur sénior & responsable qualité",
    projects: [
      {
        en: "Parental control console",
        fr: "Console de contrôle parental",
        dEn: "Developed the parental-control management console as a desktop application.",
        dFr: "Développement de la console de gestion du contrôle parental sous forme d'application de bureau.",
        sk: ["java", "swing"]
      },
      {
        en: "Parental control mobile app",
        fr: "Application mobile de contrôle parental",
        dEn: "Contributed to the parental-control mobile app, building the native iOS parts.",
        dFr: "Contribution à l'application mobile de contrôle parental, en développant les parties natives iOS.",
        sk: ["xcode", "java"]
      }
    ]
  },
  {
    org: "Xcalia",
    url: "https://en.wikipedia.org/wiki/Xcalia",
    descEn: "Enterprise data-integration and object/relational persistence software (SDO/DAS standards); acquired by Progress DataDirect in 2008.",
    descFr: "Éditeur de logiciels d'intégration de données et de persistance objet/relationnel (standards SDO/DAS) ; racheté par Progress DataDirect en 2008.",
    mode: "onsite",
    s: [2003, 1],
    e: [2010, 5],
    tEn: "Kernel + relational persistence team manager",
    tFr: "Responsable du pôle kernel & persistance relationnelle",
    projects: [
      {
        en: "LiDO — object/relational persistence engine",
        fr: "LiDO — moteur de persistance objet/relationnel",
        dEn: "Managed the team building LiDO, an object/relational persistence engine mapping objects onto relational and object databases.",
        dFr: "Encadrement de l'équipe développant LiDO, moteur de persistance objet/relationnel mappant les objets vers des bases relationnelles et objet.",
        sk: ["techLeading", "java", "oracle", "jdo", "beyondCompare", "versant", "idea", "eclipse", "postgresql", "mysql"]
      },
      {
        en: `<a href="https://web.archive.org/web/20070217212850/http://www.xcalia.com/products/core.jsp">XIC</a> (Xcalia Intermediation Core)`,
        fr: `<a href="https://web.archive.org/web/20070217212850/http://www.xcalia.com/products/core.jsp">XIC</a> (Xcalia Intermediation Core)`,
        dEn: "Led development of XIC, Xcalia's intermediation core federating heterogeneous data sources for composite applications.",
        dFr: "Pilotage du développement de XIC, cœur d'intermédiation de Xcalia fédérant des sources de données hétérogènes pour des applications composites.",
        sk: ["techLeading", "java", "jdbc", "perforce", "junit", "oracle", "mysql", "postgresql", "jdo", "versant", "idea"]
      }
    ]
  },
  {
    org: "Valtech",
    url: "https://valtech.com",
    descEn: "Global digital agency and consultancy combining experience design, software engineering and business transformation.",
    descFr: "Agence et cabinet de conseil digital mondial combinant design d'expérience, ingénierie logicielle et transformation métier.",
    mode: "onsite",
    s: [1998, 12],
    e: [2002, 2],
    tEn: "Software Architect",
    tFr: "Architecte logiciel",
    projects: [
      {
        en: "Various consulting missions for IBM, GIE Symphonie (Kalamazoo), CNET (France Telecom R&D), EDF, BEA, BNP…",
        fr: "Diverses missions de conseil pour IBM, GIE Symphonie (Kalamazoo), CNET (France Telecom R&D), EDF, BEA, BNP…",
        dEn: "Delivered enterprise-Java architecture and development consulting for major accounts (IBM, CNET / France Télécom R&D, EDF, BEA, BNP…).",
        dFr: "Prestations de conseil en architecture et développement Java entreprise pour de grands comptes (IBM, CNET / France Télécom R&D, EDF, BEA, BNP…).",
        sk: ["java", "rmi", "jndi", "j2ee", "swing", "jdbc", "ejb"]
      },
      {
        en: `Wrote and taught the <abbr title="Enterprise JavaBeans">EJB</abbr> training course`,
        fr: `Écriture et animation du cours <abbr title="Enterprise JavaBeans">EJB</abbr>`,
        dEn: "Authored the course material and taught it to Valtech's consultants and clients.",
        dFr: "Rédaction du support de cours et animation auprès des consultants et clients de Valtech.",
        sk: ["java", "jdbc", "ejb"]
      },
      {
        en: `Wrote and taught the <abbr title="Java 2 Enterprise Edition">J2EE</abbr> training course`,
        fr: `Écriture et animation du cours <abbr title="Java 2 Enterprise Edition">J2EE</abbr>`,
        dEn: "Authored and taught a broader course covering the full enterprise-Java platform.",
        dFr: "Rédaction et animation d'un cours plus large couvrant l'ensemble de la plateforme Java entreprise.",
        sk: ["java", "j2ee", "jdbc", "ejb"]
      }
    ]
  },
  {
    org: "SQL Tech",
    url: "https://en.wikipedia.org/wiki/SQL",
    descEn: "French IT-services company (SSII) running a dedicated Java competence centre in the late 1990s.",
    descFr: "Société de services informatiques (SSII) française opérant un centre de compétences Java à la fin des années 1990.",
    mode: "onsite",
    s: [1997, 8],
    e: [1998, 11],
    tEn: "Java Skill Center expert",
    tFr: "Responsable du centre de compétences Java",
    projects: [
      {
        en: "Chronopost packet tracking",
        fr: "Suivi de colis de Chronopost",
        dEn: "Developed Chronopost's parcel-tracking application within the company's Java competence centre.",
        dFr: "Développement de l'application de suivi de colis de Chronopost, au sein du centre de compétences Java de la société.",
        sk: ["jbuilder"]
      }
    ]
  },
  {
    org: "IBM",
    url: "https://ibm.com",
    descEn: "Global technology and consulting company (hardware, software, cloud and IT services).",
    descFr: "Groupe mondial de technologie et de conseil (matériel, logiciels, cloud et services informatiques).",
    mode: "onsite",
    s: [1997, 1],
    e: [1997, 8],
    tEn: "Software developer (Intern)",
    tFr: "Développeur (stagiaire)",
    projects: [
      {
        en: "FNAC's show booking app",
        fr: "Application web de réservation de spectacles de la FNAC",
        dEn: "As an intern, contributed to FNAC's show-booking web app.",
        dFr: "En stage, contribution à l'application web de réservation de spectacles de la FNAC.",
        sk: ["jbuilder", "livewire"]
      }
    ]
  }
]

// Personal / side projects. media: video/image files are public/media/<name>.mp4|webp (a video also has its
// <name>.webp poster). live: site shown in the enlarged view, if it allows to be framed. Display order depends on the site (see sortProjects in site.js).
export const SIDE = [
  {
    id: "Cosmochrony",
    media: {type: "video", name: "cosmochrony", live: "https://cosmochrony.org/", en: "Graph of the papers of the programme, filtered by topic", fr: "Graphe des articles du programme, filtré par sujet"},
    en: `<a href="https://cosmochrony.org">Cosmochrony</a> — a non-injective projection theory of emergent physics`,
    fr: `<a href="https://cosmochrony.org">Cosmochrony</a> — théorie de la physique émergente par projection non injective`,
    s: [2025, 7],
    e: null,
    sk: ["theoreticalPhysics", "quantumMechanics", "generalRelativity", "quantumFieldTheory", "gaugeTheory", "cosmology", "spectralGeometry", "latex", "python", "claude", "codex"]
  },
  {
    id: "time",
    media: {type: "code", code: `const day = Level2Date
  .fromString("1965-07-01~")
day.year.value   // 1965
day.approximate  // true

const { year } = Level2Date
  .fromString("199X")
year.start.value // 1990
year.end.value   // 1999`},
    en: `<a href="https://github.com/RR0/time">time</a> — API to represent date/time approximations (EDTF)`,
    fr: `<a href="https://github.com/RR0/time">time</a> — API pour représenter des dates approximatives (EDTF)`,
    s: [2024, 9],
    e: null,
    sk: ["vanillaJS", "nodejs", "npm"]
  },
  {
    id: "thesteps.to",
    media: {type: "video", name: "thesteps", live: "https://thesteps.to/", en: "Looking for a home-buying plan, then its steps", fr: "Recherche d'un plan d'achat de logement, puis ses étapes"},
    en: `<a href="https://thesteps.to">thesteps.to</a> — SaaS to complete personal projects`,
    fr: `<a href="https://thesteps.to">thesteps.to</a> — SaaS d'accompagnement aux projets personnels`,
    s: [2023, 11],
    e: [2024, 11],
    sk: ["vanillaJS", "go", "css", "html", "gcp", "netlify"]
  },
  {
    id: "testscript",
    media: {type: "image", name: "testscript", en: "Test report in the terminal, with a failed comparison", fr: "Rapport de tests dans le terminal, avec une comparaison en échec"},
    en: `<a href="https://github.com/Javarome/testscript">testscript</a> — TypeScript unit test framework`,
    fr: `<a href="https://github.com/Javarome/testscript">testscript</a> — framework de test unitaire TypeScript`,
    s: [2023, 10],
    e: [2024, 9],
    sk: ["ts", "nodejs"]
  },
  {
    id: "ssg-api",
    media: {type: "code", code: `const ssg = new Ssg(config)
  .add(firstStep)
  .add(nextStep) // your own steps

const context =
  new SsgContextImpl("fr")
await ssg.start(context)`},
    en: `<a href="https://github.com/Javarome/ssg-api">ssg-api</a> — API for statically generated websites`,
    fr: `<a href="https://github.com/Javarome/ssg-api">ssg-api</a> — API pour générer des sites web statiques`,
    s: [2022, 11],
    e: null,
    sk: ["html", "vanillaTS", "nodejs", "npm", "jest>testscript>vitest"]
  },
  {
    id: "caniuseonmyproject.com",
    media: {type: "video", name: "caniuseonmyproject", live: "https://caniuseonmyproject.com/", en: "Searching a web feature, then changing the browser targets", fr: "Recherche d'une fonctionnalité web, puis changement des navigateurs ciblés"},
    en: `<a href="https://caniuseonmyproject.com">caniuseonmyproject.com</a> — web feature support & code audit against a project's browser targets`,
    fr: `<a href="https://caniuseonmyproject.com">caniuseonmyproject.com</a> — support des fonctionnalités web et audit de code selon les navigateurs ciblés par un projet`,
    s: [2019, 10],
    e: null,
    sk: ["vanillaTS", "webComponents", "html", "css", "vite", "vitest", "npm", "netlify", "claude"]
  },
  {
    id: "uDb",
    media: {type: "image", name: "udb", en: "Querying the database for sightings in France", fr: "Interrogation de la base sur des observations en France"},
    en: `<a href="https://github.com/RR0/uDb">uDb</a> — API & tool to decode & browse a deprecated binary UFO database`,
    fr: `<a href="https://github.com/RR0/uDb">uDb</a> — API & outil pour décoder et afficher une base ufologique binaire obsolète`,
    s: [2017, 3],
    e: [2025, 4],
    sk: ["vanillaTS", "nodejs", "npm", "jest>vitest"]
  },
  {
    id: "s4j",
    media: {type: "image", name: "s4j", en: "Stellarium for Java on a Mac in 2009: constellations at dusk", fr: "Stellarium for Java sur Mac en 2009 : constellations au crépuscule"},
    en: `<a href="https://github.com/Javarome/s4j">s4j</a> — Java port of the C++ project <a href="https://github.com/Stellarium/stellarium">Stellarium</a>`,
    fr: `<a href="https://github.com/Javarome/s4j">s4j</a> — portage Java du projet C++ <a href="https://github.com/Stellarium/stellarium">Stellarium</a>`,
    s: [2006, 5],
    e: [2010, 12],
    sk: ["java", "cpp", "jogl", "swing"]
  },
  {
    id: "UFO@home",
    media: {type: "video", name: "ufoathome", live: "https://ufoathome.org/", en: "The 2013 Chelyabinsk superbolide, replayed in real-time 3D", fr: "Le superbolide de Tcheliabinsk (2013), rejoué en 3D temps réel"},
    en: `<a href="https://ufoathome.org">UFO@home</a> — web components to record & replay a UFO sighting`,
    fr: `<a href="https://ufoathome.org">UFO@home</a> — composants web pour enregistrer et rejouer une observation d'ovni`,
    s: [2003, 1],
    e: null,
    sk: ["vanillaTS", "webComponents", "threejs", "html", "css", "nodejs", "npm", "vite", "vitest", "netlify", "java", "claude"]
  },
  {
    id: "RR0",
    media: {type: "image", name: "rr0", live: "https://rr0.org/", en: "RR0 home page, with its counts of facts, people and documents", fr: "Page d'accueil de RR0, avec ses décomptes de faits, personnes et documents"},
    en: `<a href="https://github.com/RR0/rr0.org">RR0</a> — web encyclopaedia on unexplained phenomena`,
    fr: `<a href="https://github.com/RR0/rr0.org">RR0</a> — encyclopédie web sur les phénomènes inexpliqués`,
    s: [1998, 7],
    e: null,
    sk: ["html", "css", "vanillaJS", "webComponents", "nodejs"]
  }
]

export const EDU = [
  {
    org: "ISTY",
    url: "https://www.isty.uvsq.fr",
    s: [1994, 9],
    e: [1997, 8],
    tEn: "Engineer's Degree, Computer Science",
    tFr: "Diplôme d'ingénieur en informatique",
    sk: ["unix", "c", "cpp", "delphi"]
  },
  {
    org: "IUT de Vélizy",
    url: "https://www.iut-velizy-rambouillet.uvsq.fr/",
    s: [1992, 9],
    e: [1994, 8],
    tEn: "Associate's Degree, Computer Science",
    tFr: "DUT Informatique",
    sk: ["c", "unix"]
  }
]

// Earliest professional start, used for the total-experience badge.
export const CAREER_START = [1997, 1]
