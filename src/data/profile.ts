import type { Localized } from '../lib/types';

/**
 * Personal information & links.
 * ➜ Edit this file to update contact details. Leave a field empty ('') to hide it.
 */
export const profile = {
  name: 'Layibé Patalet',
  displayName: 'LAYIBÉ PATALET',
  initials: 'LP',
  location: { en: "N'Djamena, Chad", fr: "N'Djaména, Tchad" } satisfies Localized,

  email: 'layibepatalet05@gmail.com',
  /** Optional professional phone number, e.g. '+235 00 00 00 00'. Empty = hidden. */
  phone: '',

  /** Files served from /public */
  /** Background removed (transparent). The original photo stays in images/profile.webp / .jpg. */
  photo: 'images/profile-cutout.webp',
  photoFallback: 'images/profile-cutout.png',
  cv: 'cv/Layibe_Patalet_CV.pdf',

  links: {
    linkedin: 'https://www.linkedin.com/in/layib%C3%A9-patalet-182a04268/',
    github: 'https://github.com/layibepatalet05',
    youtube: 'https://www.youtube.com/channel/UCHk1xQm_yA_qpfUAb_BdISw',
  },

  /**
   * Contact form backend (optional). Create a free form on https://formspree.io
   * and paste its id here (e.g. 'xpzvqkra'). Empty = the form opens the visitor's
   * email client instead (mailto), so it always works without a backend.
   */
  formspreeId: '',
};

export type EducationItem = {
  /** Start (YYYY or YYYY-MM), used to order the journey timeline. */
  start: string;
  degree: Localized;
  school: string;
  faculty?: Localized;
  period: string;
  focus?: Localized;
};

export const education: EducationItem[] = [
  {
    start: '2024',
    degree: {
      en: 'Master 2 — Systems & Network Security / Computer Engineering',
      fr: 'Master 2 — Sécurité des Systèmes et Réseaux / Ingénierie Informatique',
    },
    school: 'Université de Ngaoundéré',
    period: '2024 – 2025',
    focus: {
      en: 'Research thesis: use of AI for threat detection and network security.',
      fr: 'Mémoire : usage de l’IA dans la détection des menaces et la sécurisation des réseaux.',
    },
  },
  {
    start: '2017',
    degree: { en: 'Bachelor’s degree in Computer Engineering', fr: 'Licence en Ingénierie Informatique' },
    school: 'Université de Maroua',
    faculty: { en: 'Faculty of Science', fr: 'Faculté des Sciences' },
    period: '2017 – 2020',
  },
];

export const interests: Localized[] = [
  { en: 'Cybersecurity', fr: 'Cybersécurité' },
  { en: 'Information-system auditing', fr: 'Audit des systèmes d’information' },
  { en: 'Infrastructure security', fr: 'Sécurité des infrastructures' },
  { en: 'Computer networks', fr: 'Réseaux informatiques' },
  { en: 'System administration', fr: 'Administration des systèmes' },
  { en: 'Privileged Access Management', fr: 'Gestion des accès privilégiés (PAM)' },
  { en: 'AI applied to cybersecurity', fr: 'IA appliquée à la cybersécurité' },
  { en: 'Cloud computing', fr: 'Cloud computing' },
  { en: 'Virtualisation', fr: 'Virtualisation' },
  { en: 'IT training', fr: 'Formation informatique' },
  { en: 'Digital communication', fr: 'Communication digitale' },
];
