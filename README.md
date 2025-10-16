L'arsenal de Sharkyplouf - Projet prêt pour Vercel
==================================================

Contenu
- frontend/  -> site React minimal (Vite)
- backend/   -> API Node.js + Express + SQLite

Déploiement recommandé (Vercel)
1) Crée un dépôt GitHub public (ex: sharkyplouf-loadouts)
2) Pousse tout le contenu de ce dossier sur le dépôt
3) Sur Vercel, create "New Project" > choisis le dépôt
   Vercel détectera le frontend et le backend et fera le déploiement.
4) Sur le backend, Vercel exécutera automatiquement `npm install` et `npm start`.
   (Si nécessaire, lance `npm run migrate` une première fois pour créer la DB.)

Exécution locale (optionnel)
- Backend:
  cd backend
  npm install
  npm run migrate
  npm start
- Frontend:
  cd frontend
  npm install
  npm run dev

Tous les textes sont en français. Titre du site : L'arsenal de Sharkyplouf
