/**
 * Technologies shown in the animated orbit of the Expertise page header.
 * `badge`: an image in /public (your own earned badges, or an official logo file you
 * are allowed to use, e.g. 'logos/wallix.svg'). Without it, a styled text badge is shown.
 */
export type ExpertiseBadge = { name: string; caption: string; badge?: string; color: string };

export const expertiseBadges: { inner: ExpertiseBadge[]; outer: ExpertiseBadge[] } = {
  inner: [
    { name: 'WALLIX', caption: 'PAM · IAG', color: '#F26722' },
    { name: 'Fortinet', caption: 'NSE 1 · 2', badge: 'certifications/fortinet-nse-2.webp', color: '#DA291C' },
    { name: 'Oracle', caption: 'OCI', color: '#C74634' },
    { name: 'Proxmox', caption: 'VE', color: '#E57000' },
  ],
  outer: [
    { name: 'OpenVAS', caption: 'Scan', color: '#66C430' },
    { name: 'OWASP', caption: 'ZAP', color: '#00A3E0' },
    { name: 'Kali', caption: 'Linux', color: '#557C94' },
    { name: 'Nmap', caption: 'Recon', color: '#4F8FCC' },
    { name: 'Python', caption: 'ML · IDS', color: '#3776AB' },
    { name: 'TLS', caption: '1.2 · 1.3', color: '#06B6D4' },
  ],
};
