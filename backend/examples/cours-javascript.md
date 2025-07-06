# Introduction au JavaScript Moderne

## Description
Ce cours vous initie aux concepts fondamentaux du JavaScript moderne, de ES6+ jusqu'aux dernières fonctionnalités. Vous apprendrez à écrire du code propre, maintenable et performant.

## Les bases du JavaScript

JavaScript est un langage de programmation dynamique et flexible. Il a évolué considérablement depuis sa création en 1995.

### Variables et types de données

En JavaScript moderne, vous disposez de trois façons de déclarer des variables :

```javascript
// var (ancienne syntaxe, à éviter)
var ancienneVariable = "valeur";

// let (pour les variables qui changent)
let compteur = 0;
compteur = 1; // OK

// const (pour les constantes)
const PI = 3.14159;
// PI = 3.14; // Erreur !
```

Les types de données principaux sont :
- **String** : chaînes de caractères
- **Number** : nombres (entiers et décimaux)
- **Boolean** : true/false
- **Object** : objets et tableaux
- **null** et **undefined** : valeurs spéciales

### Les fonctions

Les fonctions sont des blocs de code réutilisables. ES6 a introduit plusieurs nouvelles syntaxes :

```javascript
// Fonction traditionnelle
function saluer(nom) {
    return `Bonjour ${nom} !`;
}

// Fonction fléchée
const saluerFleche = (nom) => `Bonjour ${nom} !`;

// Fonction avec paramètres par défaut
const configurer = (host = 'localhost', port = 3000) => {
    return { host, port };
};
```

## Programmation asynchrone

JavaScript excelle dans la gestion des opérations asynchrones grâce aux Promises et async/await.

### Les Promises

```javascript
const fetchData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = { id: 1, name: "John" };
            resolve(data);
        }, 1000);
    });
};

// Utilisation
fetchData()
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

### Async/Await

La syntaxe async/await rend le code asynchrone plus lisible :

```javascript
const getData = async () => {
    try {
        const data = await fetchData();
        console.log(data);
        return data;
    } catch (error) {
        console.error('Erreur:', error);
    }
};
```

## Manipulation du DOM

JavaScript permet d'interagir avec les éléments HTML de manière dynamique.

### Sélection d'éléments

```javascript
// Sélectionner un élément
const element = document.getElementById('monId');
const elements = document.querySelectorAll('.maClasse');

// Sélectionner le premier élément correspondant
const premier = document.querySelector('.maClasse');
```

### Modification du contenu

```javascript
// Changer le texte
element.textContent = 'Nouveau texte';

// Changer le HTML
element.innerHTML = '<strong>Texte en gras</strong>';

// Ajouter/supprimer des classes
element.classList.add('nouvelle-classe');
element.classList.remove('ancienne-classe');
element.classList.toggle('classe-toggle');
```

## Modules ES6

Les modules permettent d'organiser le code en fichiers séparés.

### Export

```javascript
// export.js
export const PI = 3.14159;

export function calculerAire(rayon) {
    return PI * rayon * rayon;
}

export default class Utilisateur {
    constructor(nom) {
        this.nom = nom;
    }
}
```

### Import

```javascript
// import.js
import Utilisateur, { PI, calculerAire } from './export.js';

const user = new Utilisateur('Alice');
const aire = calculerAire(5);
```

## Bonnes pratiques

### Nommage des variables

```javascript
// ✅ Bon
const userName = 'john';
const isActive = true;
const MAX_RETRY_COUNT = 3;

// ❌ Éviter
const u = 'john';
const flag = true;
const max = 3;
```

### Gestion des erreurs

```javascript
const processData = async (data) => {
    try {
        if (!data) {
            throw new Error('Données manquantes');
        }
        
        const result = await validateAndProcess(data);
        return result;
    } catch (error) {
        console.error('Erreur de traitement:', error.message);
        throw error; // Remonter l'erreur
    }
};
```

## Conclusion

JavaScript moderne offre de puissantes fonctionnalités pour créer des applications web robustes et maintenables. Maîtrisez ces concepts pour devenir un développeur JavaScript compétent !

N'oubliez pas de pratiquer régulièrement et d'explorer les nouvelles fonctionnalités du langage. 