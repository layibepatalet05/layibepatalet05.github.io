import {
  Briefcase,
  BrainCircuit,
  Clapperboard,
  KeyRound,
  Megaphone,
  Network,
  Server,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import type { Localized, Text } from '../lib/types';

export type SkillCategory = {
  id: string;
  icon: LucideIcon;
  title: Localized;
  description: Localized;
  items: Text[];
  /** Highlight the core cybersecurity domains. */
  core?: boolean;
  /** Optional list of tools shown under the items. */
  tools?: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'audit',
    icon: ShieldCheck,
    core: true,
    title: { en: 'Cybersecurity & Security Auditing', fr: 'Cybersécurité & audit de sécurité' },
    description: {
      en: 'Assessing the security posture of systems and applications and turning findings into actionable recommendations.',
      fr: 'Évaluer le niveau de sécurité des systèmes et applications et transformer les constats en recommandations concrètes.',
    },
    items: [
      { en: 'Security auditing', fr: 'Audit de sécurité' },
      { en: 'Vulnerability assessment', fr: 'Analyse de vulnérabilités' },
      { en: 'Penetration testing', fr: 'Tests d’intrusion' },
      { en: 'Security assessment', fr: 'Évaluation de la sécurité' },
      { en: 'Risk analysis', fr: 'Analyse des risques' },
      { en: 'Web application security', fr: 'Sécurité des applications web' },
      { en: 'Security recommendations', fr: 'Recommandations de sécurité' },
      { en: 'Security reporting', fr: 'Rapports de sécurité' },
    ],
  },
  {
    id: 'network',
    icon: Network,
    core: true,
    title: { en: 'Network & Infrastructure Security', fr: 'Sécurité réseau & infrastructures' },
    description: {
      en: 'Securing and troubleshooting network infrastructures, from firewall rules to encrypted transport.',
      fr: 'Sécuriser et dépanner les infrastructures réseau, des règles de pare-feu au chiffrement des échanges.',
    },
    items: [
      { en: 'Network security', fr: 'Sécurité réseau' },
      { en: 'Firewall administration', fr: 'Administration de pare-feu' },
      { en: 'Infrastructure security', fr: 'Sécurité des infrastructures' },
      { en: 'TLS/SSL analysis', fr: 'Analyse TLS/SSL' },
      { en: 'Network troubleshooting', fr: 'Dépannage réseau' },
      { en: 'Network administration', fr: 'Administration réseau' },
    ],
  },
  {
    id: 'pam',
    icon: KeyRound,
    core: true,
    title: { en: 'Privileged Access Management', fr: 'Gestion des accès privilégiés' },
    description: {
      en: 'Controlling, tracing and securing privileged and third-party access to critical systems.',
      fr: 'Contrôler, tracer et sécuriser les accès privilégiés et prestataires aux systèmes critiques.',
    },
    items: [
      'WALLIX Bastion',
      { en: 'Privileged Access Management', fr: 'Gestion des accès privilégiés' },
      { en: 'Privileged account management', fr: 'Gestion des comptes à privilèges' },
      { en: 'Access control', fr: 'Contrôle d’accès' },
      { en: 'Authentication management', fr: 'Gestion de l’authentification' },
      { en: 'Privileged access security', fr: 'Sécurisation des accès privilégiés' },
    ],
  },
  {
    id: 'systems',
    icon: Server,
    title: { en: 'Systems & Virtualisation', fr: 'Systèmes & virtualisation' },
    description: {
      en: 'Administering Linux and Windows systems and building virtualised lab environments.',
      fr: 'Administrer des systèmes Linux et Windows et construire des environnements de laboratoire virtualisés.',
    },
    items: [
      'Linux',
      'Ubuntu',
      'Windows',
      'VirtualBox',
      'Proxmox VE',
      { en: 'System administration', fr: 'Administration système' },
      { en: 'Virtualisation', fr: 'Virtualisation' },
    ],
  },
  {
    id: 'cloud-ai',
    icon: BrainCircuit,
    title: { en: 'Cloud & Artificial Intelligence', fr: 'Cloud & intelligence artificielle' },
    description: {
      en: 'Cloud foundations and architecture on OCI, and machine learning applied to intrusion detection.',
      fr: 'Fondamentaux et architecture cloud sur OCI, et machine learning appliqué à la détection d’intrusions.',
    },
    items: [
      'Oracle Cloud Infrastructure',
      { en: 'Cloud architecture', fr: 'Architecture cloud' },
      'Machine Learning',
      { en: 'AI for cybersecurity', fr: 'IA pour la cybersécurité' },
      'XGBoost',
      'Random Forest',
      'Scikit-learn',
    ],
  },
  {
    id: 'communication',
    icon: Megaphone,
    title: { en: 'Digital Communication & Community Management', fr: 'Communication digitale & Community Management' },
    description: {
      en: 'Managing a company’s professional pages and showcasing its activities with consistent, credible content.',
      fr: 'Gérer les pages professionnelles d’une entreprise et valoriser ses activités avec des contenus cohérents et crédibles.',
    },
    items: [
      'Community Management',
      { en: 'Professional page management', fr: 'Gestion de pages professionnelles' },
      { en: 'Digital communication', fr: 'Communication digitale' },
      { en: 'Online community engagement', fr: 'Animation de communautés numériques' },
      { en: 'Professional content publishing', fr: 'Publication de contenus professionnels' },
      { en: 'Showcasing company activities', fr: 'Valorisation des activités d’une entreprise' },
      { en: 'Event communication', fr: 'Communication événementielle' },
      { en: 'Brand image', fr: 'Image de marque' },
      { en: 'Institutional content creation', fr: 'Création de contenus institutionnels' },
    ],
  },
  {
    id: 'video',
    icon: Clapperboard,
    title: { en: 'Video Production & Technical Content', fr: 'Production vidéo & contenus techniques' },
    description: {
      en: 'Turning technical topics into clear, well-produced educational videos.',
      fr: 'Transformer des sujets techniques en vidéos pédagogiques claires et soignées.',
    },
    items: [
      { en: 'Technology content creation', fr: 'Création de contenus technologiques' },
      { en: 'Video tutorial design', fr: 'Conception de tutoriels vidéo' },
      { en: 'Making IT accessible', fr: 'Vulgarisation informatique' },
      { en: 'Technical topic preparation', fr: 'Préparation de sujets techniques' },
      { en: 'Educational scriptwriting', fr: 'Élaboration de scripts pédagogiques' },
      { en: 'Audiovisual production', fr: 'Production audiovisuelle' },
      { en: 'Video editing', fr: 'Montage vidéo' },
      { en: 'Thumbnail design', fr: 'Création de miniatures' },
      { en: 'Knowledge sharing', fr: 'Transmission de connaissances' },
    ],
    tools: ['Filmora', 'CapCut'],
  },
  {
    id: 'professional',
    icon: Briefcase,
    title: { en: 'Professional Skills', fr: 'Compétences professionnelles' },
    description: {
      en: 'The skills that make technical work useful to decision-makers and teams.',
      fr: 'Les compétences qui rendent le travail technique utile aux décideurs et aux équipes.',
    },
    items: [
      { en: 'Technical documentation', fr: 'Documentation technique' },
      { en: 'Technical reporting', fr: 'Rédaction de rapports techniques' },
      { en: 'IT consulting', fr: 'Conseil informatique' },
      { en: 'Technical presentations', fr: 'Présentations techniques' },
      { en: 'IT training', fr: 'Formation informatique' },
      { en: 'Technical proposal preparation', fr: 'Préparation d’offres techniques' },
      { en: 'Communication', fr: 'Communication' },
      { en: 'Knowledge sharing', fr: 'Partage de connaissances' },
      { en: 'Team collaboration', fr: 'Travail en équipe' },
    ],
  },
];

/**
 * Security tools, tagged by context of use — keep this honest:
 *  - professional: used during professional engagements
 *  - lab:          practised in lab / training environments
 *  - studied:      studied, explored or currently being developed
 */
export type ToolLevel = 'professional' | 'lab' | 'studied';

export const securityTools: { name: string; level: ToolLevel; note: Localized }[] = [
  { name: 'OpenVAS', level: 'professional', note: { en: 'Vulnerability scanning', fr: 'Scan de vulnérabilités' } },
  { name: 'OWASP ZAP', level: 'professional', note: { en: 'Web application testing', fr: 'Tests d’applications web' } },
  { name: 'Nmap', level: 'professional', note: { en: 'Port & service discovery', fr: 'Découverte de ports et services' } },
  { name: 'testssl', level: 'lab', note: { en: 'TLS configuration analysis', fr: 'Analyse de configuration TLS' } },
  { name: 'Kali Linux', level: 'lab', note: { en: 'Security testing distribution', fr: 'Distribution de tests de sécurité' } },
  { name: 'Burp Suite', level: 'studied', note: { en: 'Web proxy & testing', fr: 'Proxy et tests web' } },
  { name: 'SQLMap', level: 'studied', note: { en: 'SQL injection testing', fr: 'Tests d’injection SQL' } },
  { name: 'Snort', level: 'studied', note: { en: 'Network intrusion detection', fr: 'Détection d’intrusions réseau' } },
  { name: 'Fortinet', level: 'studied', note: { en: 'NSE 1 & NSE 2 certified', fr: 'Certifié NSE 1 & NSE 2' } },
  { name: 'Palo Alto', level: 'studied', note: { en: 'Next-generation firewalls', fr: 'Pare-feu nouvelle génération' } },
];
