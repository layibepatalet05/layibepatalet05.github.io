import type { Localized } from '../lib/types';

export type Certification = {
  id: string;
  /** Official name, exactly as written on the certificate/badge. */
  name: string;
  short: string;
  issuer: string;
  domain: Localized;
  /** ISO date (YYYY-MM-DD) — only if confirmed by the certificate. */
  issued?: string;
  validUntil?: string;
  /** Badge image in /public. If absent, a styled emblem is displayed. */
  badge?: string;
  /** Certificate file in /public. */
  certificate?: string;
  /** Public verification URL (Credly, Oracle CertView…), if any. */
  verifyUrl?: string;
  accent: string;
};

/**
 * ➜ Earned certifications only. To add one: append an object and drop its
 *   badge / certificate in /public/certifications/.
 */
export const certifications: Certification[] = [
  {
    id: 'wallix-wcsp-iag',
    name: 'WALLIX Certified Sales Professional — IAG (WCSP-IAG)',
    short: 'WCSP-IAG',
    issuer: 'WALLIX',
    domain: { en: 'Identity & Access Governance / PAM', fr: 'Gouvernance des identités et des accès / PAM' },
    certificate: 'certifications/wallix-wcsp-iag.pdf',
    accent: '#F26722',
  },
  {
    id: 'wallix-wcp-iag',
    name: 'WALLIX Certified Professional — IAG (WCP-IAG)',
    short: 'WCP-IAG',
    issuer: 'WALLIX',
    domain: { en: 'Identity & Access Governance / PAM', fr: 'Gouvernance des identités et des accès / PAM' },
    accent: '#F26722',
  },
  {
    id: 'fortinet-nse-1',
    name: 'Fortinet NSE 1 Certified — Cybersecurity',
    short: 'NSE 1',
    issuer: 'Fortinet',
    domain: { en: 'Cybersecurity fundamentals', fr: 'Fondamentaux de la cybersécurité' },
    badge: 'certifications/fortinet-nse-1.webp',
    accent: '#26A5A9',
  },
  {
    id: 'fortinet-nse-2',
    name: 'Fortinet NSE 2 Certified — Cybersecurity',
    short: 'NSE 2',
    issuer: 'Fortinet',
    domain: { en: 'Cybersecurity threats & security solutions', fr: 'Menaces et solutions de cybersécurité' },
    badge: 'certifications/fortinet-nse-2.webp',
    accent: '#26A5A9',
  },
  {
    id: 'oci-foundations',
    name: 'Oracle Cloud Infrastructure Certified Foundations Associate',
    short: 'OCI Foundations',
    issuer: 'Oracle',
    domain: { en: 'Cloud computing', fr: 'Cloud computing' },
    issued: '2026-07-24',
    validUntil: '2028-07-24',
    certificate: 'certifications/oci-foundations-associate.pdf',
    accent: '#C74634',
  },
  {
    id: 'oci-architect',
    name: 'Oracle Cloud Infrastructure Certified Architect Associate',
    short: 'OCI Architect',
    issuer: 'Oracle',
    domain: { en: 'Cloud architecture', fr: 'Architecture cloud' },
    issued: '2026-08-14',
    validUntil: '2028-08-14',
    certificate: 'certifications/oci-architect-associate.pdf',
    accent: '#C74634',
  },
];
