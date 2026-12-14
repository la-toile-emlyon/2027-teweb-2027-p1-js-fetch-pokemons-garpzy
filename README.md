# Pokédex en JavaScript

Tu vas construire un Pokédex : une galerie de cartes générées avec JavaScript à partir des données de l'[API PokeAPI](https://pokeapi.co/).

Ce que tu vas pratiquer : `fetch`, les objets et tableaux (JSON), la création de HTML avec JS, `addEventListener`, le tri, et la lecture d'une adresse avec `URLSearchParams`.

## Lancer le projet

1. Ouvre le dossier dans VS Code.
2. Clic droit sur `index.html` puis **Open with Live Server**.
3. Ouvre la console du navigateur (`F12`, onglet *Console*).

> 💡 **Réflexe** : affiche toujours ce que tu récupères avec `console.log(...)` avant de continuer.

## Les fichiers

```
├── index.html     # La liste des Pokémon
├── script.js      # Le JS de la liste (étapes 1 à 5)
├── pokemon.html   # La page d'un seul Pokémon
├── pokemon.js     # Le JS de la page d'un Pokémon (étape 6)
├── style.css      # Le style : déjà fait, tu n'y touches pas
└── storageFunctions.js  # Pour le bonus uniquement
```

Dans `script.js` et `pokemon.js`, le code du `fetch` est **déjà écrit** : il remplit un tableau `pokemons` (ou un objet `pokemon`). Tu écris la suite, sous la ligne **À TOI DE JOUER**.

Un Pokémon est un objet :

```js
{ id: 1, name: 'bulbasaur', image: 'https://…', types: 'grass, poison', attack: 49, ability: 'overgrow', height: 0.7, weight: 6.9 }
```

On lit une valeur avec un point : `pokemon.name`.

---

## Étape 1 : regarder les données

Dans `afficherPokemons(pokemons)`, ouvre la console. Tu dois voir un tableau de **151 objets**. Déplie-en un pour voir ses propriétés.

## Étape 2 : une seule carte

Un tableau est numéroté à partir de **0** : le premier Pokémon est `pokemons[0]`.

1. Mets-le dans une variable : `const pokemon = pokemons[0];`
2. Écris le HTML d'une carte avec une *interpolation* ou *template literal* (des accents graves, et `${...}` pour insérer une valeur) :

```js
const carte = `<li class="card">
    <h2 class="card-title">${pokemons[0].name}</h2>
    …
</li>`;
```

La carte doit afficher : le **numéro**, le **nom**, l'**image**, les **types**, l'**attaque**, la **capacité**, et un bouton `<button class="favorite-btn">★</button>`. Pense à `alt` pour l'image. Les propriétés disponibles sont dans l'objet Pokémon décrit plus haut.

3. Ajoute-la au pokedex

✅ **Résultat attendu** : une seule carte (bulbasaur) avec son numéro, son nom, son image et ses types.

> Les classes `card`, `card-title`, `card-image` et `favorite-btn` existent déjà dans `style.css` : c'est elles qui mettent la carte en forme.

## Étape 3 : une carte par Pokémon

Remplace la carte unique par une boucle :

```js
pokemons.forEach((pokemon) => {
    // le code de la carte
});
```

À chaque tour, `pokemon` est le Pokémon en cours.

✅ **Résultat attendu** : 151 cartes, rangées en grille.

## Étape 4 : le bouton favori

Au clic sur l'étoile ★, elle doit passer de grise à jaune (et inversement). La classe CSS `is-favorite` colore l'étoile en jaune.

Dans `activerFavoris()` :

1. Récupère tous les boutons avec `document.querySelectorAll('.favorite-btn')`.
2. Pour chaque bouton (`forEach`), ajoute un `addEventListener('click', ...)`.
3. Dans la fonction, bascule la classe `is-favorite` avec `classList.toggle(...)`.

N'oublie pas d'**appeler** `activerFavoris()` à la fin de `afficherPokemons`, une fois les cartes créées : les boutons n'existent pas avant.

✅ **Résultat attendu** : un clic sur une étoile la rend jaune, un second clic la rend grise.

## Étape 5 : trier

Les trois boutons de tri sont déjà dans `index.html` (ids : `tri-id`, `tri-nom`, `tri-attaque`). Pour chacun :

1. Récupère le bouton avec `getElementById`.
2. Ajoute un `addEventListener('click', ...)`.
3. Dans la fonction, trie le tableau avec `pokemons.sort(...)`, puis réaffiche avec `afficherPokemons(pokemons)`.

Pour écrire la fonction de comparaison de `sort` :

- Pour le **texte** (nom) : `a.name.localeCompare(b.name)`.
- Pour les **nombres** (id, attaque) : `(a, b) => b.attack - a.attack` (les plus forts en premier). Pour l'ordre inverse, écris `a.attack - b.attack`.
- Le tri par **id** se fait comme celui par attaque, mais avec `a.id` et dans l'ordre croissant : à toi de trouver !
- Au début de `afficherPokemons`, ajoute `pokedex.innerHTML = '';` pour vider la page, sinon les cartes s'ajoutent aux anciennes.

✅ **Résultat attendu** : « id » remet les Pokémon dans l'ordre du Pokédex, « nom » classe de A à Z, « attaque » place les plus forts en premier.

> 🤔 Remarque : après un tri, les étoiles jaunes sont perdues, puisque les cartes sont recréées. Le bonus règle ce problème.

## Étape 6 : la page d'un Pokémon

Dans la boucle forEach pour créer une carte par pokémon, il faut rajouter un lien vers une page unique pour chaque pokémon. Celle-ci est générée grâce à son id

```js
`<a href="pokemon.html?id=${pokemon.id}">

    </a>
`;
```

Quand tu cliques sur une carte, tu arrives sur `pokemon.html?id=25`. Le code de `pokemon.js` lit déjà cet `id` dans l'adresse, récupère le Pokémon et appelle `afficherPokemon(pokemon)`.

À toi d'écrire cette fonction, dans le même esprit que l'étape 2 :

```
<h1>nom</h1>
<div class="detail">
    <img class="detail-image" …>
    <div class="detail-info">
        <p>Numéro, types, attaque, capacité, taille, poids…</p>
    </div>
</div>
```

Le conteneur est `<main id="pokemon-detail">`.

✅ **Résultat attendu** : le nom, l'image, le numéro, les types, l'attaque, la capacité, la taille et le poids du Pokémon cliqué.

---

## 🌟 Bonus

### Garder les favoris après un rechargement (localStorage)

Le `localStorage` garde des données dans le navigateur, mais seulement sous forme de **texte**. `storageFunctions.js` contient deux fonctions toutes prêtes : `getFavorites()` et `saveFavorites(tableau)`.

1. Dans `index.html`, ajoute avant `script.js` : `<script src="storageFunctions.js" defer></script>`
2. Dans la fonction `afficherPokemons`, pour chaque carte, le bouton devient :

```js
let classeFavori = '';
if (getFavorites().includes(pokemon.id)) {
    classeFavori = 'is-favorite';
}
// puis dans le template :
// <button class="favorite-btn ${classeFavori}" data-id="${pokemon.id}">★</button>
```

3. Dans le clic de l'étape 4, après le `toggle` :

```js
// 1. Quel Pokémon a été cliqué ? (dataset.id est du texte, on le convertit en nombre)
const idPokemon = Number(bouton.dataset.id);

// 2. On récupère la liste actuelle des favoris
let favoris = getFavorites();


if (favoris.includes(idPokemon)) {
  const position = favoris.indexOf(idPokemon); // où se trouve-t-il dans le tableau ?
  favoris.splice(position, 1); // on retire 1 élément à cette position
} else {
    favoris.push(idPokemon);
}

// 4. On sauvegarde la nouvelle liste
saveFavorites(favoris);
```

✅ Recharge la page et fais un tri : tes étoiles jaunes sont toujours là.

### Voir uniquement les favoris

Ajoute deux boutons dans la même `<div class="sort-buttons">` de `index.html`. Le bouton « Voir tous » est caché au départ grâce à l'attribut `hidden` :

```html
<button id="voir-favoris">Voir les favoris</button>
<button id="voir-tous" hidden>Voir tous</button>
```

Au clic sur « Voir les favoris », garde seulement les Pokémon dont l'id est dans `getFavorites()` avec `filter`, puis affiche-les avec `afficherPokemons`. « Voir tous » revient à la liste complète : c'est comme cliquer sur « Trier par id ». Son affichage/masquage est géré par le bloc « Montrer quel bouton est sélectionné » ci-dessous.

```js

const boutonFavoris = document.getElementById('voir-favoris');


boutonFavoris.addEventListener('click', function() {
    const favoris = getFavorites();
    const pokemonsFavoris = pokemons.filter((pokemon) => favoris.includes(pokemon.id));
    afficherPokemons(pokemonsFavoris);

    // Si la liste est vide, on affiche un message
    if (pokemonsFavoris.length === 0) {
        pokedex.innerHTML = '<li class="empty-message">Aucun favori pour le moment</li>';
    }
});

// On sélectionne le bouton Voir tous
const boutonVoirTous = document.getElementById('voir-tous');

boutonVoirTous.addEventListener('click', function() {
    // lors du clic sur le bouton Voir Tous, on déclenche le clic sur le bouton tri-id
    document.getElementById('tri-id').click();
});
```

### Montrer quel bouton est sélectionné

`style.css` contient déjà une classe `active` (fond sombre). Dans `index.html`, mets `class="active"` sur le bouton « Trier par id ». Puis, à la fin de `script.js`, colle ce bloc : au clic, on retire `active` de tous les boutons, puis on l'ajoute au bouton cliqué. Il n'y a rien à ajouter dans les clics de tri.

```js

const boutons = document.querySelectorAll('.sort-buttons button:not(#voir-tous)');

boutons.forEach((bouton) => {
    bouton.addEventListener('click', () => {
        boutons.forEach((b) => b.classList.remove('active'));
        bouton.classList.add('active');

        // "Voir tous" n'est visible que si "Voir les favoris" est sélectionné
        if (bouton.id === 'voir-favoris') {
            boutonVoirTous.hidden = false;   // on affiche "Voir tous"
        } else {
            boutonVoirTous.hidden = true;    // on le cache
        }
    });
});
```

### SUPER-BONUS (facultatif) - Rechercher un Pokémon par son nom

Dans `index.html`, ajoute au-dessus de la liste :

```html
<div class="filters">
    <input type="text" id="recherche" placeholder="Rechercher…">
</div>
```

```js
document.getElementById('recherche').addEventListener('input', (event) => {
    const texte = event.target.value.toLowerCase();
    afficherPokemons(pokemons.filter((p) => p.name.includes(texte)));
});
```

### SUPER-BONUS (facultatif) - Filtrer par type

Ajoute dans `.filters` un `<select id="filtre-type">` avec une option « Tous » (`value=""`) et quelques types (`fire`, `water`, `grass`…), puis écoute l'événement `change`. La méthode `filter` et `types.includes(...)` font le travail.

### Aller plus loin

Afficher les statistiques du Pokémon sur sa page, changer les couleurs de `style.css`, ou ajouter un bouton favori sur la page détail.

## Ressources (MDN)

- [fetch](https://developer.mozilla.org/fr/docs/Web/API/Fetch_API/Using_Fetch)
- [forEach](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
- [sort](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
- [addEventListener](https://developer.mozilla.org/fr/docs/Web/API/EventTarget/addEventListener)
- [URLSearchParams](https://developer.mozilla.org/fr/docs/Web/API/URLSearchParams)
