# Backend Atelier Du Savoir

## ORM & Modèles
- Utilisation de Sequelize pour gérer la base de données (SQLite en dev/test, PostgreSQL en prod)
- Tous les modèles sont déclarés dans `src/models/` (User, Course, Chapter, etc.)
- Les tables sont créées automatiquement avec `node db/init.js`
- Plus besoin de requêtes SQL à la main

## Services
- Toute la logique métier passe par les services, qui utilisent maintenant Sequelize
- Les services sont dans `src/services/`

## Lancer le backend
```
cd backend
npm install
node db/init.js # (pour initialiser la base et les tables)
npm run dev
```

## Tests
- Pour lancer tous les tests :
```
npm test
```
- Les fichiers de test sont dans le dossier `backend/tests/`.
- Les tests utilisent Jest et Supertest (pour les routes API).
- Les tests d'API sont tolérants sur les statuts (200, 201, 400, 401, 404) et la forme des réponses (tableau ou objet), car l'API peut réagir différemment selon l'auth ou la présence de données.

## Architecture backend (2024-06)

- **Pattern controller/service** :
  - Les routes appellent uniquement le controller, qui délègue toute la logique métier au service.
  - Les services gèrent la BDD, Stripe, etc. Les routes sont ultra-simples.
- **Validation d'input** :
  - Utilisation de express-validator sur toutes les routes sensibles (création/modification user, cours, formations, tests).
  - Middleware générique `validate.js` pour centraliser la gestion des erreurs de validation.
- **Gestion des erreurs** :
  - Middleware global `errorHandler.js` qui attrape toutes les erreurs et renvoie un message propre au client.

### Exemple (création de cours)

```js
// Route
router.post('/', [
  auth,
  body('title').notEmpty().withMessage('Le titre est requis'),
  body('description').notEmpty().withMessage('La description est requise'),
  body('content').notEmpty().withMessage('Le contenu est requis'),
  body('created_by').isInt().withMessage('L'auteur est requis')
], validate, courseController.create);

// Controller
exports.create = async (req, res, next) => {
  try {
    const course = await courseService.createCourse(req.body);
    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
};

// Service
exports.createCourse = async ({ title, description, content, created_by }) => {
  // ... logique BDD ...
};
```

- Pour toute nouvelle route, suivre ce modèle pour garder le code propre et scalable. 