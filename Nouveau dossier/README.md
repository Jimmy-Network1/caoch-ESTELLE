# Masterclass Coach Ngom Estelle Sidonie - Guide de déploiement

## Fonctionnalités principales
- Design responsive moderne avec animations fluides
- Galerie photo élégante de la coach
- Formulaire d'inscription avec validation
- Simulation de paiement Orange Money
- Section FAQ interactive
- Effets glassmorphism professionnels
- Intégration prête pour Google Forms

## Prérequis techniques
- Compte Netlify/Vercel ou hébergement web standard
- Accès FTP/serveur pour upload des fichiers
- Images de la coach (format web optimisé)

## Installation
1. Téléchargez tous les fichiers du projet
2. Placez vos images dans `assets/images/`:
   - hero-bg.jpg (1920x1080)
   - coach-1.jpg (800x1000)
   - coach-2.jpg (800x1000)
   - coach-3.jpg (800x1000)
   - logo.png (transparent si possible)
3. Modifiez les textes dans `index.html` si nécessaire

## Configuration Google Forms
1. Créez un formulaire Google avec les champs:
   - Nom complet
   - Email
   - Téléphone
   - Ville
2. Activez les notifications par email
3. Obtenez l'URL de soumission
4. Remplacez la fonction de soumission dans `script.js`

## Intégration Orange Money
Pour une vraie intégration:
1. Contactez Orange Money Cameroun
2. Obtenez les credentials API
3. Implémentez le SDK de paiement
4. Configurez les webhooks de confirmation

## Déploiement sur Netlify
1. Créez un compte Netlify
2. Connectez votre dépôt Git ou upload les fichiers
3. Configurez les paramètres:
   - Build command: (laisser vide)
   - Publish directory: (laisser vide)
4. Déployez!

## Personnalisation avancée
1. Couleurs: Modifiez `tailwind.config.js`
2. Polices: Changez les liens Google Fonts
3. Animations: Ajustez les durées dans `styles.css`
4. SEO: Modifiez les balises meta dans `index.html`

## Notes importantes
- Testez sur mobile et desktop avant mise en production
- Optimisez les images pour le web (max 500KB chacune)
- Pour un trafic élevé, envisagez un CDN pour les assets