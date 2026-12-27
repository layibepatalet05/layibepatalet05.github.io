import {
  Building2,
  FileSearch,
  HeartHandshake,
  KeyRound,
  Megaphone,
  Network,
  Presentation,
  type LucideIcon,
} from 'lucide-react';
import type { Localized, LocalizedList } from '../lib/types';

export type Facet = {
  id: string;
  icon: LucideIcon;
  title: Localized;
  bullets: LocalizedList;
  /** Complementary (non-core) dimension of the role. */
  complementary?: boolean;
};

export type ProfessionalEvent = {
  name: string;
  description: Localized;
};

export type MainExperience = {
  /** Start month (YYYY-MM), used to order the journey timeline. */
  start: string;
  role: Localized;
  organization: string;
  location: Localized;
  period: Localized;
  summary: Localized;
  facets: Facet[];
  events: ProfessionalEvent[];
};

export const mainExperience: MainExperience = {
  start: '2026-06',
  role: { en: 'Cybersecurity Engineer', fr: 'Ingénieur Cybersécurité' },
  organization: 'EBENYX TCHAD',
  location: { en: 'Chad', fr: 'Tchad' },
  period: { en: 'June 2026 – Present', fr: 'Juin 2026 – Aujourd’hui' },
  summary: {
    en: 'Within a company specialised in cybersecurity solutions, I contribute to security audits, technical assessments, Privileged Access Management, solution presentations and technical proposals, as well as to digital-inclusion initiatives and the company’s digital communication.',
    fr: 'Au sein d’une entreprise spécialisée dans les solutions de cybersécurité, je contribue aux audits de sécurité, aux évaluations techniques, à la gestion des accès privilégiés, à la présentation de solutions et aux propositions techniques, ainsi qu’aux initiatives d’inclusion numérique et à la communication digitale de l’entreprise.',
  },
  facets: [
    {
      id: 'audit',
      icon: FileSearch,
      title: { en: 'Security Auditing', fr: 'Audit de sécurité' },
      bullets: {
        en: [
          'Took part in IT security audits.',
          'Assessed the security of infrastructures.',
          'Analysed vulnerabilities.',
          'Took part in penetration tests on several sites.',
          'Used OpenVAS and OWASP ZAP.',
          'Contributed to the security analysis of information systems.',
          'Drafted technical recommendations.',
        ],
        fr: [
          'Participation à des audits de sécurité informatique.',
          'Évaluation de la sécurité des infrastructures.',
          'Analyse des vulnérabilités.',
          'Participation à des tests d’intrusion sur plusieurs sites.',
          'Utilisation d’OpenVAS et d’OWASP ZAP.',
          'Contribution à l’analyse de la sécurité des systèmes d’information.',
          'Formulation de recommandations techniques.',
        ],
      },
    },
    {
      id: 'network',
      icon: Network,
      title: { en: 'Network & Infrastructure Security', fr: 'Sécurité réseau & infrastructures' },
      bullets: {
        en: [
          'Analysed security configurations.',
          'Studied the TLS 1.2 and TLS 1.3 protocols.',
          'Used testssl.',
          'Hands-on work on Ubuntu and Kali Linux.',
          'Assessed the configuration of network services.',
        ],
        fr: [
          'Analyse des configurations de sécurité.',
          'Étude des protocoles TLS 1.2 et TLS 1.3.',
          'Utilisation de testssl.',
          'Travaux pratiques sur Ubuntu et Kali Linux.',
          'Évaluation de la configuration de services réseau.',
        ],
      },
    },
    {
      id: 'pam',
      icon: KeyRound,
      title: { en: 'Privileged Access Management', fr: 'Gestion des accès privilégiés' },
      bullets: {
        en: [
          'Hands-on work and activities around WALLIX Bastion.',
          'Privileged access management.',
          'Management of third-party (vendor) accounts.',
          'Study of authentication mechanisms.',
          'Preparation of technical presentations.',
          'Documentation and translation of technical materials.',
        ],
        fr: [
          'Travaux pratiques et activités autour de WALLIX Bastion.',
          'Gestion des accès privilégiés.',
          'Gestion des comptes prestataires.',
          'Étude des mécanismes d’authentification.',
          'Préparation de présentations techniques.',
          'Documentation et traduction de supports techniques.',
        ],
      },
    },
    {
      id: 'consulting',
      icon: Presentation,
      title: { en: 'Cybersecurity Solutions & Technical Consulting', fr: 'Solutions de cybersécurité & conseil technique' },
      bullets: {
        en: [
          'Presented cybersecurity solutions.',
          'Contributed to technical proposals.',
          'Prepared presentation materials.',
          'Sized IT solutions.',
          'Contributed to responses to calls for tenders.',
          'Took part in preparing technical documents.',
        ],
        fr: [
          'Présentation de solutions de cybersécurité.',
          'Contribution à des propositions techniques.',
          'Préparation de supports de présentation.',
          'Dimensionnement de solutions informatiques.',
          'Contribution à des dossiers de réponse aux appels d’offres.',
          'Participation à la préparation de documents techniques.',
        ],
      },
    },
    {
      id: 'inclusion',
      icon: HeartHandshake,
      title: { en: 'Digital Inclusion & Cybersecurity Awareness', fr: 'Inclusion numérique & sensibilisation' },
      bullets: {
        en: [
          'Raised awareness among women and girls about the use of digital technology.',
          'Introduced participants to digital tools.',
          'Raised awareness of online risks.',
          'Trained participants in cybersecurity best practices.',
          'Took part in digital-inclusion activities in the Moyen-Chari region and in Am Timan, as part of digital-transformation missions.',
        ],
        fr: [
          'Sensibilisation des femmes et des filles à l’utilisation du numérique.',
          'Initiation à l’utilisation des outils numériques.',
          'Sensibilisation aux risques liés aux activités en ligne.',
          'Formation aux bonnes pratiques de cybersécurité.',
          'Participation à des activités de promotion de l’inclusion numérique dans le Moyen-Chari, notamment à Am Timan, dans le cadre de missions de transformation numérique.',
        ],
      },
    },
    {
      id: 'communication',
      icon: Megaphone,
      complementary: true,
      title: { en: 'Community Management & Digital Communication', fr: 'Community Management & communication digitale' },
      bullets: {
        en: [
          'Contributed to managing the EBENYX TCHAD professional page.',
          'Contributed to the company’s digital communication.',
          'Published and showcased professional activities.',
          'Highlighted the company’s events and missions.',
          'Presented its cybersecurity solutions and services.',
          'Contributed to the organisation’s online visibility and professional image.',
          'Created and showcased communication content.',
        ],
        fr: [
          'Participation à la gestion de la page professionnelle d’EBENYX TCHAD.',
          'Contribution à la communication digitale de l’entreprise.',
          'Publication et valorisation des activités professionnelles.',
          'Mise en avant des événements et missions de l’entreprise.',
          'Présentation des solutions et services de cybersécurité.',
          'Contribution à la visibilité numérique et à l’image professionnelle de l’organisation.',
          'Création et valorisation de contenus de communication.',
        ],
      },
    },
  ],
  events: [
    {
      name: 'IGF Afrique Centrale 2026',
      description: {
        en: 'Internet Governance Forum for Central Africa — an opportunity to discover and discuss initiatives on cybersecurity, digital inclusion and digital transformation.',
        fr: 'Forum sur la gouvernance de l’Internet en Afrique centrale — une occasion de découvrir et d’échanger autour d’initiatives sur la cybersécurité, l’inclusion numérique et la transformation digitale.',
      },
    },
    {
      name: 'EBENYX Innovation Day 2026',
      description: {
        en: 'Company innovation event — participation and knowledge sharing around cybersecurity solutions and digital transformation.',
        fr: 'Journée de l’innovation de l’entreprise — participation et partage autour des solutions de cybersécurité et de la transformation digitale.',
      },
    },
  ],
};

export type OtherExperience = {
  /** Start month (YYYY-MM), used to order the journey timeline. */
  start: string;
  role: Localized;
  organization: string;
  location?: Localized;
  period: Localized;
  icon: LucideIcon;
  bullets: LocalizedList;
};

/** Teaching & training experience (also used by the Training section). */
export const otherExperiences: OtherExperience[] = [
  {
    start: '2025-11',
    role: { en: 'Trainer — Graphic Design, Office Tools & IT Maintenance', fr: 'Formateur — Graphisme, bureautique & maintenance informatique' },
    organization: 'Centre de Formation Professionnelle OASIS',
    period: { en: 'Nov 2025 – Mar 2026', fr: 'Nov. 2025 – Mars 2026' },
    icon: Building2,
    bullets: {
      en: [
        'Taught typography, illustration, digitisation, web and multimedia.',
        'Supervised learners in office tools and IT maintenance.',
      ],
      fr: [
        'Formation en typographie, illustration, numérisation, web et multimédia.',
        'Encadrement en bureautique et maintenance informatique.',
      ],
    },
  },
  {
    start: '2024-04',
    role: { en: 'Assistant to the Head of Department', fr: 'Assistant du Chef de Département' },
    organization: 'Université de Garoua',
    location: { en: 'Cameroon', fr: 'Cameroun' },
    period: { en: 'Apr – Jul 2024', fr: 'Avr. – Juil. 2024' },
    icon: Building2,
    bullets: {
      en: [
        'Supported the department’s academic and administrative coordination.',
        'Taught Computer Networks and IT Security.',
        'Followed students, prepared course materials and assessments.',
      ],
      fr: [
        'Appui à la coordination pédagogique et administrative du département.',
        'Enseignement des matières Réseaux informatiques et Sécurité informatique.',
        'Suivi des étudiants, préparation des supports de cours et des évaluations.',
      ],
    },
  },
  {
    start: '2021-01',
    role: { en: 'Computer Science Teacher', fr: 'Enseignant d’informatique' },
    organization: 'École Privée Africa Avenir',
    period: { en: '2021 – 2023', fr: '2021 – 2023' },
    icon: Building2,
    bullets: {
      en: [
        'Taught computer architecture, networking basics and office software.',
        'Introduced students to computing and explained technical notions in simple terms.',
        'Provided pedagogical support and follow-up to learners.',
      ],
      fr: [
        'Enseignement de l’architecture des ordinateurs, des bases des réseaux et de la bureautique.',
        'Initiation à l’informatique et vulgarisation des notions techniques.',
        'Accompagnement pédagogique et suivi des apprenants.',
      ],
    },
  },
];
