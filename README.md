# KAP Patrimoine - Site Vitrine One-Pager

Site vitrine professionnel pour conseiller en gestion de patrimoine. Optimisé pour le SEO, l'accessibilité (WCAG) et les performances.

## Technologies

- **React 18** avec Vite
- **Tailwind CSS** pour le styling
- **React Helmet Async** pour le SEO
- **GitHub Pages** pour l'hébergement

## Fonctionnalités

- Design moderne et professionnel
- 100% responsive (mobile-first)
- Optimisé SEO (meta tags, sitemap, robots.txt, schema.org)
- Accessible WCAG
- Animations fluides au scroll
- Formulaire de contact (mailto)
- Performance optimisée

## Installation

### Prérequis

- Node.js 18+ et npm

### Étapes

```bash
# 1. Cloner le projet
git clone https://github.com/votre-username/kap-patrimoine.git
cd kap-patrimoine

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur `http://localhost:3000`

## Scripts Disponibles

```bash
# Démarrer le serveur de développement
npm run dev

# Build de production
npm run build

# Prévisualiser le build de production
npm run preview

# Déployer sur GitHub Pages
npm run deploy
```

## Déploiement sur GitHub Pages

### Configuration initiale

1. **Créer un repository GitHub**
   - Allez sur GitHub et créez un nouveau repository public
   - Nom suggéré : `kap-patrimoine`

2. **Configurer vite.config.js**
   - Ouvrez le fichier `vite.config.js`
   - Modifiez la ligne `base: '/kap-patrimoine/'` avec le nom de votre repository
   - Exemple : Si votre repo s'appelle `mon-site`, changez en `base: '/mon-site/'`

3. **Initialiser Git et pousser le code**

```bash
# Initialiser Git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Commit initial
git commit -m "Initial commit - KAP Patrimoine site"

# Ajouter le remote (remplacez YOUR_USERNAME et YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Pousser sur GitHub
git branch -M main
git push -u origin main
```

4. **Déployer sur GitHub Pages**

```bash
# Build et déploiement automatique
npm run deploy
```

Cette commande va :
- Créer un build de production optimisé
- Créer une branche `gh-pages`
- Pousser le build sur cette branche

5. **Activer GitHub Pages**
   - Allez dans les Settings de votre repository
   - Dans la section "Pages"
   - Source : sélectionnez la branche `gh-pages` et le dossier `/root`
   - Cliquez sur "Save"

6. **Accéder au site**
   - Votre site sera disponible à : `https://YOUR_USERNAME.github.io/YOUR_REPO/`
   - Exemple : `https://johndoe.github.io/kap-patrimoine/`

### Mises à jour futures

Pour mettre à jour le site après des modifications :

```bash
# 1. Faire vos modifications dans le code

# 2. Commit les changements
git add .
git commit -m "Description des changements"
git push origin main

# 3. Redéployer
npm run deploy
```

## Configuration SEO

### À personnaliser dans le fichier `index.html`

1. **Meta descriptions et titres** - Lignes 8-15
2. **URL canonique** - Ligne 13
3. **Open Graph / Twitter Cards** - Lignes 17-31
4. **Schema.org** - Lignes 39-59

### À personnaliser dans les fichiers SEO

- **public/sitemap.xml** : Remplacez `https://votredomaine.com` par votre URL
- **public/robots.txt** : Remplacez `https://votredomaine.com` par votre URL

### Configuration du domaine personnalisé (optionnel)

Si vous avez un domaine personnalisé :

1. Créez un fichier `CNAME` dans le dossier `public/`
```
votredomaine.com
```

2. Configurez les DNS chez votre registrar :
```
Type: A
Host: @
Value: 185.199.108.153
       185.199.109.153
       185.199.110.153
       185.199.111.153

Type: CNAME
Host: www
Value: YOUR_USERNAME.github.io
```

3. Dans les Settings GitHub Pages, ajoutez votre domaine personnalisé

## Personnalisation du Contenu

### Logo et Images

Remplacez les placeholders SVG par vos vraies images :

- Logo : dans [src/components/Hero.jsx](src/components/Hero.jsx) et navigation
- Photo profil : dans [src/components/About.jsx](src/components/About.jsx)
- Favicon : ajoutez `public/favicon.ico`

### Couleurs

Modifiez les couleurs dans [tailwind.config.js](tailwind.config.js) :

```javascript
colors: {
  primary: { /* Votre palette principale */ },
  gold: { /* Votre palette secondaire */ },
}
```

### Coordonnées

Mettez à jour vos coordonnées dans :
- [src/components/Hero.jsx](src/components/Hero.jsx) - Téléphone
- [src/components/Contact.jsx](src/components/Contact.jsx) - Email, téléphone, adresse
- [src/components/Footer.jsx](src/components/Footer.jsx) - Toutes les coordonnées

### Contenus

Personnalisez les textes dans chaque composant :
- [src/components/About.jsx](src/components/About.jsx) - Présentation
- [src/components/Services.jsx](src/components/Services.jsx) - Services
- [src/components/WhyChooseUs.jsx](src/components/WhyChooseUs.jsx) - Avantages
- [src/components/Testimonials.jsx](src/components/Testimonials.jsx) - Témoignages clients

## Accessibilité (WCAG)

Le site respecte les normes WCAG 2.1 niveau AA :

- Navigation au clavier complète
- Attributs ARIA appropriés
- Contrastes de couleurs respectés
- Labels sur tous les éléments interactifs
- Support du prefers-reduced-motion

## Performance

Optimisations incluses :

- Code splitting automatique (Vite)
- Lazy loading des images
- CSS minifié et purgé (Tailwind)
- Preconnect aux fonts Google
- Compression et minification

## Support Navigateurs

- Chrome (dernières versions)
- Firefox (dernières versions)
- Safari (dernières versions)
- Edge (dernières versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Structure du Projet

```
kap-patrimoine/
├── public/
│   ├── robots.txt          # Configuration robots
│   └── sitemap.xml         # Plan du site
├── src/
│   ├── components/
│   │   ├── Hero.jsx        # Section hero
│   │   ├── About.jsx       # À propos
│   │   ├── Services.jsx    # Services
│   │   ├── WhyChooseUs.jsx # Nos atouts
│   │   ├── Testimonials.jsx# Témoignages
│   │   ├── Contact.jsx     # Formulaire contact
│   │   ├── Footer.jsx      # Pied de page
│   │   └── SEO.jsx         # Meta tags SEO
│   ├── App.jsx             # Composant principal
│   ├── main.jsx            # Point d'entrée
│   └── index.css           # Styles globaux
├── index.html              # HTML principal avec SEO
├── package.json
├── vite.config.js          # Config Vite
├── tailwind.config.js      # Config Tailwind
└── README.md
```

## Support

Pour toute question ou problème :
- Créez une issue sur GitHub
- Contactez : contact@kap-patrimoine.fr

## Licence

© 2025 KAP Patrimoine. Tous droits réservés.
