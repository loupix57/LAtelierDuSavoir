# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Optimisation frontend (2025-07)

- Découpage des gros composants/pages en composants réutilisables (`CourseForm`, `CourseList`, etc.)
- Utilisation de hooks custom pour la logique métier (ex : `useCoursesAdmin` pour le CRUD des cours)
- Pages admin plus lisibles, faciles à maintenir et à faire évoluer
- Prochaines étapes :
  - Appliquer la même logique aux formations et utilisateurs
  - Mettre en place le lazy loading des pages (React.lazy/Suspense)
  - Ajouter un composant de notifications global (snackbar/toast)
  - Uniformiser les styles et améliorer le responsive

**Bonnes pratiques** :
- Toujours séparer la logique (hooks) et le rendu (composants)
- Privilégier les petits composants réutilisables
- Utiliser le lazy loading pour les pages lourdes ou peu consultées
- Centraliser la gestion des états globaux (auth, notifications) dans des hooks ou contextes

## Accessibilité & UX avancée (2025-07)

- Dark mode global, activable depuis la NavBar, mémorisé dans le navigateur
- Formulaires, listes et boutons responsives et accessibles (labels, aria-labels, navigation clavier, focus visible)
- Messages de succès/erreur accessibles (snackbar/toast avec rôle alert, aria-live, focus)
- Composant Modal accessible avec focus trap (navigation clavier, fermeture ESC, focus automatique)
- L'app est utilisable au clavier, agréable sur mobile/tablette, et prête pour tous les publics
