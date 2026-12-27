import type { Localized } from '../lib/types';

export const communitySkills: Localized[] = [
  { en: 'Community management', fr: 'Community management' },
  { en: 'Professional page management', fr: 'Gestion de pages professionnelles' },
  { en: 'Institutional communication', fr: 'Communication institutionnelle' },
  { en: 'Professional post creation', fr: 'Création de publications professionnelles' },
  { en: 'Showcasing company activities', fr: 'Valorisation des activités d’une entreprise' },
  { en: 'Event communication', fr: 'Communication événementielle' },
  { en: 'Presenting solutions & services', fr: 'Présentation de solutions et services' },
  { en: 'Digital content creation', fr: 'Création de contenus numériques' },
  { en: 'Growing digital visibility', fr: 'Développement de la visibilité digitale' },
];

export const communityHighlights: { title: Localized; text: Localized }[] = [
  {
    title: { en: 'Showcase the company’s expertise', fr: 'Valoriser l’expertise de l’entreprise' },
    text: {
      en: 'Presenting cybersecurity solutions and services in clear, credible language.',
      fr: 'Présenter les solutions et services de cybersécurité dans un langage clair et crédible.',
    },
  },
  {
    title: { en: 'Cover events and missions', fr: 'Couvrir les événements et missions' },
    text: {
      en: 'Highlighting events, field missions and digital-inclusion initiatives.',
      fr: 'Mettre en avant les événements, missions de terrain et initiatives d’inclusion numérique.',
    },
  },
  {
    title: { en: 'Strengthen the professional image', fr: 'Renforcer l’image professionnelle' },
    text: {
      en: 'Contributing to consistent, professional online visibility for the organisation.',
      fr: 'Contribuer à une visibilité numérique cohérente et professionnelle de l’organisation.',
    },
  },
];

export type CommunityWork = {
  /** Image in /public/community/ — only publish with authorisation. */
  image: string;
  title: Localized;
  context: Localized;
  goal: Localized;
  contribution: Localized;
  link?: string;
};

/**
 * ➜ Add authorised publication samples here, e.g.
 * {
 *   image: 'community/innovation-day.webp',
 *   title: { en: '…', fr: '…' },
 *   context: { en: '…', fr: '…' },
 *   goal: { en: '…', fr: '…' },
 *   contribution: { en: '…', fr: '…' },
 * }
 */
export const communityWorks: CommunityWork[] = [];
