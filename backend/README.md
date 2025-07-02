# Backend Atelier Du Savoir

Pour lancer le backend :

```
cd backend
npm install
node db/init.js # (pour initialiser la base)
npm run dev
```

- Utilise SQLite en dev/test, PostgreSQL en prod
- Toutes les tables et relations sont créées automatiquement 

## Architecture backend (2024-06)

- **Pattern controller/service** :
  - Les routes appellent uniquement le controller, qui délègue toute la logique métier au service.
  - Les services gèrent la BDD, Stripe, etc. Les routes sont ultra-simples.
- **Validation d’input** :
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