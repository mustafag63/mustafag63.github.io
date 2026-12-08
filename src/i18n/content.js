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
        "Computer Engineering student at Abdullah Gül University. I build LLM-based security agents and treat them as an attack surface too.",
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
      body: "I'm a Computer Engineering student at Abdullah Gül University working where AI and security meet. I build LLM-based agents for security work: an AI SOC analyst agent, a deep-learning intrusion detection system, and multi-agent evaluation pipelines. I also treat those agents as an attack surface in their own right, so prompt injection, tool misuse and human-in-the-loop control are part of the design from day one, not an afterthought. I learn by building real systems on my own hardware and measuring honestly how they behave.",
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
    nav: { home: "~/accueil", projects: "~/projets", about: "~/apropos", contact: "~/contact" },
    hero: {
      kicker: "Génie Informatique",
      name: "Mustafa Gocmen",
      taglineAi: "IA",
      taglinePlus: "+",
      taglineSec: "Cybersécurité",
      positioning:
        "Étudiant en Génie Informatique, je conçois des systèmes LLM/agents appliqués à la cybersécurité, et j'étudie la sécurité des systèmes d'IA eux-mêmes.",
      ctaContact: "Me contacter",
      stats: [
        { value: "~0,92 AUC", label: "détection d'anomalies" },
        { value: "9×20", label: "matrice d'expériences" },
      ],
      bootLines: [
        "[OK] chargement du profil mustafa-gocmen",
        "[OK] domaine = ia ∩ cybersécurité",
        "[OK] model.vae.auc = 0.92",
        "[OK] expériences = 9 niveaux × 20 seeds",
        "[PRÊT]",
      ],
    },
    home: {
      experienceEyebrow: "Expérience récente",
      experienceLead:
        "Stagiaire de recherche au LIMOS-CNRS, Université Clermont Auvergne — développement d'un système de détection d'intrusion réseau basé sur le deep learning.",
      readMore: "Lire l'entrée complète →",
      projectsEyebrow: "Projets sélectionnés",
      viewAll: "Voir tous les projets →",
    },
    about: {
      eyebrow: "À propos",
      body: "Je suis étudiant en Génie Informatique à l'Université Abdullah Gül, spécialisé dans l'intersection de l'Intelligence Artificielle et de la Cybersécurité. D'une part, je conçois des systèmes RAG et des agents basés sur de grands modèles de langage, que j'applique à des problématiques de cybersécurité telles que le renseignement sur les menaces et l'analyse de logs ; d'autre part, je m'intéresse à la sécurité des systèmes d'IA eux-mêmes (attaques adversariales, robustesse des modèles). Je suis de près les avancées du domaine et je mets en pratique ce que j'apprends à travers des projets concrets plutôt que de le laisser à l'état théorique.",
      experienceEyebrow: "Expérience",
      role: "Stagiaire de recherche",
      org: "LIMOS-CNRS, Université Clermont Auvergne",
      supervisor: "Encadrant : Prof. Gérard Chalhoub",
      dateRange: "Juin 2026 – Juil. 2026",
      items: [
        "Développement d'un système de détection d'intrusion réseau (NIDS) basé sur le deep learning : mise en place d'un banc d'essai à trois machines (générateur de trafic, sonde Zeek, machine attaquante) et collecte de données de trafic réalistes.",
        "Entraînement de modèles de détection d'anomalies de type Autoencodeur Dense et Autoencodeur Variationnel (VAE) ; le modèle VAE a atteint ~0,92 AUC sur des tests multi-seed.",
        "Réalisation d'une série d'expériences approfondie sur 9 niveaux de contamination × 20 seeds afin de mesurer la robustesse du modèle.",
      ],
      quote:
        "« Mustafa a fait preuve d'une grande autonomie technique et de débogage... Je pense qu'il a toutes les qualités pour réussir dans ce domaine. »",
      quoteCite: "— Prof. Gérard Chalhoub, LIMOS-CNRS",
      skillsEyebrow: "Compétences",
      skills: [
        { title: "Langages", items: "Python · Java · Solidity · Dart" },
        { title: "Écosystème Python", items: "NumPy · Pandas · PyTorch · TensorFlow · FastAPI" },
        { title: "Cybersécurité", items: "NIDS · Zeek · Wireshark · tcpdump · SIEM · NIST CSF" },
        { title: "IA / LLM", items: "RAG · LangChain · intégration multi-fournisseurs de LLM" },
        { title: "DevOps & Outils", items: "Docker · Docker Compose · Git · GitHub · Linux CLI" },
        { title: "Blockchain", items: "OpenZeppelin (UUPS) · ECDSA · intégration de smart contracts" },
        { title: "Autre", items: "Conception d'API REST · JSON · Flutter (mobile)" },
      ],
      eduEyebrow: "Certifications & Formation",
      certs: [
        { name: "Google Cybersecurity Certificate", issuer: "Google" },
        { name: "Supervised Machine Learning", issuer: "IBM" },
        { name: "Unsupervised Machine Learning", issuer: "IBM" },
        { name: "Deep Learning & Neural Networks", issuer: "IBM" },
        { name: "DELF B2", issuer: "Diplôme d'Études en Langue Française" },
      ],
      degree: "Licence en Génie Informatique",
      eduMeta: "Université Abdullah Gül, Kayseri, Turquie — Oct. 2023 – Présent",
    },
    projects: {
      eyebrow: "Projets",
      tagLabels: { amber: "Développement actif", teal: "" },
      list: [
        {
          tag: "Développement actif",
          description:
            "Un agent de pentest propulsé par LLM, exécuté sur un laboratoire local isolé (Raspberry Pi + MacBook faisant tourner Ollama, reliés via un switch physique). L'agent dirige de façon autonome des étapes comme la découverte réseau et le scan de vulnérabilités. Actuellement en développement actif.",
          bullets: [],
        },
        {
          tag: "Hackathon — Monad Istanbul",
          description: "",
          bullets: [
            "Enchaîne trois agents LLM en séquence (Faisabilité, Innovation, Risque) pour évaluer et noter des propositions techniques de bout en bout.",
            "Bascule multi-fournisseur permettant au système de continuer à fonctionner si un fournisseur de LLM tombe en panne.",
            "Packagé avec Docker Compose.",
            "Résultats stockés on-chain via des contrats OpenZeppelin UUPS, avec vérification de signature ECDSA.",
            "Sécurité de base : détection d'injection de prompt, assainissement des entrées, journalisation structurée.",
          ],
        },
        {
          tag: "Recherche / Stage LIMOS-CNRS",
          description:
            "Un système de détection d'intrusion réseau basé sur le deep learning, développé de bout en bout lors d'un stage de recherche au CNRS, de la capture brute du trafic jusqu'à un modèle de détection d'anomalies validé.",
          bullets: [
            "Conception et déploiement d'un banc d'essai à trois machines (générateur de trafic, sonde Zeek, machine attaquante) pour capturer du trafic réseau réaliste et étiqueté, plutôt que de s'appuyer sur des jeux de données publics obsolètes.",
            "Transformation des logs de connexion Zeek bruts en vecteurs de caractéristiques structurés, adaptés à la détection d'anomalies non supervisée.",
            "Entraînement et comparaison de modèles Autoencodeur Dense et Autoencodeur Variationnel (VAE) sur du trafic exclusivement bénin, détectant les anomalies par l'erreur de reconstruction ; le VAE a systématiquement surpassé le modèle dense de base, atteignant ~0,92 AUC.",
            "Test de robustesse via une matrice d'expériences de 9×20 : 9 niveaux de contamination des étiquettes (trafic malveillant infiltré dans l'ensemble d'entraînement « bénin ») × 20 seeds aléatoires, pour mesurer la dégradation du modèle dans des conditions d'entraînement réalistes et imparfaites.",
          ],
        },
        {
          tag: "Blockchain / IA",
          description:
            "Le premier portefeuille crypto propulsé par le FHE (chiffrement entièrement homomorphe) — une extension Chrome développée par l'équipe principale d'ArfDAO, actuellement en préversion développeur sur les testnets Ethereum, Arbitrum et Base.",
          bullets: [
            "Intégration avec Arbitrum Sepolia et le service COFHE pour prendre en charge les transactions confidentielles Shield/Unshield sur WETH et WUSDC, gardant les soldes et transferts chiffrés on-chain, pas seulement au repos.",
            "Ensemble complet de fonctionnalités en auto-garde : envoi/réception, NFTs, navigateur DApp intégré, support WalletConnect et explorateur de transactions, sur Ethereum, Arbitrum et Base.",
            "Conçu pour la confidentialité dès le départ : le portefeuille ne collecte, ne stocke ni ne vend jamais les données des utilisateurs.",
            "Mon rôle : l'agent IA et les systèmes backend du portefeuille.",
          ],
        },
        {
          tag: "Projet client",
          description: "",
          bullets: [
            "Système de gestion des stocks, des recettes et des ventes de bout en bout pour un vrai café : gestion des ingrédients/produits/recettes, déduction automatique des stocks, suivi des fournisseurs.",
            "Tableau de bord des ventes/revenus avec filtrage par plage de dates (Chart.js).",
            "Packagé en application macOS autonome avec pywebview.",
          ],
        },
        {
          tag: "Projet client",
          description: "Un site web sur mesure conçu pour Mixapark.",
          bullets: [],
        },
        {
          tag: "Projet universitaire",
          description: "Un système de réservation pour des salles de laser game, réalisé dans le cadre d'un projet universitaire.",
          bullets: [],
        },
        {
          tag: "Projet client",
          description:
            "Un lanceur de jeux destiné aux clients d'une entreprise de réalité virtuelle, développé pour un client proposant des sessions VR à ses clients.",
          bullets: [],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      lead: "Le plus rapide pour me joindre est l'email. Je suis aussi joignable ci-dessous.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      cvLabel: "CV",
      cvValue: "Télécharger le PDF ↓",
    },
    footer: "© 2026 Mustafa Gocmen",
  },

  tr: {
    nav: { home: "~/anasayfa", projects: "~/projeler", about: "~/hakkimda", contact: "~/iletisim" },
    hero: {
      kicker: "Bilgisayar Mühendisliği",
      name: "Mustafa Gocmen",
      taglineAi: "AI",
      taglinePlus: "+",
      taglineSec: "Siber Güvenlik",
      positioning:
        "Siber güvenliğe uygulanan LLM/ajan sistemleri geliştiren ve yapay zeka sistemlerinin güvenliğini araştıran bir Bilgisayar Mühendisliği öğrencisiyim.",
      ctaContact: "Bana Ulaşın",
      stats: [
        { value: "~0.92 AUC", label: "anomali tespiti" },
        { value: "9×20", label: "deney matrisi" },
      ],
      bootLines: [
        "[OK] profil yükleniyor mustafa-gocmen",
        "[OK] alan = ai ∩ siber güvenlik",
        "[OK] model.vae.auc = 0.92",
        "[OK] deneyler = 9 seviye × 20 seed",
        "[HAZIR]",
      ],
    },
    home: {
      experienceEyebrow: "Son Deneyim",
      experienceLead:
        "LIMOS-CNRS, Université Clermont Auvergne'de Araştırma Stajyeri — derin öğrenme tabanlı bir ağ saldırı tespit sistemi geliştiriyor.",
      readMore: "Tam kaydı oku →",
      projectsEyebrow: "Seçili Projeler",
      viewAll: "Tüm projeleri gör →",
    },
    about: {
      eyebrow: "Hakkımda",
      body: "Abdullah Gül Üniversitesi'nde Bilgisayar Mühendisliği öğrencisiyim; Yapay Zeka ve Siber Güvenlik'in kesişim noktasına odaklanıyorum. Bir yandan büyük dil modelleri üzerine RAG ve ajan tabanlı sistemler geliştirip bunları tehdit istihbaratı ve log analizi gibi siber güvenlik problemlerine uyguluyorum; diğer yandan yapay zeka sistemlerinin kendi güvenliğiyle (adversarial saldırılar, model sağlamlığı) ilgileniyorum. Alandaki gelişmeleri yakından takip ediyor ve öğrendiklerimi teoride bırakmak yerine gerçek projelerle hayata geçiriyorum.",
      experienceEyebrow: "Deneyim",
      role: "Araştırma Stajyeri",
      org: "LIMOS-CNRS, Université Clermont Auvergne",
      supervisor: "Danışman: Prof. Gérard Chalhoub",
      dateRange: "Haz 2026 – Tem 2026",
      items: [
        "Derin öğrenme tabanlı bir Ağ Saldırı Tespit Sistemi (NIDS) geliştirdim: üç makineli bir test ortamı (trafik üreteci, Zeek sensörü, saldırgan makine) kurup gerçekçi trafik verisi topladım.",
        "Dense Autoencoder ve Variational Autoencoder (VAE) tabanlı anomali tespit modelleri eğittim; VAE modeli çoklu-seed testlerinde ~0.92 AUC değerine ulaştı.",
        "Model sağlamlığını ölçmek için 9 kirlenme seviyesi × 20 seed üzerinden kapsamlı bir deney serisi çalıştırdım.",
      ],
      quote:
        "“Mustafa büyük bir teknik özerklik ve hata ayıklama becerisi gösterdi... Bu alanda başarılı olmak için gereken tüm niteliklere sahip olduğuna inanıyorum.”",
      quoteCite: "— Prof. Gérard Chalhoub, LIMOS-CNRS",
      skillsEyebrow: "Yetenekler",
      skills: [
        { title: "Diller", items: "Python · Java · Solidity · Dart" },
        { title: "Python Ekosistemi", items: "NumPy · Pandas · PyTorch · TensorFlow · FastAPI" },
        { title: "Siber Güvenlik", items: "NIDS · Zeek · Wireshark · tcpdump · SIEM · NIST CSF" },
        { title: "AI / LLM", items: "RAG · LangChain · çoklu-sağlayıcı LLM entegrasyonu" },
        { title: "DevOps & Araçlar", items: "Docker · Docker Compose · Git · GitHub · Linux CLI" },
        { title: "Blockchain", items: "OpenZeppelin (UUPS) · ECDSA · akıllı kontrat entegrasyonu" },
        { title: "Diğer", items: "REST API tasarımı · JSON · Flutter (mobil)" },
      ],
      eduEyebrow: "Sertifikalar & Eğitim",
      certs: [
        { name: "Google Cybersecurity Certificate", issuer: "Google" },
        { name: "Supervised Machine Learning", issuer: "IBM" },
        { name: "Unsupervised Machine Learning", issuer: "IBM" },
        { name: "Deep Learning & Neural Networks", issuer: "IBM" },
        { name: "DELF B2", issuer: "Diplôme d'Études en Langue Française" },
      ],
      degree: "Bilgisayar Mühendisliği Lisans",
      eduMeta: "Abdullah Gül Üniversitesi, Kayseri, Türkiye — Eki 2023 – Devam ediyor",
    },
    projects: {
      eyebrow: "Projeler",
      tagLabels: { amber: "Aktif Geliştirme", teal: "" },
      list: [
        {
          tag: "Aktif Geliştirme",
          description:
            "İzole bir yerel laboratuvarda (fiziksel bir switch ile bağlı Raspberry Pi + Ollama çalıştıran MacBook) çalışan, LLM destekli bir pentest ajanı. Ajan, ağ keşfi ve zafiyet taraması gibi adımları otonom olarak yönetiyor. Şu anda aktif geliştirme aşamasında.",
          bullets: [],
        },
        {
          tag: "Hackathon — Monad Istanbul",
          description: "",
          bullets: [
            "Teknik önerileri uçtan uca değerlendirip puanlamak için üç LLM ajanını (Fizibilite, İnovasyon, Risk) sırayla zincirler.",
            "Bir LLM sağlayıcısı çevrimdışı kaldığında sistemin çalışmaya devam etmesini sağlayan çoklu-sağlayıcı yedekleme.",
            "Docker Compose ile paketlendi.",
            "Sonuçlar, ECDSA imza doğrulamasıyla birlikte OpenZeppelin UUPS kontratları üzerinden zincir üstünde saklanır.",
            "Temel güvenlik: prompt injection tespiti, girdi temizleme, yapılandırılmış loglama.",
          ],
        },
        {
          tag: "Araştırma / LIMOS-CNRS Stajı",
          description:
            "CNRS'de bir araştırma stajı sırasında uçtan uca geliştirilen, ham trafik yakalamadan doğrulanmış bir anomali tespit modeline uzanan derin öğrenme tabanlı bir Ağ Saldırı Tespit Sistemi.",
          bullets: [
            "Güncelliğini yitirmiş genel veri setlerine güvenmek yerine gerçekçi ve etiketlenmiş ağ trafiği toplamak için üç makineli bir test ortamı (trafik üreteci, Zeek sensörü, saldırgan makine) tasarladım ve devreye aldım.",
            "Ham Zeek bağlantı loglarını, gözetimsiz anomali tespitine uygun, yapılandırılmış öznitelik vektörlerine dönüştürdüm.",
            "Yalnızca zararsız trafik üzerinde Dense Autoencoder ve Variational Autoencoder (VAE) modelleri eğitip yeniden yapılandırma hatasına göre anomalileri işaretledim; VAE modeli dense temel modeli sürekli geride bırakarak ~0.92 AUC değerine ulaştı.",
            "Modelin gerçekçi ve kusurlu eğitim koşullarında nasıl bozulduğunu ölçmek için 9×20 deney matrisiyle (eğitim setine sızan saldırı trafiğinin 9 farklı kirlenme seviyesi × 20 rastgele seed) sağlamlık testleri yaptım.",
          ],
        },
        {
          tag: "Blockchain / AI",
          description:
            "FHE (Tam Homomorfik Şifreleme) ile çalışan ilk kripto cüzdanı — ArfDAO'nun çekirdek ekibi tarafından geliştirilen bir Chrome uzantısı; şu anda Ethereum, Arbitrum ve Base testnet'lerinde geliştirici önizlemesi aşamasında.",
          bullets: [
            "WETH ve WUSDC için Shield/Unshield gizli işlemlerini desteklemek üzere Arbitrum Sepolia ve COFHE servisiyle entegre edildi; bakiyeler ve transferler sadece beklemede değil, zincir üzerinde de şifreli tutuluyor.",
            "Ethereum, Arbitrum ve Base üzerinde tam self-custody özellik seti: gönder/al, NFT'ler, entegre DApp tarayıcısı, WalletConnect desteği ve işlem gezgini.",
            "Baştan gizlilik odaklı tasarım: cüzdan kullanıcı verisini asla toplamıyor, saklamıyor veya satmıyor.",
            "Rolüm: cüzdanın yapay zeka ajanı ve backend sistemleri.",
          ],
        },
        {
          tag: "Müşteri Projesi",
          description: "",
          bullets: [
            "Gerçek bir kafe için uçtan uca envanter, tarif ve satış takip sistemi: malzeme/ürün/tarif yönetimi, otomatik stok düşümü, tedarikçi takibi.",
            "Tarih aralığı filtrelemeli satış/gelir paneli (Chart.js).",
            "pywebview kullanılarak bağımsız bir macOS uygulaması olarak paketlendi.",
          ],
        },
        {
          tag: "Müşteri Projesi",
          description: "Mixapark için özel olarak geliştirilmiş bir web sitesi.",
          bullets: [],
        },
        {
          tag: "Üniversite Projesi",
          description: "Okul projesi olarak geliştirilmiş, lazer tag mekanları için bir rezervasyon sistemi.",
          bullets: [],
        },
        {
          tag: "Müşteri Projesi",
          description:
            "Bir VR salonu işletmesi için, müşterilere VR seansları sunan bir müşteriye yönelik oyun başlatıcısı.",
          bullets: [],
        },
      ],
    },
    contact: {
      eyebrow: "İletişim",
      lead: "Bana ulaşmanın en hızlı yolu e-posta. Aşağıdan da ulaşılabilirim.",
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
