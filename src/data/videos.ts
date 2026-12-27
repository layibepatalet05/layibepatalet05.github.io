import type { Localized } from '../lib/types';

export const channel = {
  name: 'MARVELOUS TECHNOLOGY',
  id: 'UCHk1xQm_yA_qpfUAb_BdISw',
  url: 'https://www.youtube.com/channel/UCHk1xQm_yA_qpfUAb_BdISw',
  subscribeUrl: 'https://www.youtube.com/channel/UCHk1xQm_yA_qpfUAb_BdISw?sub_confirmation=1',
  /** "UU…" = automatic playlist of all uploads of the channel. */
  uploadsPlaylist: 'UUHk1xQm_yA_qpfUAb_BdISw',
};

export type Playlist = {
  id: string;
  /** Title as published on YouTube. */
  title: string;
  description: Localized;
  featured?: boolean;
};

export const playlists: Playlist[] = [
  {
    id: 'PLI8ncN4y7MetO27zU32b_GNGeY5XCDGUW',
    title: 'Développe tes compétences en Réseaux Informatiques & Cybersécurité',
    description: {
      en: 'Step-by-step series on Huawei eNSP: installation, interface, VLANs, router configuration, ACLs and intrusion detection/prevention.',
      fr: 'Série pas à pas sur Huawei eNSP : installation, interface, VLAN, configuration de routeur, ACL et détection/prévention d’intrusions.',
    },
    featured: true,
  },
];

export type VideoCategory = 'cybersecurity' | 'ensp' | 'packet-tracer' | 'networking' | 'ai' | 'tools';

export const videoCategories: { id: VideoCategory; label: Localized }[] = [
  { id: 'cybersecurity', label: { en: 'Cybersecurity', fr: 'Cybersécurité' } },
  { id: 'ensp', label: { en: 'Huawei eNSP', fr: 'Huawei eNSP' } },
  { id: 'packet-tracer', label: { en: 'Cisco Packet Tracer', fr: 'Cisco Packet Tracer' } },
  { id: 'networking', label: { en: 'Networking', fr: 'Réseaux' } },
  { id: 'ai', label: { en: 'Artificial intelligence', fr: 'Intelligence artificielle' } },
  { id: 'tools', label: { en: 'Digital tools', fr: 'Outils numériques' } },
];

export type Video = {
  /** YouTube video id (the part after watch?v=). The thumbnail is derived from it. */
  id: string;
  /** Title as published on YouTube (videos are in French). */
  title: string;
  category: VideoCategory;
  description: Localized;
  featured?: boolean;
};

/**
 * ➜ To add a video: append { id, title, category, description } — the thumbnail
 *   and links are generated automatically from the id.
 */
export const videos: Video[] = [
  {
    id: '5Bum10BoG9w',
    title: 'Les Protocoles Réseau & Ports à Connaître ABSOLUMENT en Cybersécurité !',
    category: 'cybersecurity',
    featured: true,
    description: { en: 'The essential network protocols and ports every cybersecurity learner should know.', fr: 'Les protocoles réseau et ports essentiels à connaître en cybersécurité.' },
  },
  {
    id: '8-Z6klbbTmI',
    title: 'POURQUOI LES IDS ET IPS SONT IMPORTANTS?',
    category: 'cybersecurity',
    featured: true,
    description: { en: 'Why intrusion detection and prevention systems matter in network defence.', fr: 'Pourquoi les systèmes de détection et de prévention d’intrusions sont essentiels.' },
  },
  {
    id: 'nICMjciNOXk',
    title: '5 meilleurs outils pour un Cyberanalyste',
    category: 'cybersecurity',
    featured: true,
    description: { en: 'A selection of five tools for cybersecurity analysts.', fr: 'Une sélection de cinq outils pour les analystes en cybersécurité.' },
  },
  {
    id: 'xRlqfgpOgHg',
    title: 'Cisco Packet Tracer: Formation complète pour débutant (Tutoriel Réseaux).',
    category: 'packet-tracer',
    featured: true,
    description: { en: 'A complete beginner course on network simulation with Cisco Packet Tracer.', fr: 'Une formation complète pour débuter la simulation réseau avec Cisco Packet Tracer.' },
  },
  {
    id: 'AEWoSx0kLMk',
    title: 'Configurer les VLANs de A à Z sous ENSP Huawei.',
    category: 'ensp',
    featured: true,
    description: { en: 'Configuring VLANs from scratch on Huawei eNSP.', fr: 'Configuration des VLAN de A à Z sous Huawei eNSP.' },
  },
  {
    id: 'djp-bhklzO4',
    title: "C'est quoi une ACL et comment ça marche ?",
    category: 'networking',
    featured: true,
    description: { en: 'What an access control list is and how it filters traffic.', fr: 'Ce qu’est une liste de contrôle d’accès et comment elle filtre le trafic.' },
  },
  {
    id: 'KWPm-vYx_B8',
    title: 'Comprendre le DNS',
    category: 'networking',
    description: { en: 'Understanding how the Domain Name System works.', fr: 'Comprendre le fonctionnement du système de noms de domaine.' },
  },
  {
    id: 'kvvmBFcsILk',
    title: 'Comment CONFIGURER un ROUTEUR sous eNSP pour DEBUTANTS en réseaux?',
    category: 'ensp',
    description: { en: 'Router configuration on eNSP for networking beginners.', fr: 'Configuration d’un routeur sous eNSP pour les débutants en réseaux.' },
  },
  {
    id: 'lVJ1KM9TuFs',
    title: 'Découverte COMPLETE de l’INTERFACE Utilisateur Huawei eNSP :Guide PRATIQUE pour bien démarrer !',
    category: 'ensp',
    description: { en: 'A practical tour of the Huawei eNSP user interface.', fr: 'Une découverte pratique de l’interface de Huawei eNSP.' },
  },
  {
    id: 'RKLdx05Ehjs',
    title: 'Comment INSTALLER eNSP & ses Prérequis pour Devenir Pro Réseau (2025)',
    category: 'ensp',
    description: { en: 'Installing eNSP and its prerequisites.', fr: 'Installation d’eNSP et de ses prérequis.' },
  },
  {
    id: 'A5Y4R3iJu9s',
    title: 'Comment Simuler un Réseau Gratuitement avec Huawei NSP ?',
    category: 'ensp',
    description: { en: 'Simulating a network for free with Huawei’s simulator.', fr: 'Simuler un réseau gratuitement avec le simulateur de Huawei.' },
  },
  {
    id: '4Zbu5KX8sNA',
    title: 'Configurer votre premier commutateur réseau | Cisco Packet Tracer',
    category: 'packet-tracer',
    description: { en: 'Configuring a first network switch in Cisco Packet Tracer.', fr: 'Configurer son premier commutateur dans Cisco Packet Tracer.' },
  },
  {
    id: 'PzcbahgRLFI',
    title: 'INTERFACE DE CISCO PACKET TRACER Tutoriel | Tous les Outils Expliqués Pas à Pas',
    category: 'packet-tracer',
    description: { en: 'Every tool of the Packet Tracer interface explained step by step.', fr: 'Tous les outils de l’interface de Packet Tracer expliqués pas à pas.' },
  },
  {
    id: '9FCxp4fiPxQ',
    title: 'Les Outils sur Packet Tracer à connaître',
    category: 'packet-tracer',
    description: { en: 'The Packet Tracer tools worth knowing.', fr: 'Les outils de Packet Tracer à connaître.' },
  },
  {
    id: 'V3g14S0I_Zk',
    title: 'Le TCREI : La formule secrète des prompts efficaces',
    category: 'ai',
    description: { en: 'The TCREI method for writing effective AI prompts.', fr: 'La méthode TCREI pour rédiger des prompts efficaces.' },
  },
  {
    id: 'e5wFMt7NHNs',
    title: 'Les meilleurs prompts sur ChatGPT',
    category: 'ai',
    description: { en: 'Practical prompt examples for ChatGPT.', fr: 'Des exemples pratiques de prompts pour ChatGPT.' },
  },
  {
    id: 'jlUHWVrvnKw',
    title: 'Ajouter une signature sur Word : Tuto complet et rapide en 3min.',
    category: 'tools',
    description: { en: 'Adding a signature to a Word document in three minutes.', fr: 'Ajouter une signature à un document Word en trois minutes.' },
  },
  {
    id: '-9qKQnpZWew',
    title: 'Tutoriel Publisher: Générer automatiquement plusieurs attestations sur Publisher avec Publipostage.',
    category: 'tools',
    description: { en: 'Generating multiple certificates automatically with mail merge in Publisher.', fr: 'Générer automatiquement plusieurs attestations avec le publipostage dans Publisher.' },
  },
];

export const contentTopics: Localized[] = [
  { en: 'Computer networks', fr: 'Réseaux informatiques' },
  { en: 'Network configuration', fr: 'Configuration réseau' },
  { en: 'Huawei eNSP', fr: 'Huawei eNSP' },
  { en: 'Cisco Packet Tracer', fr: 'Cisco Packet Tracer' },
  { en: 'Cybersecurity', fr: 'Cybersécurité' },
  { en: 'Systems & network security', fr: 'Sécurité des systèmes et réseaux' },
  { en: 'Artificial intelligence', fr: 'Intelligence artificielle' },
  { en: 'IT tutorials', fr: 'Tutoriels informatiques' },
  { en: 'Digital tools', fr: 'Présentation d’outils numériques' },
  { en: 'Tech tips & advice', fr: 'Astuces et conseils technologiques' },
];

export const creationSkills: Localized[] = [
  { en: 'Topic research', fr: 'Recherche de sujets' },
  { en: 'Content preparation', fr: 'Préparation de contenus' },
  { en: 'Tutorial design', fr: 'Conception de tutoriels' },
  { en: 'Educational scriptwriting', fr: 'Élaboration de scripts pédagogiques' },
  { en: 'Video recording', fr: 'Enregistrement vidéo' },
  { en: 'Video editing', fr: 'Montage vidéo' },
  { en: 'Thumbnail design', fr: 'Création de miniatures' },
  { en: 'Technical popularisation', fr: 'Vulgarisation technique' },
  { en: 'Content publishing', fr: 'Publication de contenus' },
  { en: 'Knowledge sharing', fr: 'Transmission de connaissances' },
];

export const creationTools = ['Filmora', 'CapCut'];

export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const youtubeWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const youtubePlaylist = (id: string) => `https://www.youtube.com/playlist?list=${id}`;
export const youtubeEmbedPlaylist = (id: string) => `https://www.youtube-nocookie.com/embed/videoseries?list=${id}`;
