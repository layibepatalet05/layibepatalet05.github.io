import type { Localized, LocalizedList } from '../lib/types';

/**
 * Master's research. Detailed methodology is shared with the
 * 'ai-intrusion-detection' project (see projects.ts).
 */
export const research = {
  projectSlug: 'ai-intrusion-detection',
  title: {
    en: 'Use of AI for threat detection and the security of computer networks',
    fr: 'Usage de l’IA dans la détection des menaces et la sécurisation des réseaux informatiques',
  } satisfies Localized,
  institution: 'Université de Ngaoundéré',
  period: '2024 – 2025',
  keywords: {
    en: ['Artificial intelligence', 'Machine learning', 'Intrusion detection', 'Network traffic analysis', 'Attack classification', 'Model evaluation', 'AI for cybersecurity'],
    fr: ['Intelligence artificielle', 'Machine learning', 'Détection d’intrusions', 'Analyse du trafic réseau', 'Classification des attaques', 'Évaluation des modèles', 'IA pour la cybersécurité'],
  } satisfies LocalizedList,
  problem: {
    en: 'Networks face growing volumes of increasingly varied attacks, notably distributed denial-of-service (DDoS). Signature-based detection reacts poorly to new or high-volume patterns. How can machine learning reliably detect and classify malicious traffic while keeping false positives and missed attacks low?',
    fr: 'Les réseaux font face à des volumes croissants d’attaques de plus en plus variées, notamment les dénis de service distribués (DDoS). La détection par signatures réagit mal aux schémas nouveaux ou massifs. Comment le machine learning peut-il détecter et classifier de manière fiable le trafic malveillant, tout en limitant les fausses alertes et les attaques manquées ?',
  } satisfies Localized,
  dataset: 'CICDDoS2019',
  classes: ['Benign', 'LDAP', 'MSSQL', 'UDP', 'UDPLag', 'Syn'],
  models: ['Random Forest', 'Extra Trees', 'XGBoost', 'Decision Tree', 'MLP', 'KNN'],
  metrics: ['F1-score', 'AUC', 'ROC', 'False Positive Rate', 'False Negative Rate'],
  technologies: ['Python', 'Scikit-learn', 'XGBoost', 'SMOTE', 'GridSearchCV'],
  /** Validated results (e.g. a comparison table). Leave empty until published — never invent figures. */
  results: [] as { label: string; value: string }[],
  /** Path in /public, e.g. 'research/memoire-layibe-patalet.pdf'. Empty = "available on request". */
  thesis: '',
};
