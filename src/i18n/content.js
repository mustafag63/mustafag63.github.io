// Central content store for all three languages. Every page reads from here.
// Structure is nested by section so components can destructure directly.

// Language-agnostic project metadata. Order here is the display order.
// Localized fields (title, tag, description, bullets, note) live in each
// locale's projects.list and are matched by id in getProjects().
// wip: true marks a project as in development (status tag gets the accent color).
const projectsBase = [
  {
    id: "argus",
    wip: true,
    stack: "Python · LangGraph · LLMs · Vector DB / RAG · Docker",
    links: [],
  },
  {
    id: "dl-nids",
    wip: false,
    stack: "Python · TensorFlow/Keras · scikit-learn · Zeek · nmap · Locust · Selenium",
    links: [{ label: "GitHub", url: "https://github.com/mustafag63/DL-Based-NIDS" }],
  },
  {
    id: "agent-jury",
    wip: false,
    stack: "Node.js · Express · Next.js · LLM agents · Docker · GitHub Actions",
    links: [{ label: "GitHub", url: "https://github.com/mustafag63/Agent_Jury" }],
  },
  {
    id: "arfio",
    wip: false,
    stack: "LLM agents · Tool calling · Ollama · Cloudflare Workers · D1 · KV",
    links: [{ label: "arfhewallet.dev", url: "https://www.arfhewallet.dev" }],
  },
  {
    id: "aida",
    wip: true,
    stack: "Docker · Ollama · LiteLLM · MCP · iptables · Raspberry Pi · DVWA",
    links: [],
  },
];

const content = {
  en: {
    nav: { home: "Home", projects: "Projects", about: "About", contact: "Contact" },
    hero: {
      name: "Mustafa Gocmen",
      kicker: "AI + Cybersecurity",
      headline: "Securing AI and building AI agents for security",
      positioning:
        "Computer Engineering student. I build LLM-based security agents and treat them as an attack surface too.",
      ctaProjects: "View projects",
      ctaCv: "Download CV",
      ctaContact: "Contact",
    },
    now: {
      eyebrow: "Now",
      // kind is language-agnostic: "building" gets the accent color.
      items: [
        { kind: "building", label: "Building", text: "Argus, an LLM-based SOC analyst agent" },
        { kind: "learning", label: "Learning", text: "HTB Academy: AI Red Teamer path" },
        { kind: "learning", label: "Learning", text: "HTB Academy: Penetration Tester path" },
        { kind: "dev", label: "In development", text: "AIDA, a self-hosted AI pentesting agent" },
      ],
    },
    focus: {
      eyebrow: "Focus",
      items: [
        {
          title: "LLM agents for security",
          text: "Agents that do real security work, like triaging alerts and evaluating risk, built with tools, retrieval and human checkpoints.",
        },
        {
          title: "ML for detection",
          text: "Deep-learning intrusion detection trained on my own lab traffic and validated with multi-seed experiments.",
        },
        {
          title: "Securing AI",
          text: "Treating agents as an attack surface: prompt injection, tool permissions and human-in-the-loop control.",
        },
      ],
    },
    home: {
      projectsEyebrow: "Selected projects",
      viewAll: "All projects →",
      experienceEyebrow: "Experience",
      experienceLead:
        "Research Intern at LIMOS-CNRS, Université Clermont Auvergne. Built a deep-learning network intrusion detection system end to end.",
      readMore: "Read more →",
    },
    about: {
      eyebrow: "About",
      body: "I'm a Computer Engineering student working where AI and security meet. I build LLM-based agents for security work: an AI SOC analyst agent, a deep-learning intrusion detection system, and multi-agent evaluation pipelines. I also treat those agents as an attack surface in their own right, so prompt injection, tool misuse and human-in-the-loop control are part of the design from day one, not an afterthought. I learn by building real systems on my own hardware and measuring honestly how they behave.",
      experienceEyebrow: "Experience",
      role: "Research Intern",
      org: "LIMOS-CNRS, Université Clermont Auvergne",
      supervisor: "Supervisor: Prof. Gérard Chalhoub",
      dateRange: "Jun 2026 – Jul 2026",
      items: [
        "Built a deep-learning network intrusion detection system end to end, from a 3-machine lab (traffic generator, Zeek sensor, attacker) to validated models.",
        "Trained Dense and Variational Autoencoder anomaly detectors; the VAE reached 0.92 ± 0.015 test AUC across 20 seeds.",
        "Engineered a concurrency feature that raised HTTP-flood recall from 2.6% to 95% (ROC-AUC 0.67 → 0.98).",
        "Ran a 9 contamination levels × 20 seeds robustness study with bootstrap confidence intervals, and audited my own pipeline for leakage and confounds.",
      ],
      quote:
        "“Mustafa showed a great deal of technical and debugging autonomy... I believe he has all the qualities to succeed in this domain.”",
      quoteCite: "Prof. Gérard Chalhoub, LIMOS-CNRS",
      skillsEyebrow: "Skills",
      skills: [
        { title: "Languages", items: "Python · JavaScript/TypeScript · Java" },
        { title: "AI / LLM", items: "LLM agents · LangGraph · RAG · Ollama · LiteLLM" },
        {
          title: "Machine Learning",
          items: "PyTorch · TensorFlow/Keras · scikit-learn · NumPy · Pandas · autoencoders/VAE",
        },
        { title: "Security", items: "NIDS · Zeek · Wireshark · tcpdump · DVWA · SIEM · NIST CSF" },
        {
          title: "Backend & DevOps",
          items: "FastAPI · Express · SQLite · Docker · Docker Compose · Linux",
        },
      ],
      certsEyebrow: "Certifications",
      certs: [
        { name: "Google Cybersecurity Certificate", issuer: "Google" },
        { name: "Supervised Machine Learning", issuer: "IBM" },
        { name: "Unsupervised Machine Learning", issuer: "IBM" },
        { name: "Deep Learning & Neural Networks", issuer: "IBM" },
        { name: "DELF B2", issuer: "Diplôme d'Études en Langue Française" },
        { name: "AI Red Teamer path", issuer: "HTB Academy", status: "In progress" },
        { name: "Penetration Tester path", issuer: "HTB Academy", status: "In progress" },
      ],
      eduEyebrow: "Education",
      degree: "B.Sc. Computer Engineering",
      eduMeta: "Abdullah Gül University, Kayseri, Turkey · Oct 2023 – Present",
    },
    projects: {
      eyebrow: "Projects",
      list: [
        {
          id: "argus",
          title: "Argus: AI SOC Analyst Agent",
          tag: "In development",
          description:
            "An LLM-based agent that takes on the repetitive first steps of a SOC analyst's work. It reads security logs and alerts, figures out what actually matters, enriches it with threat intelligence, maps it to MITRE ATT&CK and writes a clear incident report a human can act on.",
          bullets: [
            "Agentic workflow: a multi-step pipeline (triage → enrichment → verdict → report) built with LangGraph.",
            "RAG-grounded decisions: the agent retrieves from a security knowledge base (ATT&CK techniques, detection rules, threat intel) instead of relying only on what the model remembers.",
            "Secured by design: the agent is treated as an attack surface too. Log content is handled as untrusted input, tool access is limited, and high-impact decisions stay with a human.",
            "Realistic lab: tested against attack traffic generated in my own isolated lab (Raspberry Pi + MacBook running a local LLM).",
          ],
          note: "Repo coming soon",
        },
        {
          id: "dl-nids",
          title: "DL-Based-NIDS: Deep Learning Intrusion Detection",
          tag: "Research · LIMOS-CNRS",
          description:
            "An anomaly-based network intrusion detection system built end-to-end during a CNRS research internship, from a physical lab and raw traffic capture to statistically validated models.",
          bullets: [
            "Own dataset, not a stale benchmark: a 3-machine lab (traffic generator, Zeek sensor, attacker) produced 36,705 labeled flows across 8 capture windows, with port scans, HTTP floods and Slowloris attacks.",
            "Found and fixed a blind spot: the models missed HTTP floods almost entirely (2.6% recall). A new concurrency feature I engineered raised recall to 95% (ROC-AUC 0.67 → 0.98) at only +0.5 pt false-positive cost.",
            "Robustness study: 9 contamination levels × 20 seeds with bootstrap confidence intervals. Even 1% attack traffic leaking into training data measurably degrades detection.",
            "Rigor: caught and fixed my own test-set leakage, removed a confound in the evaluation, and explained VAE posterior collapse with PCA instead of tuning around it.",
          ],
        },
        {
          id: "agent-jury",
          title: "Agent_Jury: Multi-Agent AI Evaluation",
          tag: "",
          description:
            "Three specialized LLM agents (Feasibility, Innovation, Risk & Ethics) independently evaluate a startup proposal. A weighted scoring and consensus step then produces a final verdict.",
          bullets: [
            "Hardened against its own inputs: prompt-injection sanitization, boundary-tagged prompts, and schema validation on every LLM output.",
            "Reliability checks on the AI itself: dual-pass consistency testing, bias and uncertainty flags, and cross-agent consensus analysis.",
            "Resilient: multi-provider LLM fallback with exponential backoff.",
            "Production-minded: ECDSA-signed, tamper-evident verdicts, PII redaction and data retention, audit trail, rate limiting, Prometheus metrics, Docker and CI/CD.",
          ],
        },
        {
          id: "arfio",
          title: "Arfio: Secure AI Agent for a Privacy-First Wallet",
          tag: "",
          description:
            "The AI agent inside Arfhe Wallet, a privacy-first browser wallet built by ArfDAO and available on the Chrome Web Store. I designed and built the agent and its backend.",
          bullets: [
            "Natural-language wallet control: users operated the wallet through 20 agent tools instead of menus.",
            "Human-in-the-loop by design: the agent never acts on its own. Every action is shown as a proposal and runs only after the user explicitly confirms it.",
            "Defended against prompt injection, with per-tool permission limits so the agent can't reach beyond its scope. Risky or out-of-scope requests are refused.",
            "Self-hosted LLM: user data stays off third-party AI APIs, with an opt-in mode for users to bring their own server.",
            "Backend: Cloudflare Workers with D1 and KV.",
          ],
        },
        {
          id: "aida",
          title: "AIDA: Self-Hosted AI Pentesting Agent",
          tag: "In development",
          description:
            "Ran AIDA, an open-source autonomous pentesting agent, fully on my own hardware with a local LLM instead of a cloud API. No data leaves the lab, and the agent can only reach the targets I allow.",
          bullets: [
            "Isolated lab: the agent runs in Docker on a Raspberry Pi 5, and LLM inference runs on a MacBook (Ollama). The two are linked only through a physical switch. DVWA serves as the target.",
            "Containment: iptables rules lock the pentest container to the target alone, with no internet access. A firewall restricts the LLM port to the Pi, and SSH is key-only.",
            "Made a local model drive a Claude-native agent: bridged AIDA's Claude Code driver to Ollama through a LiteLLM proxy. Traced broken tool calls to a provider-prefix bug and missing thinking support. After the fix, qwen3:14b ran real MCP tools (e.g. nmap scans) with no hallucinated parameters.",
          ],
        },
      ],
      otherWork: {
        eyebrow: "Other work",
        note: "Freelance and client projects",
        items: [
          {
            name: "Flaneur Bakes",
            description:
              "Inventory, recipe and sales system for a working café (Flask, SQLite, desktop app).",
            stack: "",
            links: [{ label: "GitHub", url: "https://github.com/mustafag63/Flaneur-Stok_Takibi" }],
          },
          {
            name: "Lazer POS",
            description:
              "An offline-first point-of-sale system for a laser tag and PS5 lounge venue, running on a single touchscreen PC. It handles sales, split payments, refunds, PS5 lounge sessions, and thermal receipts with QR codes. Sales records can't be deleted, every critical action goes to an audit log, and admin access requires PIN re-authentication.",
            stack: "FastAPI · SQLite · React · TypeScript",
            links: [],
          },
        ],
      },
    },
    contact: {
      eyebrow: "Contact",
      lead: "Email is the fastest way to reach me. I'm also on the platforms below.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      cvLabel: "CV / Resume",
      cvValue: "Download PDF ↓",
    },
    footer: "© 2026 Mustafa Gocmen",
  },

  fr: {
    nav: { home: "Accueil", projects: "Projets", about: "À propos", contact: "Contact" },
    hero: {
      name: "Mustafa Gocmen",
      kicker: "IA + Cybersécurité",
      headline: "Sécuriser l'IA et créer des agents d'IA pour la sécurité",
      positioning:
        "Étudiant en génie informatique. Je développe des agents de sécurité basés sur des LLM et je les traite aussi comme une surface d'attaque.",
      ctaProjects: "Voir les projets",
      ctaCv: "Télécharger le CV",
      ctaContact: "Contact",
    },
    now: {
      eyebrow: "En ce moment",
      items: [
        { kind: "building", label: "Je construis", text: "Argus, un agent analyste SOC basé sur des LLM" },
        { kind: "learning", label: "J'apprends", text: "HTB Academy\u00a0: parcours AI Red Teamer" },
        { kind: "learning", label: "J'apprends", text: "HTB Academy\u00a0: parcours Penetration Tester" },
        { kind: "dev", label: "En développement", text: "AIDA, un agent de pentest IA auto-hébergé" },
      ],
    },
    focus: {
      eyebrow: "Axes",
      items: [
        {
          title: "Agents LLM pour la sécurité",
          text: "Des agents qui accomplissent un vrai travail de sécurité, comme le tri des alertes et l'évaluation des risques, construits avec des outils, de la recherche d'informations et des points de contrôle humains.",
        },
        {
          title: "ML pour la détection",
          text: "Une détection d'intrusion par deep learning, entraînée sur le trafic de mon propre lab et validée par des expériences multi-seed.",
        },
        {
          title: "Sécuriser l'IA",
          text: "Traiter les agents comme une surface d'attaque\u00a0: prompt injection, permissions des outils et contrôle human-in-the-loop.",
        },
      ],
    },
    home: {
      projectsEyebrow: "Projets sélectionnés",
      viewAll: "Tous les projets →",
      experienceEyebrow: "Expérience",
      experienceLead:
        "Stagiaire de recherche au LIMOS-CNRS, Université Clermont Auvergne. J'y ai développé de bout en bout un système de détection d'intrusion réseau basé sur le deep learning.",
      readMore: "Lire la suite →",
    },
    about: {
      eyebrow: "À propos",
      body: "Je suis étudiant en génie informatique et je travaille à la croisée de l'IA et de la sécurité. Je développe des agents basés sur des LLM pour le travail de sécurité\u00a0: un agent analyste SOC basé sur l'IA, un système de détection d'intrusion par deep learning et des pipelines d'évaluation multi-agents. Je traite aussi ces agents comme une surface d'attaque à part entière\u00a0: la prompt injection, le détournement d'outils et le contrôle human-in-the-loop font partie de la conception dès le premier jour, et non après coup. J'apprends en construisant de vrais systèmes sur mon propre matériel et en mesurant honnêtement leur comportement.",
      experienceEyebrow: "Expérience",
      role: "Stagiaire de recherche",
      org: "LIMOS-CNRS, Université Clermont Auvergne",
      supervisor: "Encadrant\u00a0: Prof. Gérard Chalhoub",
      dateRange: "Juin 2026 – Juil. 2026",
      items: [
        "Développement de bout en bout d'un système de détection d'intrusion réseau basé sur le deep learning, d'un lab à 3 machines (générateur de trafic, sonde Zeek, attaquant) jusqu'à des modèles validés.",
        "Entraînement de détecteurs d'anomalies à autoencodeur dense et variationnel\u00a0; le VAE a atteint un AUC de test de 0,92 ± 0,015 sur 20 seeds.",
        "Conception d'une caractéristique de concurrence qui a fait passer le recall sur les HTTP floods de 2,6\u00a0% à 95\u00a0% (ROC-AUC 0,67 → 0,98).",
        "Étude de robustesse sur 9 niveaux de contamination × 20 seeds avec intervalles de confiance bootstrap, et audit de mon propre pipeline pour détecter fuites de données et facteurs de confusion.",
      ],
      quote:
        "«\u00a0Mustafa a fait preuve d'une grande autonomie technique et de débogage... Je pense qu'il a toutes les qualités pour réussir dans ce domaine.\u00a0»",
      quoteCite: "Prof. Gérard Chalhoub, LIMOS-CNRS",
      skillsEyebrow: "Compétences",
      skills: [
        { title: "Langages", items: "Python · JavaScript/TypeScript · Java" },
        { title: "IA / LLM", items: "LLM agents · LangGraph · RAG · Ollama · LiteLLM" },
        {
          title: "Machine Learning",
          items: "PyTorch · TensorFlow/Keras · scikit-learn · NumPy · Pandas · autoencoders/VAE",
        },
        { title: "Sécurité", items: "NIDS · Zeek · Wireshark · tcpdump · DVWA · SIEM · NIST CSF" },
        {
          title: "Backend & DevOps",
          items: "FastAPI · Express · SQLite · Docker · Docker Compose · Linux",
        },
      ],
      certsEyebrow: "Certifications",
      certs: [
        { name: "Google Cybersecurity Certificate", issuer: "Google" },
        { name: "Supervised Machine Learning", issuer: "IBM" },
        { name: "Unsupervised Machine Learning", issuer: "IBM" },
        { name: "Deep Learning & Neural Networks", issuer: "IBM" },
        { name: "DELF B2", issuer: "Diplôme d'Études en Langue Française" },
        { name: "AI Red Teamer path", issuer: "HTB Academy", status: "En cours" },
        { name: "Penetration Tester path", issuer: "HTB Academy", status: "En cours" },
      ],
      eduEyebrow: "Formation",
      degree: "Licence en génie informatique",
      eduMeta: "Université Abdullah Gül, Kayseri, Turquie · Oct. 2023 – Présent",
    },
    projects: {
      eyebrow: "Projets",
      list: [
        {
          id: "argus",
          title: "Argus\u00a0: agent analyste SOC basé sur l'IA",
          tag: "En développement",
          description:
            "Un agent basé sur des LLM qui prend en charge les premières étapes répétitives du travail d'un analyste SOC. Il lit les logs et les alertes de sécurité, identifie ce qui compte vraiment, l'enrichit avec du renseignement sur les menaces, le relie à MITRE ATT&CK et rédige un rapport d'incident clair sur lequel un humain peut agir.",
          bullets: [
            "Workflow agentique\u00a0: un pipeline en plusieurs étapes (tri → enrichissement → verdict → rapport) construit avec LangGraph.",
            "Décisions ancrées par RAG\u00a0: l'agent interroge une base de connaissances de sécurité (techniques ATT&CK, règles de détection, renseignement sur les menaces) au lieu de s'appuyer uniquement sur ce que le modèle a mémorisé.",
            "Sécurisé dès la conception\u00a0: l'agent est lui aussi traité comme une surface d'attaque. Le contenu des logs est considéré comme une entrée non fiable, l'accès aux outils est limité et les décisions à fort impact restent entre les mains d'un humain.",
            "Lab réaliste\u00a0: testé contre du trafic d'attaque généré dans mon propre lab isolé (Raspberry Pi + MacBook exécutant un LLM local).",
          ],
          note: "Dépôt bientôt disponible",
        },
        {
          id: "dl-nids",
          title: "DL-Based-NIDS\u00a0: détection d'intrusion par deep learning",
          tag: "Recherche · LIMOS-CNRS",
          description:
            "Un système de détection d'intrusion réseau par anomalies, construit de bout en bout lors d'un stage de recherche au CNRS, d'un lab physique et de la capture de trafic brut jusqu'à des modèles validés statistiquement.",
          bullets: [
            "Un dataset propre, pas un benchmark obsolète\u00a0: un lab à 3 machines (générateur de trafic, sonde Zeek, attaquant) a produit 36\u00a0705 flux étiquetés sur 8 fenêtres de capture, avec des scans de ports, des HTTP floods et des attaques Slowloris.",
            "Un angle mort trouvé et corrigé\u00a0: les modèles manquaient presque entièrement les HTTP floods (recall de 2,6\u00a0%). Une nouvelle caractéristique de concurrence que j'ai conçue a porté le recall à 95\u00a0% (ROC-AUC 0,67 → 0,98) pour un coût de seulement +0,5 pt de faux positifs.",
            "Étude de robustesse\u00a0: 9 niveaux de contamination × 20 seeds avec intervalles de confiance bootstrap. Même 1\u00a0% de trafic d'attaque infiltré dans les données d'entraînement dégrade la détection de façon mesurable.",
            "Rigueur\u00a0: j'ai repéré et corrigé une fuite dans mon propre jeu de test, éliminé un facteur de confusion dans l'évaluation, et expliqué le posterior collapse du VAE par une PCA au lieu de le contourner à coups de réglages.",
          ],
        },
        {
          id: "agent-jury",
          title: "Agent_Jury\u00a0: évaluation IA multi-agents",
          tag: "",
          description:
            "Trois agents LLM spécialisés (Faisabilité, Innovation, Risques & Éthique) évaluent indépendamment une proposition de startup. Une étape de notation pondérée et de consensus produit ensuite un verdict final.",
          bullets: [
            "Protégé contre ses propres entrées\u00a0: assainissement contre la prompt injection, prompts balisés par des délimiteurs et validation de schéma sur chaque sortie du LLM.",
            "Contrôles de fiabilité sur l'IA elle-même\u00a0: tests de cohérence en double passe, signalement des biais et de l'incertitude, et analyse du consensus entre agents.",
            "Résilient\u00a0: bascule multi-fournisseurs de LLM avec backoff exponentiel.",
            "Pensé pour la production\u00a0: verdicts signés ECDSA dont toute altération est détectable, masquage des données personnelles (PII) et politique de rétention, piste d'audit, limitation de débit, métriques Prometheus, Docker et CI/CD.",
          ],
        },
        {
          id: "arfio",
          title: "Arfio\u00a0: agent IA sécurisé pour un portefeuille axé sur la confidentialité",
          tag: "",
          description:
            "L'agent IA intégré à Arfhe Wallet, un portefeuille de navigateur axé sur la confidentialité, développé par ArfDAO et disponible sur le Chrome Web Store. J'ai conçu et développé l'agent et son backend.",
          bullets: [
            "Contrôle du portefeuille en langage naturel\u00a0: les utilisateurs pilotaient le portefeuille via 20 outils de l'agent plutôt que par des menus.",
            "Human-in-the-loop par conception\u00a0: l'agent n'agit jamais de lui-même. Chaque action est présentée sous forme de proposition et ne s'exécute qu'après confirmation explicite de l'utilisateur.",
            "Protégé contre la prompt injection, avec des permissions limitées par outil pour que l'agent ne puisse pas sortir de son périmètre. Les demandes risquées ou hors périmètre sont refusées.",
            "LLM auto-hébergé\u00a0: les données des utilisateurs ne passent pas par des API d'IA tierces, avec un mode optionnel permettant aux utilisateurs d'utiliser leur propre serveur.",
            "Backend\u00a0: Cloudflare Workers avec D1 et KV.",
          ],
        },
        {
          id: "aida",
          title: "AIDA\u00a0: agent de pentest IA auto-hébergé",
          tag: "En développement",
          description:
            "J'ai fait tourner AIDA, un agent de pentest autonome open source, entièrement sur mon propre matériel avec un LLM local plutôt qu'une API cloud. Aucune donnée ne quitte le lab, et l'agent ne peut atteindre que les cibles que j'autorise.",
          bullets: [
            "Lab isolé\u00a0: l'agent tourne dans Docker sur un Raspberry Pi 5, et l'inférence LLM sur un MacBook (Ollama). Les deux ne sont reliés que par un switch physique. DVWA sert de cible.",
            "Confinement\u00a0: des règles iptables limitent le conteneur de pentest à la seule cible, sans accès à Internet. Un pare-feu réserve le port du LLM au Pi, et SSH n'accepte que l'authentification par clé.",
            "Un modèle local aux commandes d'un agent conçu pour Claude\u00a0: j'ai relié le driver Claude Code d'AIDA à Ollama via un proxy LiteLLM. J'ai remonté l'origine des appels d'outils défaillants à un bug de préfixe de fournisseur et à l'absence de prise en charge du thinking. Après correction, qwen3:14b a exécuté de vrais outils MCP (par ex. des scans nmap) sans paramètres hallucinés.",
          ],
        },
      ],
      otherWork: {
        eyebrow: "Autres travaux",
        note: "Projets freelance et clients",
        items: [
          {
            name: "Flaneur Bakes",
            description:
              "Système de gestion des stocks, des recettes et des ventes pour un café en activité (Flask, SQLite, application de bureau).",
            stack: "",
            links: [{ label: "GitHub", url: "https://github.com/mustafag63/Flaneur-Stok_Takibi" }],
          },
          {
            name: "Lazer POS",
            description:
              "Un système de point de vente offline-first pour un établissement de laser game avec salon PS5, fonctionnant sur un seul PC à écran tactile. Il gère les ventes, les paiements fractionnés, les remboursements, les sessions du salon PS5 et les tickets thermiques avec QR codes. Les ventes ne peuvent pas être supprimées, chaque action critique est consignée dans un journal d'audit et l'accès administrateur exige une nouvelle authentification par PIN.",
            stack: "FastAPI · SQLite · React · TypeScript",
            links: [],
          },
        ],
      },
    },
    contact: {
      eyebrow: "Contact",
      lead: "L'email est le moyen le plus rapide de me joindre. Vous me trouverez aussi sur les plateformes ci-dessous.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      cvLabel: "CV",
      cvValue: "Télécharger le PDF ↓",
    },
    footer: "© 2026 Mustafa Gocmen",
  },

  tr: {
    nav: { home: "Ana sayfa", projects: "Projeler", about: "Hakkımda", contact: "İletişim" },
    hero: {
      name: "Mustafa Gocmen",
      kicker: "Yapay Zekâ + Siber Güvenlik",
      headline: "Yapay zekâyı güvenli kılmak ve güvenlik için yapay zekâ ajanları geliştirmek",
      positioning:
        "Bilgisayar mühendisliği öğrencisiyim. LLM tabanlı güvenlik ajanları geliştiriyor ve onları da bir saldırı yüzeyi olarak ele alıyorum.",
      ctaProjects: "Projeleri gör",
      ctaCv: "CV'yi indir",
      ctaContact: "İletişim",
    },
    now: {
      eyebrow: "Şu sıralar",
      items: [
        { kind: "building", label: "Geliştiriyorum", text: "Argus, LLM tabanlı bir SOC analisti ajanı" },
        { kind: "learning", label: "Öğreniyorum", text: "HTB Academy: AI Red Teamer yolu" },
        { kind: "learning", label: "Öğreniyorum", text: "HTB Academy: Penetration Tester yolu" },
        { kind: "dev", label: "Geliştirme aşamasında", text: "AIDA, yerel olarak barındırılan bir yapay zekâ pentest ajanı" },
      ],
    },
    focus: {
      eyebrow: "Odak",
      items: [
        {
          title: "Güvenlik için LLM ajanları",
          text: "Alarmları önceliklendirmek ve riski değerlendirmek gibi gerçek güvenlik işleri yapan; araçlar, bilgi erişimi ve insan kontrol noktalarıyla kurulmuş ajanlar.",
        },
        {
          title: "Tespit için makine öğrenmesi",
          text: "Kendi laboratuvarımın trafiğiyle eğitilen ve çoklu seed deneyleriyle doğrulanan derin öğrenme tabanlı saldırı tespiti.",
        },
        {
          title: "Yapay zekâyı güvenli kılmak",
          text: "Ajanları bir saldırı yüzeyi olarak ele almak: prompt injection, araç izinleri ve human-in-the-loop kontrol.",
        },
      ],
    },
    home: {
      projectsEyebrow: "Seçili projeler",
      viewAll: "Tüm projeler →",
      experienceEyebrow: "Deneyim",
      experienceLead:
        "LIMOS-CNRS, Université Clermont Auvergne'de araştırma stajyeri. Derin öğrenme tabanlı bir ağ saldırı tespit sistemini uçtan uca geliştirdim.",
      readMore: "Devamını oku →",
    },
    about: {
      eyebrow: "Hakkımda",
      body: "Yapay zekâ ile güvenliğin kesiştiği alanda çalışan bir bilgisayar mühendisliği öğrencisiyim. Güvenlik işleri için LLM tabanlı ajanlar geliştiriyorum: bir yapay zekâ SOC analisti ajanı, derin öğrenme tabanlı bir saldırı tespit sistemi ve çok ajanlı değerlendirme hatları. Bu ajanları da başlı başına bir saldırı yüzeyi olarak ele alıyorum; bu yüzden prompt injection, araçların kötüye kullanımı ve human-in-the-loop kontrol sonradan akla gelen şeyler değil, ilk günden tasarımın parçası. Gerçek sistemleri kendi donanımımda kurarak ve nasıl davrandıklarını dürüstçe ölçerek öğreniyorum.",
      experienceEyebrow: "Deneyim",
      role: "Araştırma Stajyeri",
      org: "LIMOS-CNRS, Université Clermont Auvergne",
      supervisor: "Danışman: Prof. Gérard Chalhoub",
      dateRange: "Haz 2026 – Tem 2026",
      items: [
        "3 makineli bir laboratuvardan (trafik üreteci, Zeek sensörü, saldırgan) doğrulanmış modellere kadar, derin öğrenme tabanlı bir ağ saldırı tespit sistemini uçtan uca geliştirdim.",
        "Dense ve Variational Autoencoder tabanlı anomali dedektörleri eğittim; VAE, 20 seed genelinde 0,92 ± 0,015 test AUC değerine ulaştı.",
        "HTTP flood recall değerini %2,6'dan %95'e çıkaran bir eşzamanlılık özniteliği tasarladım (ROC-AUC 0,67 → 0,98).",
        "Bootstrap güven aralıklarıyla 9 kirlenme seviyesi × 20 seed'lik bir sağlamlık çalışması yürüttüm ve kendi pipeline'ımı veri sızıntısı ve karıştırıcı etkenler açısından denetledim.",
      ],
      quote:
        "“Mustafa büyük bir teknik özerklik ve hata ayıklama becerisi gösterdi... Bu alanda başarılı olmak için gereken tüm niteliklere sahip olduğuna inanıyorum.”",
      quoteCite: "Prof. Gérard Chalhoub, LIMOS-CNRS",
      skillsEyebrow: "Yetenekler",
      skills: [
        { title: "Diller", items: "Python · JavaScript/TypeScript · Java" },
        { title: "Yapay Zekâ / LLM", items: "LLM agents · LangGraph · RAG · Ollama · LiteLLM" },
        {
          title: "Makine Öğrenmesi",
          items: "PyTorch · TensorFlow/Keras · scikit-learn · NumPy · Pandas · autoencoders/VAE",
        },
        { title: "Güvenlik", items: "NIDS · Zeek · Wireshark · tcpdump · DVWA · SIEM · NIST CSF" },
        {
          title: "Backend & DevOps",
          items: "FastAPI · Express · SQLite · Docker · Docker Compose · Linux",
        },
      ],
      certsEyebrow: "Sertifikalar",
      certs: [
        { name: "Google Cybersecurity Certificate", issuer: "Google" },
        { name: "Supervised Machine Learning", issuer: "IBM" },
        { name: "Unsupervised Machine Learning", issuer: "IBM" },
        { name: "Deep Learning & Neural Networks", issuer: "IBM" },
        { name: "DELF B2", issuer: "Diplôme d'Études en Langue Française" },
        { name: "AI Red Teamer path", issuer: "HTB Academy", status: "Devam ediyor" },
        { name: "Penetration Tester path", issuer: "HTB Academy", status: "Devam ediyor" },
      ],
      eduEyebrow: "Eğitim",
      degree: "Bilgisayar Mühendisliği Lisans",
      eduMeta: "Abdullah Gül Üniversitesi, Kayseri, Türkiye · Eki 2023 – Devam ediyor",
    },
    projects: {
      eyebrow: "Projeler",
      list: [
        {
          id: "argus",
          title: "Argus: Yapay Zekâ SOC Analisti Ajanı",
          tag: "Geliştirme aşamasında",
          description:
            "Bir SOC analistinin işindeki tekrarlayan ilk adımları üstlenen LLM tabanlı bir ajan. Güvenlik loglarını ve alarmlarını okur, gerçekten önemli olanı belirler, tehdit istihbaratıyla zenginleştirir, MITRE ATT&CK ile eşleştirir ve bir insanın üzerine aksiyon alabileceği net bir olay raporu yazar.",
          bullets: [
            "Ajan tabanlı iş akışı: LangGraph ile kurulmuş çok adımlı bir pipeline (önceliklendirme → zenginleştirme → karar → rapor).",
            "RAG'e dayanan kararlar: ajan, yalnızca modelin hatırladıklarına güvenmek yerine bir güvenlik bilgi tabanından (ATT&CK teknikleri, tespit kuralları, tehdit istihbaratı) bilgi çeker.",
            "Tasarımdan itibaren güvenli: ajan da bir saldırı yüzeyi olarak ele alınır. Log içeriği güvenilmeyen girdi olarak işlenir, araç erişimi sınırlıdır ve yüksek etkili kararlar insanda kalır.",
            "Gerçekçi laboratuvar: kendi izole laboratuvarımda (Raspberry Pi + yerel LLM çalıştıran MacBook) üretilen saldırı trafiğine karşı test edildi.",
          ],
          note: "Repo yakında",
        },
        {
          id: "dl-nids",
          title: "DL-Based-NIDS: Derin Öğrenme ile Saldırı Tespiti",
          tag: "Araştırma · LIMOS-CNRS",
          description:
            "CNRS'deki bir araştırma stajı sırasında, fiziksel bir laboratuvar ve ham trafik yakalamadan istatistiksel olarak doğrulanmış modellere kadar uçtan uca geliştirilen, anomali tabanlı bir ağ saldırı tespit sistemi.",
          bullets: [
            "Eskimiş bir benchmark değil, kendi veri setim: 3 makineli bir laboratuvar (trafik üreteci, Zeek sensörü, saldırgan), port taramaları, HTTP flood'lar ve Slowloris saldırılarıyla 8 yakalama penceresinde 36.705 etiketli akış üretti.",
            "Bir kör noktayı bulup giderdim: modeller HTTP flood'ları neredeyse tamamen kaçırıyordu (%2,6 recall). Tasarladığım yeni bir eşzamanlılık özniteliği, yanlış pozitiflerde yalnızca +0,5 puanlık bir maliyetle recall'u %95'e çıkardı (ROC-AUC 0,67 → 0,98).",
            "Sağlamlık çalışması: bootstrap güven aralıklarıyla 9 kirlenme seviyesi × 20 seed. Eğitim verisine sızan %1'lik saldırı trafiği bile tespiti ölçülebilir biçimde kötüleştiriyor.",
            "Titizlik: kendi test setimdeki veri sızıntısını yakalayıp düzelttim, değerlendirmedeki bir karıştırıcı etkeni kaldırdım ve VAE posterior collapse'ı ayarlarla etrafından dolaşmak yerine PCA ile açıkladım.",
          ],
        },
        {
          id: "agent-jury",
          title: "Agent_Jury: Çok Ajanlı Yapay Zekâ Değerlendirmesi",
          tag: "",
          description:
            "Üç uzman LLM ajanı (Fizibilite, İnovasyon, Risk ve Etik) bir girişim önerisini birbirinden bağımsız olarak değerlendirir. Ardından ağırlıklı bir puanlama ve uzlaşı adımı nihai kararı üretir.",
          bullets: [
            "Kendi girdilerine karşı sağlamlaştırılmış: prompt injection temizleme, sınır etiketli prompt'lar ve her LLM çıktısında şema doğrulaması.",
            "Yapay zekânın kendisi üzerinde güvenilirlik kontrolleri: çift geçişli tutarlılık testi, yanlılık ve belirsizlik işaretleri ve ajanlar arası uzlaşı analizi.",
            "Dayanıklı: üstel geri çekilmeli (exponential backoff) çoklu sağlayıcı LLM yedeklemesi.",
            "Üretim odaklı: ECDSA ile imzalanmış, üzerinde oynandığında fark edilebilen kararlar, kişisel veri (PII) maskeleme ve veri saklama politikası, denetim kaydı, istek sınırlama, Prometheus metrikleri, Docker ve CI/CD.",
          ],
        },
        {
          id: "arfio",
          title: "Arfio: Gizlilik Odaklı Bir Cüzdan için Güvenli Yapay Zekâ Ajanı",
          tag: "",
          description:
            "ArfDAO tarafından geliştirilen ve Chrome Web Store'da yayında olan gizlilik odaklı tarayıcı cüzdanı Arfhe Wallet'ın içindeki yapay zekâ ajanı. Ajanı ve backend'ini ben tasarlayıp geliştirdim.",
          bullets: [
            "Doğal dille cüzdan kontrolü: kullanıcılar cüzdanı menüler yerine 20 ajan aracı üzerinden kullandı.",
            "Tasarım gereği human-in-the-loop: ajan asla kendi başına hareket etmez. Her işlem bir öneri olarak gösterilir ve ancak kullanıcı açıkça onayladıktan sonra çalışır.",
            "Prompt injection'a karşı korumalı; araç bazında izin sınırları sayesinde ajan kendi kapsamının dışına çıkamaz. Riskli veya kapsam dışı istekler reddedilir.",
            "Kendi sunucumuzda barındırılan LLM: kullanıcı verileri üçüncü taraf yapay zekâ API'lerine gitmez; isteyen kullanıcılar kendi sunucularını da bağlayabilir.",
            "Backend: D1 ve KV ile Cloudflare Workers.",
          ],
        },
        {
          id: "aida",
          title: "AIDA: Yerel Olarak Barındırılan Yapay Zekâ Pentest Ajanı",
          tag: "Geliştirme aşamasında",
          description:
            "Açık kaynaklı, otonom bir pentest ajanı olan AIDA'yı bulut API'si yerine yerel bir LLM ile tamamen kendi donanımımda çalıştırdım. Hiçbir veri laboratuvardan çıkmıyor ve ajan yalnızca izin verdiğim hedeflere erişebiliyor.",
          bullets: [
            "İzole laboratuvar: ajan bir Raspberry Pi 5 üzerinde Docker'da, LLM çıkarımı ise bir MacBook'ta (Ollama) çalışıyor. İkisi yalnızca fiziksel bir switch üzerinden bağlı. Hedef olarak DVWA kullanılıyor.",
            "Sınırlama: iptables kuralları pentest konteynerini yalnızca hedefe kilitliyor, internet erişimi yok. Bir güvenlik duvarı LLM portunu yalnızca Pi'ye açıyor ve SSH yalnızca anahtarla çalışıyor.",
            "Yerel bir modelin Claude için tasarlanmış bir ajanı yönetmesini sağladım: AIDA'nın Claude Code sürücüsünü bir LiteLLM proxy'si üzerinden Ollama'ya bağladım. Bozuk araç çağrılarının kaynağını bir sağlayıcı öneki hatasına ve eksik thinking desteğine kadar izledim. Düzeltmeden sonra qwen3:14b, gerçek MCP araçlarını (ör. nmap taramaları) uydurma parametre olmadan çalıştırdı.",
          ],
        },
      ],
      otherWork: {
        eyebrow: "Diğer çalışmalar",
        note: "Serbest çalışma ve müşteri projeleri",
        items: [
          {
            name: "Flaneur Bakes",
            description:
              "Faal bir kafe için stok, tarif ve satış yönetim sistemi (Flask, SQLite, masaüstü uygulaması).",
            stack: "",
            links: [{ label: "GitHub", url: "https://github.com/mustafag63/Flaneur-Stok_Takibi" }],
          },
          {
            name: "Lazer POS",
            description:
              "Bir lazer tag ve PS5 salonu işletmesi için, tek bir dokunmatik ekranlı bilgisayarda çalışan, offline-first bir satış noktası (POS) sistemi. Satışları, bölünmüş ödemeleri, iadeleri, PS5 salonu seanslarını ve QR kodlu termal fişleri yönetiyor. Satış kayıtları silinemiyor, her kritik işlem bir denetim kaydına yazılıyor ve yönetici erişimi PIN ile yeniden kimlik doğrulama gerektiriyor.",
            stack: "FastAPI · SQLite · React · TypeScript",
            links: [],
          },
        ],
      },
    },
    contact: {
      eyebrow: "İletişim",
      lead: "Bana ulaşmanın en hızlı yolu e-posta. Aşağıdaki platformlarda da bulunuyorum.",
      emailLabel: "E-posta",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      cvLabel: "CV / Özgeçmiş",
      cvValue: "PDF İndir ↓",
    },
    footer: "© 2026 Mustafa Gocmen",
  },
};

// Merge the language-agnostic project metadata (id, wip, stack, links) with
// the localized fields from each locale's projects.list, matched by id.
// Until a locale has an entry for an id, the English entry is used.
export function getProjects(lang) {
  const byId = (list) => Object.fromEntries((list || []).map((p) => [p.id, p]));
  const localized = byId(content[lang].projects.list);
  const fallback = byId(content.en.projects.list);
  return projectsBase.map((base) => {
    const loc = localized[base.id] || fallback[base.id];
    return {
      ...base,
      title: loc.title,
      tag: loc.tag,
      description: loc.description,
      bullets: loc.bullets,
      note: loc.note || "",
    };
  });
}

export default content;
