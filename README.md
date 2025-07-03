# Atelier Du Savoir

Bienvenue dans l'Atelier Du Savoir !

Ici, tu peux vendre tes propres cours, formations et tests en ligne, avec une ambiance chaleureuse et un workflow fluide. Tout est pensé pour que la création et la gestion des contenus soient simples, et que l'expérience utilisateur soit agréable.

## Lancer le projet

**Backend**
```
cd backend
npm install
node db/init.js # (pour initialiser la base et les tables)
npm run dev
```

**Frontend**
```
cd frontend
npm install
npm run dev
```

- Le backend tourne par défaut sur http://localhost:4000
- Le frontend sur http://localhost:5173

## ORM & Modèles (Sequelize)
- Le backend utilise maintenant Sequelize pour gérer la base de données (SQLite en dev/test, PostgreSQL en prod)
- Tous les modèles (User, Course, Chapter, Paragraph, Formation, Test...) sont déclarés en JS dans `backend/src/models/`
- Les relations entre modèles sont gérées automatiquement
- Plus besoin d'écrire du SQL à la main pour créer les tables : tout est synchronisé avec `node db/init.js`
- **Astuce tests** : dans les tests unitaires, pense à créer les entités liées (user, course, etc.) avant de tester les relations, pour éviter les erreurs de clé étrangère.

## Paiement en ligne (Stripe)
- Paiement sécurisé via Stripe Checkout
- Webhook pour débloquer automatiquement les cours après paiement
- Prix modifiable dans le code (par défaut 19,99 €)

## Admin & Stats
- Interface admin pour gérer les cours, formations, utilisateurs (toutes les vues admin sont dans `src/pages/admin`)
- Dashboard stats : inscrits, ventes, progression, etc. (avec graphiques)

## L'esprit du projet

- Un seul créateur de contenu (toi !)
- Des cours gratuits limités, le reste est payant
- Automatisation possible avec n8n et des prompts IA
- Un thème atelier, ambiance bois, lumière douce, outils, etc.
- Code simple, humain, facile à faire évoluer

N'hésite pas à adapter, bidouiller, et faire évoluer l'Atelier à ta sauce !

## Tests

- Les tests d'API sont tolérants sur les statuts (200, 201, 400, 401, 404) et la forme des réponses (tableau ou objet), car l'API peut réagir différemment selon l'auth ou la présence de données. 