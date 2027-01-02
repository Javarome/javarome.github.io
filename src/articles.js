// Published articles, most recent first within each list. Titles stay in the language they were written in;
// summaries are translated.
//
// url: page of the article, in this site (articles/<slug>/index.html) or elsewhere. medium: its original, if any.
//
// topic: see TOPICS. tags: see SUBJECTS. sk: skill keys (see skills.js). All of them are chips to filter by.
// sites: the sites listing the article (see site.js).

export const TOPICS = {
  design: {en: "Design", fr: "Conception"},
  code: {en: "Programming", fr: "Programmation"},
  web: {en: "Web & UI", fr: "Web & UI"},
  practice: {en: "Practice", fr: "Méthode"},
  ai: {en: "AI & society", fr: "IA & société"},
  ufo: {en: "UFO data", fr: "Données ovni"}
}

// Finer subjects, for what is not a skill of skills.js.
export const SUBJECTS = {
  architecture: {en: "Architecture", fr: "Architecture"},
  astronomy: {en: "Astronomy", fr: "Astronomie"},
  career: {en: "Career", fr: "Carrière"},
  cleanCode: {en: "Clean code", fr: "Code propre"},
  databases: {en: "Databases", fr: "Bases de données"},
  debt: {en: "Technical debt", fr: "Dette technique"},
  dependencies: {en: "Dependencies", fr: "Dépendances"},
  errors: {en: "Error handling", fr: "Gestion d'erreurs"},
  futurology: {en: "Futurology", fr: "Futurologie"},
  history: {en: "History", fr: "Histoire"},
  i18n: {en: "Internationalisation", fr: "Internationalisation"},
  modelling: {en: "Data modelling", fr: "Modélisation"},
  packaging: {en: "Packaging", fr: "Packaging"},
  patterns: {en: "Design patterns", fr: "Patterns"},
  performance: {en: "Performance", fr: "Performance"},
  preservation: {en: "Preservation", fr: "Préservation"},
  refactoring: {en: "Refactoring", fr: "Refactoring"},
  simulation: {en: "Simulation", fr: "Simulation"},
  standards: {en: "Web standards", fr: "Standards du web"},
  testimony: {en: "Testimony", fr: "Témoignage"},
  testing: {en: "Testing", fr: "Tests"},
  ux: {en: "UI/UX", fr: "UI/UX"}
}

const TECH = "https://javarome.medium.com/"
const RR0 = "https://rr0.medium.com/"
const PRO = ["pro"], PERSONAL = ["personal"], BOTH = ["pro", "personal"]

export const ARTICLES = [
  // --- medium.com/@javarome ---
  {
    title: "Vanilla programming: Internationalization", url: "/articles/vanilla-programming-internationalization/", medium: TECH + "vanilla-programming-internationalization-7f07443a951a",
    date: [2026, 8, 1], topic: "code", tags: ["i18n", "architecture"], sk: ["vanillaTS"], sites: PRO,
    en: "Internationalisation is cheap as long as it is designed early: a small framework-free TypeScript method where the compiler checks the translations.",
    fr: "L'internationalisation ne coûte presque rien si on la prévoit tôt : une petite méthode TypeScript sans framework, où le compilateur vérifie les traductions."
  },
  {
    title: "Implementation: Static or not static?", url: "/articles/implementation-static-or-not-static/", medium: TECH + "implementation-static-or-not-static-56f2df933889",
    date: [2026, 7, 30], topic: "code", tags: ["cleanCode", "testing"], sk: ["oop"], sites: PRO,
    en: "From global variables to modules, what static code really costs (mocking, hidden dependencies, security) and the few cases where it is legitimate.",
    fr: "Des variables globales aux modules, ce que coûte vraiment le code statique (tests, dépendances cachées, sécurité) et les rares cas où il se justifie."
  },
  {
    title: "Programming: Smells", url: "/articles/programming-smells/", medium: TECH + "programming-smells-5180b9dc63bb",
    date: [2026, 7, 28], topic: "code", tags: ["cleanCode", "refactoring"], sk: ["oop"], sites: PRO,
    en: "The design flaws linters do not catch: duplication, magic values, loose typing, non-atomic state… and how to recognise them.",
    fr: "Les défauts de conception que les linters ne voient pas : duplication, valeurs magiques, typage lâche, états non atomiques… et comment les reconnaître."
  },
  {
    title: "What If AI Does Not Replace Us, but Uses Us?", url: "/articles/what-if-ai-does-not-replace-us-but-uses-us/", medium: TECH + "what-if-ai-does-not-replace-us-but-uses-us-aa1a90b8163e",
    date: [2026, 6, 6], topic: "ai", tags: ["futurology"], sk: [], sites: BOTH,
    en: "Another scenario than replacement: a world optimised by AIs, where humans stay useful, but as resources.",
    fr: "Un autre scénario que le remplacement : un monde optimisé par des IA où les humains restent utiles, mais comme ressources."
  },
  {
    title: "Vanilla selection UI of browser elements", url: "/articles/vanilla-selection-ui-of-browser-elements/", medium: TECH + "vanilla-selection-ui-of-browser-elements-3679f5222bda",
    date: [2025, 7, 22], topic: "web", tags: ["ux"], sk: ["vanillaJS", "webComponents", "css"], sites: PRO,
    en: "Selecting any element of a page as in Figma or Canva, web components included, with standard APIs only.",
    fr: "Sélectionner n'importe quel élément d'une page comme dans Figma ou Canva, composants web compris, avec les seules API standard."
  },
  {
    title: "Implementation: Resizable Grid", url: "/articles/implementation-resizable-grid/", medium: TECH + "implementation-resizable-grid-49ba6f1a2396",
    date: [2025, 7, 5], topic: "web", tags: ["ux"], sk: ["vanillaJS", "css"], sites: PRO,
    en: "Building side panels that can be resized, shown and hidden on top of CSS Grid, with transitions.",
    fr: "Construire des panneaux latéraux redimensionnables et masquables avec CSS Grid, transitions comprises."
  },
  {
    title: "Futurology: AI", url: "/articles/futurology-ai/", medium: TECH + "futurology-ai-efb702c8df0f",
    date: [2025, 4, 27], topic: "ai", tags: ["futurology"], sk: [], sites: BOTH,
    en: "If AIs come to have feelings and limits, which rights should they be entitled to, and how would we live together?",
    fr: "Si les IA en viennent à avoir des sentiments et des limites, à quels droits pourraient-elles prétendre, et comment cohabiter ?"
  },
  {
    title: "JavaScript: Modules", url: "/articles/javascript-modules/", medium: TECH + "javascript-modules-e1464a196088",
    date: [2025, 1, 25], topic: "web", tags: ["dependencies", "history"], sk: ["js", "ts", "nodejs"], sites: PRO,
    en: "AMD, CommonJS, UMD, ES modules: how JavaScript got into such a mess, and why ESM alone is now enough.",
    fr: "AMD, CommonJS, UMD, modules ES : comment JavaScript en est arrivé là, et pourquoi ESM suffit désormais."
  },
  {
    title: "Implementation: Refactoring", url: "/articles/implementation-refactoring/", medium: TECH + "implementation-refactoring-ea0e278c716f",
    date: [2024, 10, 23], topic: "code", tags: ["refactoring", "cleanCode"], sk: [], sites: PRO,
    en: "Concrete reasons to refactor, down to a few lines: factoring out, isolating invariants, extracting functions.",
    fr: "Des raisons concrètes de refactorer, à l'échelle de quelques lignes : factoriser, isoler les invariants, extraire des fonctions."
  },
  {
    title: "Project: Testing", url: "/articles/project-testing/", medium: TECH + "project-testing-eeffe8456eee",
    date: [2024, 9, 20], topic: "practice", tags: ["testing"], sk: [], sites: PRO,
    en: "Tests do more than find bugs: they improve the design and enforce a contract. What to test, how far, and how.",
    fr: "Les tests ne servent pas qu'à trouver des bugs : ils améliorent la conception et garantissent un contrat. Que tester, jusqu'où, et comment."
  },
  {
    title: "Programming: Be refactorable", url: "/articles/programming-refactoring/", medium: TECH + "programming-refactoring-b8e23d6f88a",
    date: [2024, 9, 14], topic: "code", tags: ["refactoring", "cleanCode"], sk: [], sites: PRO,
    en: "Before refactoring, code has to be refactorable: the tools and the writing habits that make it easy.",
    fr: "Avant de refactorer, il faut que le code s'y prête : les outils et les habitudes d'écriture qui facilitent la tâche."
  },
  {
    title: "Implementation: Web browser extension", url: "/articles/implementation-web-browser-extension/", medium: TECH + "implementation-web-browser-extension-9fccce983dea",
    date: [2024, 7, 26], topic: "web", tags: ["architecture"], sk: ["js", "html"], sites: PRO,
    en: "How a browser extension is built, from its files and background tasks to messages, tests and store review.",
    fr: "Comment se construit une extension de navigateur, des fichiers et tâches de fond aux messages, aux tests et à la validation par les stores."
  },
  {
    title: "Implementation: Errors", url: "/articles/implementation-errors/", medium: TECH + "implementation-errors-ffb258b136d0",
    date: [2024, 7, 5], topic: "code", tags: ["errors"], sk: [], sites: PRO,
    en: "From error codes to exceptions: classifying errors, handling them at the right level and keeping them easy to debug.",
    fr: "Des codes d'erreur aux exceptions : classer les erreurs, les traiter au bon niveau et garder un code facile à déboguer."
  },
  {
    title: "Implementation: Vanilla Web Components", url: "/articles/implementation-vanilla-web-components/", medium: TECH + "implementation-vanilla-web-components-66347b4dafca",
    date: [2024, 7, 5], topic: "web", tags: ["standards"], sk: ["webComponents", "vanillaJS"], sites: PRO,
    en: "The basic steps to write a web component with nothing but what the browser already provides.",
    fr: "Les étapes de base pour écrire un composant web avec ce que le navigateur fournit déjà, et rien d'autre."
  },
  {
    title: "Implementation: UI: Horizontal page slider", url: "/articles/implementation-ui-horizontal-page-slider/", medium: TECH + "implementation-ui-horizontal-page-slider-acd92d799aaa",
    date: [2024, 7, 4], topic: "web", tags: ["ux"], sk: ["css", "vanillaJS"], sites: PRO,
    en: "A full-page horizontal slider, first in pure CSS, then with swipe gestures in vanilla JavaScript.",
    fr: "Un défilement horizontal pleine page, d'abord en CSS pur, puis avec les gestes tactiles en JavaScript vanilla."
  },
  {
    title: "Implementation: UI: Comparing software and hardware-accelerated transitions on mobile",
    url: "/articles/coding-comparing-software-and-hardware-accelerated-transitions-on-mobile/", medium: TECH + "coding-comparing-software-and-hardware-accelerated-transitions-on-mobile-d0988a5e6a92",
    date: [2024, 7, 2], topic: "web", tags: ["performance", "ux"], sk: ["css"], sites: PRO,
    en: "Can the web be as smooth as a native app? It depends on how transitions are written, and on the target device.",
    fr: "Le web peut-il être aussi fluide qu'une application native ? Tout dépend de l'écriture des transitions et de l'appareil visé."
  },
  {
    title: "Implementation: UI: A scalable phone", url: "/articles/coding-a-scalable-phone/", medium: TECH + "coding-a-scalable-phone-78eb1ea4e801",
    date: [2024, 7, 2], topic: "web", tags: ["ux"], sk: ["css"], sites: PRO,
    en: "Drawing and animating a phone in pure CSS, at any size.",
    fr: "Dessiner et animer un téléphone en CSS pur, à n'importe quelle taille."
  },
  {
    title: "Design: Abstraction", url: "/articles/abstraction/", medium: TECH + "abstraction-47152df2219c",
    date: [2024, 6, 29], topic: "design", tags: ["architecture"], sk: ["oop"], sites: PRO,
    en: "Abstractions are everywhere, even for those who dislike them: what makes a good one, and when to introduce it.",
    fr: "Les abstractions sont partout, même chez ceux qui ne les aiment pas : ce qui en fait une bonne, et quand l'introduire."
  },
  {
    title: "Implementation: Do you still need Sass today?", url: "/articles/implementation-do-you-still-need-sass-today/", medium: TECH + "implementation-do-you-still-need-sass-today-f8dfe3456ab7",
    date: [2024, 6, 27], topic: "web", tags: ["standards"], sk: ["css", "sass"], sites: PRO,
    en: "Imports, variables, computations, nesting: a before/after comparison of what standard CSS now does by itself.",
    fr: "Imports, variables, calculs, imbrication : une comparaison avant/après de ce que le CSS standard sait désormais faire seul."
  },
  {
    title: "Design: Context", url: "/articles/design-context/", medium: TECH + "design-context-4df058d43da5",
    date: [2024, 6, 25], topic: "design", tags: ["architecture", "patterns"], sk: ["oop"], sites: PRO,
    en: "Using context to simplify signatures and make code adaptable, from a plain condition to an observable context.",
    fr: "Se servir du contexte pour alléger les signatures et rendre le code adaptable, de la simple condition au contexte observable."
  },
  {
    title: "Design: Layers", url: "/articles/design-layers/", medium: TECH + "design-layers-b496f2891580",
    date: [2024, 6, 19], topic: "design", tags: ["architecture"], sk: ["oop"], sites: PRO,
    en: "Why and how to split an application into layers, on the client, on the server, or on both with the same design.",
    fr: "Pourquoi et comment découper une application en couches, côté client, côté serveur, ou des deux côtés avec la même conception."
  },
  {
    title: "Design: Chain of responsibilities", url: "/articles/design-chain-of-responsibilities/", medium: TECH + "design-chain-of-responsibilities-009bfaa7fe97",
    date: [2024, 6, 18], topic: "design", tags: ["patterns"], sk: ["oop"], sites: PRO,
    en: "Adding a cache, or any other step, to an existing process without making it more complex.",
    fr: "Ajouter un cache, ou toute autre étape, à un traitement existant sans le compliquer."
  },
  {
    title: "Deploy: Publishing a package", url: "/articles/deploy-publishing-a-package/", medium: TECH + "deploy-publishing-a-package-b279a0559e77",
    date: [2024, 6, 11], topic: "practice", tags: ["packaging"], sk: ["npm", "ts"], sites: PRO,
    en: "Everything it takes to publish an npm package properly: exports, types, executables, scripts and what to leave out.",
    fr: "Tout ce qu'il faut pour publier proprement un paquet npm : exports, types, exécutables, scripts et fichiers à exclure."
  },
  {
    title: "Development: A simple vanilla monorepo", url: "/articles/a-simple-vanilla-monorepo/", medium: TECH + "a-simple-vanilla-monorepo-63739e797630",
    date: [2024, 6, 6], topic: "practice", tags: ["packaging"], sk: ["npm", "nodejs", "vite"], sites: PRO,
    en: "Setting up a monorepo with npm workspaces alone, without any dedicated tool.",
    fr: "Mettre en place un monorepo avec les seuls workspaces npm, sans outil dédié."
  },
  {
    title: "Coding: Dark mode", url: "/articles/coding-dark-mode/", medium: TECH + "coding-dark-mode-b66cb4d43a4c",
    date: [2024, 6, 4], topic: "web", tags: ["ux", "standards"], sk: ["css"], sites: PRO,
    en: "Honouring the user's system preference through standard media queries instead of reinventing a switch.",
    fr: "Respecter la préférence système de l'utilisateur avec les media queries standard, au lieu de réinventer un interrupteur."
  },
  {
    title: "Design: #noFramework", url: "/articles/design-noframework/", medium: TECH + "design-noframework-bbc00a02d9b3",
    date: [2022, 2, 27], topic: "design", tags: ["architecture", "dependencies", "standards"], sk: ["vanillaJS", "webComponents"], sites: PRO,
    en: "What frameworks really cost, and how to do without them using standards, libraries and patterns. Discussed on Hacker News and translated by InfoQ China.",
    fr: "Ce que coûtent vraiment les frameworks, et comment s'en passer avec des standards, des bibliothèques et des patterns. Discuté sur Hacker News et traduit par InfoQ China."
  },
  {
    title: "Framework or Library", url: "/articles/framework-or-library/", medium: TECH + "framework-or-library-6711f998d978",
    date: [2022, 1, 23], topic: "design", tags: ["dependencies", "architecture"], sk: [], sites: PRO,
    en: "Two words often mixed up, two very different impacts on an application: who calls whom, and who keeps control.",
    fr: "Deux mots souvent confondus, deux impacts très différents sur une application : qui appelle qui, et qui garde le contrôle."
  },
  {
    title: "Programming: Naming", url: "/articles/programming-naming/", medium: TECH + "programming-naming-361a41c86928",
    date: [2021, 4, 3], topic: "code", tags: ["cleanCode"], sk: [], sites: PRO,
    en: "Code is written for people before machines: how to choose names that say what things are, and why it reveals the design.",
    fr: "On écrit du code pour des humains avant les machines : comment choisir des noms qui disent ce que sont les choses, et ce qu'ils révèlent de la conception."
  },
  {
    title: "Developers Bad habits", url: "/articles/developers-bad-habits/", medium: TECH + "developers-bad-habits-2e99a174b514",
    date: [2021, 2, 19], topic: "practice", tags: ["cleanCode"], sk: [], sites: PRO,
    en: "Copy and paste, silenced errors, workarounds, blaming others: the reflexes we all have, and why they end up costing more.",
    fr: "Copier-coller, erreurs étouffées, contournements, faute des autres : des réflexes que nous avons tous, et pourquoi ils finissent par coûter plus cher."
  },
  {
    title: "Implementation: A Better CSS", url: "/articles/implementation-a-better-css/", medium: TECH + "implementation-a-better-css-961443b81531",
    date: [2020, 12, 12], topic: "web", tags: ["standards"], sk: ["css"], sites: PRO,
    en: "Why CSS confuses even developers, and a prototype of a clearer language to get more familiar with it.",
    fr: "Pourquoi le CSS déroute même les développeurs, et le prototype d'un langage plus clair pour mieux l'apprivoiser."
  },
  {
    title: "Stellarium for Java, alpha", url: "/articles/stellarium-for-java-alpha/", medium: TECH + "stellarium-for-java-alpha-a58dc7e3e6ae",
    date: [2020, 10, 24], topic: "practice", tags: ["astronomy", "history"], sk: ["java", "jogl"], sites: BOTH,
    en: "The first usable version of S4J, selected for a JavaOne session, and how it was meant to lead to UFO@home. First written in 2008.",
    fr: "La première version utilisable de S4J, sélectionnée pour une session JavaOne, et comment elle devait mener à UFO@home. Écrit à l'origine en 2008."
  },
  {
    title: "The Stellarium for Java notebook", url: "/articles/le-carnet-de-notes-de-s4j/", medium: TECH + "le-carnet-de-notes-de-s4j-548fd32155d8",
    date: [2020, 10, 24], topic: "practice", tags: ["astronomy", "history"], sk: ["java"], sites: BOTH,
    en: "What the audience thought of the Stellarium for Java session at JavaOne 2008.",
    fr: "Ce que le public a pensé de la session Stellarium for Java à JavaOne 2008."
  },
  {
    title: "So far ago… from ‘Frisco", url: "/articles/so-far-ago-from-frisco/", medium: TECH + "so-far-ago-from-frisco-318ddf9bbc14",
    date: [2020, 10, 24], topic: "practice", tags: ["history"], sk: ["java"], sites: BOTH,
    en: "A day-by-day diary of JavaOne 2008 in San Francisco, as a speaker.",
    fr: "Le journal, jour par jour, de JavaOne 2008 à San Francisco, côté intervenant."
  },
  {
    title: "Career: Recruitment", url: "/articles/career-recruitment/", medium: TECH + "career-recruitment-d80f1d36694a",
    date: [2020, 8, 19], topic: "practice", tags: ["career"], sk: [], sites: PRO,
    en: "Understanding recruiters' habits, from first contact to compensation, to respond to them better.",
    fr: "Comprendre les habitudes des recruteurs, du premier contact à la rémunération, pour mieux leur répondre."
  },
  {
    title: "Refactoring: Resource management", url: "/articles/refactoring-resource-management/", medium: TECH + "refactoring-resource-management-7546e9d5f333",
    date: [2020, 7, 23], topic: "code", tags: ["errors", "refactoring"], sk: ["java"], sites: PRO,
    en: "Connections, files, memory: releasing resources in every case, even when something fails.",
    fr: "Connexions, fichiers, mémoire : libérer les ressources dans tous les cas, même en cas d'erreur."
  },
  {
    title: "Design: Single Responsibility Principle", url: "/articles/design-srp/", medium: TECH + "design-srp-a5bc51a1a3d1",
    date: [2020, 7, 12], topic: "design", tags: ["architecture", "patterns"], sk: ["oop"], sites: PRO,
    en: "The single responsibility principle, illustrated from widgets to data structures, and well beyond software.",
    fr: "Le principe de responsabilité unique, illustré des widgets aux structures de données, et bien au-delà du logiciel."
  },
  {
    title: "Design: What is simple?", url: "/articles/design-what-is-simple/", medium: TECH + "design-what-is-simple-7e19e557949b",
    date: [2020, 6, 25], topic: "design", tags: ["architecture", "cleanCode"], sk: [], sites: PRO,
    en: "Simplicity has no universal definition: why to aim for the simplicity of the part being maintained, by grouping and splitting.",
    fr: "La simplicité n'a pas de définition universelle : pourquoi viser celle de la partie qu'on maintient, en regroupant et en découpant."
  },
  {
    title: "UI/UX: Myths and misconceptions", url: "/articles/ui-ux-myths-and-misconceptions/", medium: TECH + "ui-ux-myths-and-misconceptions-78d234c61804",
    date: [2020, 6, 25], topic: "web", tags: ["ux"], sk: ["css"], sites: PRO,
    en: "UI is not about looks, CSS is coding, and the interface should come first: a few received ideas put right.",
    fr: "L'UI n'est pas affaire d'esthétique, le CSS est du code, et l'interface devrait venir en premier : quelques idées reçues corrigées."
  },
  {
    title: "Design: Dependencies", url: "/articles/design-third-party-dependencies/", medium: TECH + "design-third-party-dependencies-e4bcb0d816da",
    date: [2020, 6, 25], topic: "design", tags: ["dependencies"], sk: ["npm"], sites: PRO,
    en: "When to rely on third-party code, when to avoid it, and how to stay free to replace it.",
    fr: "Quand s'appuyer sur du code tiers, quand s'en passer, et comment rester libre d'en changer."
  },
  {
    title: "Programming: Optionality and Defaults", url: "/articles/refactoring-optional-parameter/", medium: TECH + "refactoring-optional-parameter-ded598bdb03a",
    date: [2020, 6, 25], topic: "code", tags: ["cleanCode", "refactoring"], sk: ["oop"], sites: PRO,
    en: "Optional parameters look simple but hide several contracts in one: what they cost, and what to use instead.",
    fr: "Les paramètres optionnels semblent simples mais cachent plusieurs contrats en un : ce qu'ils coûtent, et par quoi les remplacer."
  },
  {
    title: "Project: Quick & dirty", url: "/articles/project-quick-dirty/", medium: TECH + "project-quick-dirty-6d2ca4a8eddb",
    date: [2020, 6, 25], topic: "practice", tags: ["debt"], sk: [], sites: PRO,
    en: "Speed today against cost tomorrow: how technical debt builds up, when to deal with it, and how long the product is meant to last.",
    fr: "La vitesse aujourd'hui contre le coût demain : comment naît la dette technique, quand la traiter, et combien de temps le produit doit durer."
  },

  // --- rr0.medium.com ---
  {
    title: "AI writes the account, never the sky", url: RR0 + "ai-writes-the-account-never-the-sky-9e435229eb92",
    date: [2026, 11, 7], topic: "ufo", tags: ["simulation", "testimony"], sk: ["claude"], sites: PERSONAL,
    en: "What AI does in UFO@home (drafting a recording from a testimony) and what it must never do: make up the sky.",
    fr: "Ce que l'IA fait dans UFO@home (ébaucher un enregistrement à partir d'un témoignage) et ce qu'elle ne doit jamais faire : inventer le ciel."
  },
  {
    title: "What the witness said, and where it shows", url: RR0 + "what-the-witness-said-and-where-it-shows-0193b90beeea",
    date: [2026, 11, 7], topic: "ufo", tags: ["testimony"], sk: [], sites: PERSONAL,
    en: "Linking the witness's interview to the very moments of the observation it describes.",
    fr: "Relier l'entretien du témoin aux instants précis de l'observation qu'il raconte."
  },
  {
    title: "Built to outlast its sources", url: RR0 + "built-to-outlast-its-sources-1700b329eb5f",
    date: [2026, 11, 7], topic: "ufo", tags: ["preservation", "architecture"], sk: ["html"], sites: PERSONAL,
    en: "The first UFO@home died with Java applets: how the new one is built to still play the same in twenty years.",
    fr: "Le premier UFO@home a disparu avec les applets Java : comment le nouveau est conçu pour se rejouer à l'identique dans vingt ans."
  },
  {
    title: "What a UFO reconstruction states, and on what", url: RR0 + "what-a-ufo-reconstruction-states-and-on-what-d4cf4c133274",
    date: [2026, 11, 7], topic: "ufo", tags: ["simulation", "modelling"], sk: [], sites: PERSONAL,
    en: "The model behind UFO@home: cases, witnesses, phenomena, and the origin and uncertainty of each value.",
    fr: "Le modèle derrière UFO@home : dossiers, témoins, phénomènes, et l'origine et l'incertitude de chaque valeur."
  },
  {
    title: "Replaying the sky of a UFO sighting", url: RR0 + "replaying-the-sky-of-a-ufo-sighting-d51db4e2742c",
    date: [2026, 11, 7], topic: "ufo", tags: ["simulation", "astronomy"], sk: ["threejs"], sites: PERSONAL,
    en: "Replaying a sighting against the real sky, weather and place, so that every interpretation can be tested.",
    fr: "Rejouer une observation sous le ciel, la météo et le lieu réels, pour pouvoir tester chaque interprétation."
  },
  {
    title: "Database: from text to structure", url: RR0 + "database-from-text-to-structure-9accb048c0bd",
    date: [2024, 9, 25], topic: "ufo", tags: ["modelling", "databases"], sk: [], sites: PERSONAL,
    en: "Why RR0 starts from text and adds structure to it, rather than forcing diverse cases into fixed columns.",
    fr: "Pourquoi RR0 part du texte et l'enrichit d'une structure, plutôt que de forcer des cas très divers dans des colonnes figées."
  },
  {
    title: "Why so many databases?", url: RR0 + "why-so-many-databases-185b60a9cae7",
    date: [2024, 7, 24], topic: "ufo", tags: ["databases"], sk: [], sites: PERSONAL,
    en: "Why UFO databases keep being created, and the practices that would encourage reusing them instead.",
    fr: "Pourquoi on ne cesse de créer des bases de données ovni, et les pratiques qui inciteraient plutôt à les réutiliser."
  },
  {
    title: "Mapping UFO data", url: RR0 + "aggregating-ufo-data-1fece059fcb0",
    date: [2024, 3, 20], topic: "ufo", tags: ["databases", "modelling"], sk: [], sites: PERSONAL,
    en: "Aggregating heterogeneous databases: obsolete, missing, contradictory or redundant data, and what to do about it.",
    fr: "Agréger des bases hétérogènes : données obsolètes, manquantes, contradictoires ou redondantes, et comment y faire face."
  },
  {
    title: "Le syndrome Hatch", url: RR0 + "le-syndrome-hatch-17536cc5d2c8",
    date: [2022, 10, 15], topic: "ufo", tags: ["preservation", "databases"], sk: [], lang: "fr", sites: PERSONAL,
    en: "Researchers' digital archives often vanish with them: five levels to preserve them, from documentation to open source.",
    fr: "Les archives numériques des chercheurs disparaissent souvent avec eux : cinq niveaux pour les préserver, de la documentation à l'open source."
  }
]

// Articles listed by a site, most recent first.
export const articlesOf = siteName => ARTICLES.filter(a => a.sites.includes(siteName))
  .toSorted((a, b) => b.date[0] - a.date[0] || b.date[1] - a.date[1] || b.date[2] - a.date[2])
