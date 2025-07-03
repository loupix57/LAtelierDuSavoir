# Prompt pour journal de conversation CodeHaven

À chaque étape importante, copie ce prompt et remplis-le dans un nouveau fichier `conversations/conversation_YYYY-MM-DD.md` :

---

## Résumé rapide
Décris en 2-3 phrases ce qui a été discuté ou décidé. Utilise un ton humain, détendu, comme si tu racontais à un collègue.

## Étapes discutées
- Liste les grandes étapes ou décisions prises
- Note les points d’hésitation ou de débat s’il y en a
- Termine par la prochaine étape prévue

## Commit court
Ajoute ici un seul commit court qui résume l’étape, au format `[TAG] Description`.

**Exemples :**
- `[ADD] Endpoint API pour les dépôts`
- `[DEL] Suppression du champ obsolète sur les tags`
- `[FIX] Correction du bug d’affichage des branches`
- `[IMPROVE] Optimisation du chargement des commits`
- `[DOC] Ajout du prompt pour journal de conversation`
- `[UX] Amélioration du parcours utilisateur sur la page d’accueil`
- `[UI] Changement du style des boutons`
- `[REFACTOR] Nettoyage du code du contrôleur des tags`

## (Optionnel) Tag Git
Si l’étape est marquante (release, milestone, grosse feature…), crée un tag Git : indique le numéro de version et un tout petit commentaire.

**Exemple :**
- `v1.2.0 – Ajout de l’API REST`
- `v2.0.0 – Nouvelle UI + refonte totale`

---

*Exemple :*

## Résumé rapide
On a décidé d’ajouter une API REST pour les dépôts et les commits, histoire de pouvoir bosser côté JS plus facilement. On a aussi parlé d’intégrer RxJS et du lazy loading dans les vues.

## Étapes discutées
- Check des contrôleurs Laravel : pas d’API JSON, tout retourne des vues Blade
- Plan d’action validé
- Prochaine étape : ajout des routes et méthodes API dans le backend

## Commit court
[ADD] Endpoints API pour les dépôts et les commits

## (Optionnel) Tag Git
v1.2.0 – Ajout de l’API REST

---

Voilà, conversation enregistrée à la cool 😎 