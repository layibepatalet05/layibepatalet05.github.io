import { BrainCircuit, KeyRound, Layers, Lock, ScanSearch, type LucideIcon } from 'lucide-react';
import type { Localized, LocalizedList } from '../lib/types';

export type ProjectCategory = 'research' | 'pam' | 'infrastructure' | 'audit';

export type Screenshot = {
  /** Path in /public, e.g. 'projects/wallix/architecture.webp' */
  src: string;
  alt: Localized;
  caption?: Localized;
};

export type Project = {
  slug: string;
  icon: LucideIcon;
  category: ProjectCategory;
  /** Short label displayed on the card (e.g. Research, Lab). */
  kind: Localized;
  title: Localized;
  summary: Localized;
  overview: Localized;
  context: Localized;
  objectives: LocalizedList;
  technologies: string[];
  methodology: LocalizedList;
  implementation: LocalizedList;
  /** Leave null until results are available and validated — never invent results. */
  results: LocalizedList | null;
  lessons: LocalizedList;
  screenshots: Screenshot[];
  github?: string;
  /** PDF or document in /public (e.g. 'research/thesis.pdf'). */
  document?: string;
};

export const projectCategories: { id: ProjectCategory; label: Localized }[] = [
  { id: 'research', label: { en: 'AI & Research', fr: 'IA & recherche' } },
  { id: 'audit', label: { en: 'Security assessment', fr: 'Évaluation de sécurité' } },
  { id: 'pam', label: { en: 'Access management', fr: 'Gestion des accès' } },
  { id: 'infrastructure', label: { en: 'Infrastructure', fr: 'Infrastructure' } },
];

/**
 * ➜ To add a project: copy one object below, change the slug and content,
 *   and drop its images in /public/projects/<slug>/.
 */
export const projects: Project[] = [
  {
    slug: 'ai-intrusion-detection',
    icon: BrainCircuit,
    category: 'research',
    kind: { en: 'Master’s research', fr: 'Recherche de Master' },
    title: {
      en: 'AI-Based Intrusion Detection',
      fr: 'Détection d’intrusions par IA',
    },
    summary: {
      en: 'Machine-learning models to detect and classify network attacks on the CICDDoS2019 dataset.',
      fr: 'Modèles de machine learning pour détecter et classifier les attaques réseau sur le jeu de données CICDDoS2019.',
    },
    overview: {
      en: 'Research work on the use of AI for threat detection and network security: “Usage de l’IA dans la détection des menaces et la sécurisation des réseaux informatiques”. The study compares several supervised learning models to detect and classify network attacks.',
      fr: 'Travaux de recherche sur l’usage de l’IA dans la détection des menaces et la sécurisation des réseaux informatiques. L’étude compare plusieurs modèles d’apprentissage supervisé pour détecter et classifier les attaques réseau.',
    },
    context: {
      en: 'Master 2 thesis in Systems and Network Security at the Université de Ngaoundéré (2024–2025). Signature-based detection struggles with the volume and variety of modern attacks such as distributed denial of service; machine learning offers a complementary, data-driven approach.',
      fr: 'Mémoire de Master 2 en Sécurité des Systèmes et Réseaux à l’Université de Ngaoundéré (2024–2025). La détection par signatures peine face au volume et à la diversité des attaques modernes comme les dénis de service distribués ; le machine learning apporte une approche complémentaire fondée sur les données.',
    },
    objectives: {
      en: [
        'Detect malicious network traffic and distinguish it from benign traffic.',
        'Classify attacks among several DDoS categories (LDAP, MSSQL, UDP, UDPLag, Syn).',
        'Compare the performance of several machine-learning models.',
        'Assess false-positive and false-negative rates, which are critical in an operational context.',
      ],
      fr: [
        'Détecter le trafic réseau malveillant et le distinguer du trafic légitime.',
        'Classifier les attaques parmi plusieurs catégories de DDoS (LDAP, MSSQL, UDP, UDPLag, Syn).',
        'Comparer les performances de plusieurs modèles de machine learning.',
        'Évaluer les taux de faux positifs et de faux négatifs, déterminants en contexte opérationnel.',
      ],
    },
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'Random Forest', 'CICDDoS2019', 'Machine Learning'],
    methodology: {
      en: [
        'Data preprocessing.',
        'Removal of single-value columns.',
        'Correlation analysis.',
        'Encoding of categorical variables.',
        'Normalisation with MinMaxScaler.',
        'Rebalancing of some classes with SMOTE, applied to training data only.',
        'Hyper-parameter optimisation with GridSearchCV.',
        'Cross-validation.',
        'Performance evaluation: F1-score, AUC, ROC, false-positive and false-negative rates.',
      ],
      fr: [
        'Prétraitement des données.',
        'Suppression des colonnes à valeur unique.',
        'Analyse de corrélation.',
        'Encodage des variables.',
        'Normalisation avec MinMaxScaler.',
        'Rééquilibrage de certaines classes avec SMOTE, uniquement sur les données d’entraînement.',
        'Optimisation des hyperparamètres avec GridSearchCV.',
        'Validation croisée.',
        'Évaluation des performances : F1-score, AUC, ROC, taux de faux positifs et de faux négatifs.',
      ],
    },
    implementation: {
      en: [
        'Classes studied: Benign, LDAP, MSSQL, UDP, UDPLag, Syn.',
        'Models compared: Random Forest, Extra Trees, XGBoost, Decision Tree, MLP and KNN.',
        'Pipeline built in Python with Scikit-learn and XGBoost.',
      ],
      fr: [
        'Classes étudiées : Benign, LDAP, MSSQL, UDP, UDPLag, Syn.',
        'Modèles comparés : Random Forest, Extra Trees, XGBoost, Decision Tree, MLP et KNN.',
        'Pipeline développé en Python avec Scikit-learn et XGBoost.',
      ],
    },
    results: null,
    lessons: {
      en: [
        'Resampling (SMOTE) must be applied to training data only to avoid optimistic, biased evaluations.',
        'Accuracy alone is misleading on imbalanced traffic: F1-score, AUC and error rates give a truer picture.',
        'In security, the false-negative rate (missed attacks) deserves as much attention as overall performance.',
      ],
      fr: [
        'Le rééchantillonnage (SMOTE) doit être appliqué uniquement aux données d’entraînement pour éviter une évaluation biaisée.',
        'L’exactitude seule est trompeuse sur un trafic déséquilibré : F1-score, AUC et taux d’erreur donnent une vision plus juste.',
        'En sécurité, le taux de faux négatifs (attaques manquées) mérite autant d’attention que la performance globale.',
      ],
    },
    screenshots: [],
    github: '',
    document: '',
  },
  {
    slug: 'wallix-bastion-lab',
    icon: KeyRound,
    category: 'pam',
    kind: { en: 'Lab', fr: 'Laboratoire' },
    title: { en: 'WALLIX Bastion Laboratory', fr: 'Laboratoire WALLIX Bastion' },
    summary: {
      en: 'Setting up and experimenting with a Privileged Access Management environment.',
      fr: 'Mise en place et expérimentation d’un environnement de gestion des accès privilégiés.',
    },
    overview: {
      en: 'Deployment and hands-on exploration of WALLIX Bastion in a virtual lab to understand how privileged access is granted, controlled and traced.',
      fr: 'Déploiement et prise en main de WALLIX Bastion dans un laboratoire virtuel pour comprendre comment les accès privilégiés sont accordés, contrôlés et tracés.',
    },
    context: {
      en: 'Privileged accounts and third-party access are among the most targeted entry points in an information system. This lab supports my PAM activities and the preparation of technical presentations.',
      fr: 'Les comptes à privilèges et les accès prestataires figurent parmi les points d’entrée les plus ciblés d’un système d’information. Ce laboratoire accompagne mes activités PAM et la préparation de présentations techniques.',
    },
    objectives: {
      en: [
        'Administer the bastion.',
        'Manage privileged accounts.',
        'Manage access rights.',
        'Configure authentication.',
        'Manage third-party (vendor) accounts.',
        'Secure remote access.',
      ],
      fr: [
        'Administrer le bastion.',
        'Gérer les comptes à privilèges.',
        'Gérer les accès.',
        'Configurer l’authentification.',
        'Gérer les comptes prestataires.',
        'Sécuriser les accès distants.',
      ],
    },
    technologies: ['WALLIX Bastion', 'Linux', 'VirtualBox'],
    methodology: {
      en: [
        'Build an isolated virtual lab on VirtualBox.',
        'Model users, target systems and access policies.',
        'Test access scenarios for internal administrators and external vendors.',
        'Document configurations and observations.',
      ],
      fr: [
        'Construire un laboratoire virtuel isolé sous VirtualBox.',
        'Modéliser les utilisateurs, les systèmes cibles et les politiques d’accès.',
        'Tester des scénarios d’accès pour les administrateurs internes et les prestataires externes.',
        'Documenter les configurations et les observations.',
      ],
    },
    implementation: {
      en: [
        'Deployment of the bastion and target Linux machines in VirtualBox.',
        'Creation of user groups, target accounts and authorisations.',
        'Configuration of authentication and of access to remote sessions through the bastion.',
      ],
      fr: [
        'Déploiement du bastion et de machines Linux cibles sous VirtualBox.',
        'Création de groupes d’utilisateurs, de comptes cibles et d’autorisations.',
        'Configuration de l’authentification et de l’accès aux sessions distantes via le bastion.',
      ],
    },
    results: null,
    lessons: {
      en: [
        'Centralising privileged access makes it possible to apply least privilege and keep full traceability.',
        'Vendor access deserves dedicated, time-limited policies.',
      ],
      fr: [
        'Centraliser les accès privilégiés permet d’appliquer le moindre privilège et de garder une traçabilité complète.',
        'Les accès prestataires méritent des politiques dédiées et limitées dans le temps.',
      ],
    },
    screenshots: [],
    github: '',
  },
  {
    slug: 'proxmox-virtualization-lab',
    icon: Layers,
    category: 'infrastructure',
    kind: { en: 'Lab', fr: 'Laboratoire' },
    title: { en: 'Proxmox Virtualisation Laboratory', fr: 'Laboratoire de virtualisation Proxmox' },
    summary: {
      en: 'Installing and configuring Proxmox VE inside a VirtualBox environment.',
      fr: 'Installation et configuration de Proxmox VE dans un environnement VirtualBox.',
    },
    overview: {
      en: 'Nested virtualisation lab: Proxmox VE installed as a guest of VirtualBox to learn hypervisor administration and network configuration.',
      fr: 'Laboratoire de virtualisation imbriquée : Proxmox VE installé comme invité de VirtualBox pour apprendre l’administration d’un hyperviseur et la configuration réseau.',
    },
    context: {
      en: 'Virtualisation underpins most modern infrastructures and security labs. Mastering an open-source hypervisor makes it possible to build realistic test environments at low cost.',
      fr: 'La virtualisation est au cœur de la plupart des infrastructures modernes et des laboratoires de sécurité. Maîtriser un hyperviseur open source permet de construire des environnements de test réalistes à faible coût.',
    },
    objectives: {
      en: [
        'Install the hypervisor.',
        'Configure networking.',
        'Manage network interfaces.',
        'Administer the environment.',
        'Manage package repositories.',
      ],
      fr: [
        'Installer l’hyperviseur.',
        'Configurer le réseau.',
        'Gérer les interfaces.',
        'Administrer l’environnement.',
        'Gérer les dépôts.',
      ],
    },
    technologies: ['Proxmox VE', 'VirtualBox', 'Linux', 'Networking'],
    methodology: {
      en: [
        'Prepare a VirtualBox VM with sufficient resources for nested virtualisation.',
        'Install Proxmox VE and access its web administration interface.',
        'Configure bridges and network interfaces.',
        'Configure package repositories and update the system.',
      ],
      fr: [
        'Préparer une VM VirtualBox dotée de ressources suffisantes pour la virtualisation imbriquée.',
        'Installer Proxmox VE et accéder à son interface d’administration web.',
        'Configurer les ponts (bridges) et les interfaces réseau.',
        'Configurer les dépôts de paquets et mettre à jour le système.',
      ],
    },
    implementation: {
      en: [
        'Proxmox VE installed in a VirtualBox virtual machine.',
        'Network interfaces configured to reach the administration interface from the host.',
        'Repositories adjusted to keep the system up to date.',
      ],
      fr: [
        'Proxmox VE installé dans une machine virtuelle VirtualBox.',
        'Interfaces réseau configurées pour accéder à l’interface d’administration depuis l’hôte.',
        'Dépôts ajustés pour maintenir le système à jour.',
      ],
    },
    results: null,
    lessons: {
      en: [
        'Network configuration is the key step of a nested virtualisation lab.',
        'A reproducible lab is a solid base for later security experiments.',
      ],
      fr: [
        'La configuration réseau est l’étape clé d’un laboratoire de virtualisation imbriquée.',
        'Un laboratoire reproductible constitue une base solide pour de futures expérimentations de sécurité.',
      ],
    },
    screenshots: [],
    github: '',
  },
  {
    slug: 'tls-security-assessment',
    icon: Lock,
    category: 'audit',
    kind: { en: 'Lab', fr: 'Laboratoire' },
    title: { en: 'TLS Security Assessment Laboratory', fr: 'Laboratoire d’évaluation TLS' },
    summary: {
      en: 'Studying and verifying a server’s TLS configuration in a lab environment.',
      fr: 'Étude et vérification de la configuration TLS d’un serveur en environnement de laboratoire.',
    },
    overview: {
      en: 'Assessment of a lab server’s TLS configuration with testssl, from a Kali Linux machine, to identify the protocols and security parameters in use.',
      fr: 'Évaluation de la configuration TLS d’un serveur de laboratoire avec testssl, depuis une machine Kali Linux, afin d’identifier les protocoles et paramètres de sécurité en place.',
    },
    context: {
      en: 'Weak TLS configurations (obsolete protocols, weak cipher suites) expose data in transit. Checking them is a routine step of any infrastructure audit.',
      fr: 'Une configuration TLS faible (protocoles obsolètes, suites cryptographiques faibles) expose les données en transit. Sa vérification est une étape courante de tout audit d’infrastructure.',
    },
    objectives: {
      en: [
        'Analyse the TLS protocols offered.',
        'Verify the server configuration.',
        'Identify security parameters.',
        'Document observations.',
      ],
      fr: [
        'Analyser les protocoles TLS proposés.',
        'Vérifier la configuration.',
        'Identifier les paramètres de sécurité.',
        'Documenter les observations.',
      ],
    },
    technologies: ['Ubuntu', 'Kali Linux', 'testssl', 'TLS 1.2', 'TLS 1.3'],
    methodology: {
      en: [
        'Set up an Ubuntu server and a Kali Linux assessment machine.',
        'Run testssl against the lab server.',
        'Review supported protocols (TLS 1.2 / TLS 1.3), cipher suites and certificate.',
        'Write up observations and possible hardening measures.',
      ],
      fr: [
        'Mettre en place un serveur Ubuntu et une machine d’évaluation Kali Linux.',
        'Exécuter testssl contre le serveur de laboratoire.',
        'Examiner les protocoles supportés (TLS 1.2 / TLS 1.3), les suites cryptographiques et le certificat.',
        'Rédiger les observations et les mesures de durcissement possibles.',
      ],
    },
    implementation: {
      en: [
        'Ubuntu server configured with TLS in an isolated lab network.',
        'Assessment performed with testssl from Kali Linux.',
      ],
      fr: [
        'Serveur Ubuntu configuré avec TLS dans un réseau de laboratoire isolé.',
        'Évaluation réalisée avec testssl depuis Kali Linux.',
      ],
    },
    results: null,
    lessons: {
      en: [
        'Disabling obsolete protocols and weak ciphers is a quick, high-impact hardening measure.',
        'Automated tools must be complemented by an analyst’s interpretation of the context.',
      ],
      fr: [
        'Désactiver les protocoles obsolètes et les suites faibles est une mesure de durcissement rapide et efficace.',
        'Les outils automatisés doivent être complétés par l’interprétation de l’analyste selon le contexte.',
      ],
    },
    screenshots: [],
    github: '',
  },
  {
    slug: 'vulnerability-assessment',
    icon: ScanSearch,
    category: 'audit',
    kind: { en: 'Lab', fr: 'Laboratoire' },
    title: { en: 'Vulnerability Assessment', fr: 'Analyse de vulnérabilités' },
    summary: {
      en: 'Hands-on vulnerability analysis in authorised environments.',
      fr: 'Travaux pratiques d’analyse de vulnérabilités dans des environnements autorisés.',
    },
    overview: {
      en: 'Practical vulnerability assessment work with OpenVAS and OWASP ZAP from Kali Linux, from discovery to recommendations — exclusively on authorised targets.',
      fr: 'Travaux pratiques d’analyse de vulnérabilités avec OpenVAS et OWASP ZAP depuis Kali Linux, de la découverte aux recommandations — exclusivement sur des cibles autorisées.',
    },
    context: {
      en: 'Regular vulnerability assessment is a cornerstone of security management. This project consolidates the methodology I apply in professional audits, using lab targets only.',
      fr: 'L’analyse régulière des vulnérabilités est un pilier de la gestion de la sécurité. Ce projet consolide la méthodologie que j’applique en audit, en utilisant uniquement des cibles de laboratoire.',
    },
    objectives: {
      en: [
        'Identify vulnerabilities.',
        'Analyse risks.',
        'Assess the security level.',
        'Document results.',
        'Formulate security recommendations.',
      ],
      fr: [
        'Identifier les vulnérabilités.',
        'Analyser les risques.',
        'Évaluer la sécurité.',
        'Documenter les résultats.',
        'Formuler des recommandations de sécurité.',
      ],
    },
    technologies: ['OpenVAS', 'OWASP ZAP', 'Kali Linux'],
    methodology: {
      en: [
        'Define the authorised scope.',
        'Scan infrastructure with OpenVAS and web applications with OWASP ZAP.',
        'Qualify findings and remove false positives.',
        'Prioritise according to risk and write recommendations.',
      ],
      fr: [
        'Définir le périmètre autorisé.',
        'Scanner l’infrastructure avec OpenVAS et les applications web avec OWASP ZAP.',
        'Qualifier les constats et écarter les faux positifs.',
        'Prioriser selon le risque et rédiger les recommandations.',
      ],
    },
    implementation: {
      en: [
        'Assessment machine based on Kali Linux.',
        'Infrastructure scans with OpenVAS; web application scans with OWASP ZAP.',
        'Structured write-up of findings and recommendations.',
      ],
      fr: [
        'Poste d’évaluation sous Kali Linux.',
        'Scans d’infrastructure avec OpenVAS ; scans d’applications web avec OWASP ZAP.',
        'Rédaction structurée des constats et recommandations.',
      ],
    },
    results: null,
    lessons: {
      en: [
        'A scan is only a starting point: qualification and prioritisation give it value.',
        'Clear, actionable recommendations matter as much as detection.',
      ],
      fr: [
        'Un scan n’est qu’un point de départ : la qualification et la priorisation lui donnent sa valeur.',
        'Des recommandations claires et actionnables comptent autant que la détection.',
      ],
    },
    screenshots: [],
    github: '',
  },
];
