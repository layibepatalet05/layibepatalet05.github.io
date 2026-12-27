# Layibé Patalet — Portfolio

Portfolio professionnel de **Layibé Patalet**, ingénieur en cybersécurité et consultant IT.

**Site en ligne : [layibepatalet05.github.io](https://layibepatalet05.github.io/)**

## Présentation

Ce site présente mon parcours et mes travaux en cybersécurité : audit de sécurité, analyse de vulnérabilités, gestion des accès privilégiés (PAM), sécurité des réseaux et intelligence artificielle appliquée à la détection d'intrusions. Il réunit également mes certifications, mon expérience d'enseignement et mes contenus pédagogiques.

Le portfolio est organisé en plusieurs pages :

| Page | Contenu |
|---|---|
| **Accueil** | Présentation et accès rapide aux différentes rubriques |
| **Profil** | Parcours, points forts, vision professionnelle et formation |
| **Expertise** | Compétences par domaine, outils et certifications |
| **Parcours** | Expérience professionnelle et enseignement, en chronologie |
| **Projets** | Laboratoires et recherche, avec études de cas détaillées |
| **Contenus** | Communication digitale et chaîne YouTube MARVELOUS TECHNOLOGY |
| **Contact** | Coordonnées professionnelles et formulaire de contact |

## Fonctionnalités

- Site bilingue **français / anglais**
- Thème **sombre** et **clair**
- Mise en page **responsive**, du smartphone au grand écran
- Navigation multi-pages avec transitions animées
- Études de cas des projets accessibles par lien direct
- **Accessibilité** : navigation au clavier, focus visible, textes alternatifs, respect du réglage « réduire les animations »
- **Sécurité** : politique de sécurité du contenu (CSP) stricte, aucune dépendance à un service tiers au chargement
- **Référencement** : métadonnées, aperçu de partage (Open Graph) et données structurées

## Technologies

- [React](https://react.dev/) et [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) pour la compilation
- [Tailwind CSS](https://tailwindcss.com/) pour la mise en forme
- [Motion](https://motion.dev/) pour les animations
- [Lucide](https://lucide.dev/) pour les icônes
- Police JetBrains Mono, hébergée avec le site
- Déploiement continu sur **GitHub Pages** avec **GitHub Actions**

## Lancer le projet en local

Prérequis : [Node.js](https://nodejs.org/) 20 ou version plus récente.

```bash
npm install       # installer les dépendances
npm run dev       # serveur de développement : http://localhost:5173
npm run build     # vérification et compilation de la version de production
npm run preview   # aperçu de la version compilée : http://localhost:4173
```

## Structure du projet

```
src/
├── data/         contenu du site (profil, expérience, compétences, projets…)
├── i18n/         textes de l'interface en français et en anglais
├── components/   sections et éléments d'interface
├── pages/        page d'accueil et pages intérieures
├── lib/          navigation entre les pages et utilitaires
└── hooks/        thème et effets d'interface
public/           images, CV et certificats
.github/          workflow de déploiement
```

Le contenu est séparé du code : il est regroupé dans `src/data/`, ce qui permet de le mettre à jour sans modifier les composants.

## Déploiement

Chaque envoi sur la branche `main` déclenche le workflow `.github/workflows/deploy.yml`, qui compile le site et le publie sur GitHub Pages.

## Confidentialité

Les projets réalisés en contexte professionnel sont présentés de façon générale et anonymisée. Ce dépôt ne contient aucun document interne, nom de client, adresse IP, résultat d'audit ni configuration de sécurité.

## Contact

Pour me contacter, utilisez la page [Contact](https://layibepatalet05.github.io/#/contact) du site ou mon profil [LinkedIn](https://www.linkedin.com/in/layib%C3%A9-patalet-182a04268/).

---

© Layibé Patalet. Tous droits réservés. Le code peut servir d'inspiration ; les textes, la photo et les certificats sont personnels et ne peuvent pas être réutilisés.
