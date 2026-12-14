// =====================================================
//  CODE FOURNI : tu n'as pas besoin de le modifier
// =====================================================

// Tableau qui stockera les 151 premiers Pokémon (rempli après le fetch)
let pokemons;
// Tableau des IDs des Pokémon mis en favoris (persisté via localStorage)
let favPokemons = [];

// On crée 151 requêtes fetch en parallèle (une par Pokémon)
const requetes = [];
for (let i = 1; i <= 151; i++) {
  requetes.push(
    fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => res.json()),
  );
}

// Quand les 151 réponses sont arrivées, on transforme les données brutes
// en objets simplifiés avec seulement les champs qu'on veut afficher
Promise.all(requetes).then((resultats) => {
  pokemons = resultats.map((data) => ({
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name).join(", "),
    attack: data.stats[1].base_stat, // puissance d'attaque
    ability: data.abilities[0].ability.name, // nom de la capacité
    height: data.height / 10, // en mètres
    weight: data.weight / 10, // en kilogrammes
  }));

  // Une fois les données prêtes, on affiche la liste
  afficherPokemons(pokemons);
});

// =====================================================
//  À TOI DE JOUER (suis les étapes du README)
// =====================================================

// Cette fonction est appelée à chaque fois qu'on veut (re)dessiner la liste
// des Pokémon sur la page (au chargement, après un tri, après un filtre favoris)
function afficherPokemons(pokemons) {

  // Récupère le conteneur <ul> dans le HTML
  let pokedex = document.getElementById("pokedex")

  // On vide le conteneur avant de re-ajouter les cartes,
  // sinon les cartes s'empilent à chaque appel
  pokedex.innerHTML = "";

  // Pour chaque Pokémon, on construit une carte HTML et on l'ajoute au conteneur
  pokemons.forEach(pokemon => {

    // Si ce Pokémon est dans la liste des favoris, on lui ajoute la classe
    // "is-favorite" pour que l'étoile soit colorée
    let classeFavori = '';
    if (getFavorites().includes(pokemon.id)) {
        classeFavori = 'is-favorite';
    }

    // Template de la carte :
    // - data-id sur le bouton pour récupérer l'id du Pokémon au clic
    // - le lien <a> pointe vers la page détail du Pokémon
    let pokeCard = `  <li class="card">
                          <button class="favorite-btn ${classeFavori}" data-id="${pokemon.id}">★</button>
                          <a href="pokemon.html?id=${pokemon.id}">
                          <p>#${pokemon.id}</p>
                          <p class="card-title">${pokemon.name}</p>
                          <img class="card-image" src="${pokemon.image}" alt="">
                          <p class="empty-message">${pokemon.types}</p>
                          <p class="empty-message">attack : ${pokemon.attack}</p>
                          <p class="empty-message">capacity : ${pokemon.ability}</p>
                        </a>
                      </li>`
    // "beforeend" = on insère à la fin du conteneur (dans l'ordre du tableau)
    pokedex.insertAdjacentHTML("beforeend", pokeCard);

  });

  // Une fois les cartes dans le DOM, on active les clics sur les étoiles
  activerFavoris()
}

// ÉTAPE 4 : clic sur l'étoile
// Récupère tous les boutons "favorite-btn" et leur attache un listener
function activerFavoris() {
  let favBtns = Array.from(document.getElementsByClassName("favorite-btn"));
  favBtns.forEach(favBtn => {

    favBtn.addEventListener("click", function(){
      // On bascule la classe CSS (l'étoile change de couleur)
      favBtn.classList.toggle("is-favorite");

      // On récupère l'id du Pokémon depuis l'attribut data-id du bouton
      const idPokemon = Number(favBtn.dataset.id);

      // On récupère la liste des favoris depuis localStorage
      let favoris = getFavorites();

      // Si le Pokémon est déjà en favori → on le retire
      // Sinon → on l'ajoute
      if (favoris.includes(idPokemon)) {
        const position = favoris.indexOf(idPokemon); // où se trouve-t-il dans le tableau ?
        favoris.splice(position, 1); // on retire 1 élément à cette position
      } else {
          favoris.push(idPokemon);
      }

      // On sauvegarde la liste mise à jour dans localStorage
      saveFavorites(favoris);
    })
  });
}

// ÉTAPE 5 : tri
// On récupère les boutons de tri depuis le HTML
let triId = document.getElementById("tri-id");
let triNom = document.getElementById("tri-nom");
let triAttaque = document.getElementById("tri-attaque");
let triFav = document.getElementById("tri-fav");
let boutonVoirTous = document.getElementById('voir-tous');

// Tous les boutons qu'on veut "reset" (enlever la classe active)
let triBtns = [triId, triNom, triAttaque, triFav, boutonVoirTous]

// Enlève la classe "active" de tous les boutons de tri,
// et gère la visibilité du bouton "Voir tous"
function resetActive() {
  triBtns.forEach(triBtn => {

    // On enlève la classe "active" si elle est présente
    if(triBtn.classList.contains('active')){
      triBtn.classList.remove('active');
    }

    // Le bouton "Voir tous" n'est visible que si "Voir les favoris" est actif
    if (triFav.classList.contains('active')) {
      boutonVoirTous.hidden = false;  // tri-fav est actif → on affiche "Voir tous"
    } else {
      boutonVoirTous.hidden = true;   // tri-fav n'est pas actif → on cache "Voir tous"
    }
  })
}

// Tri par nom (A → Z)
triNom.addEventListener("click", function(){
  resetActive();
  pokemons.sort((a, b) => a.name.localeCompare(b.name));
  triNom.classList.add("active");
  afficherPokemons(pokemons);
})

// Tri par attaque (du plus fort au plus faible)
triAttaque.addEventListener("click", function(){
  resetActive();
  pokemons.sort((a, b) => b.attack - a.attack);
  triAttaque.classList.add("active");
  afficherPokemons(pokemons);
})

// Tri par id (du plus grand au plus petit)
triId.addEventListener("click", function(){
  resetActive();
  pokemons.sort((a, b) => b.id - a.id);
  triId.classList.add("active");
  afficherPokemons(pokemons);
})

// Filtre "Favoris" : on ne garde que les Pokémon dont l'id est dans la liste des favoris
triFav.addEventListener('click', function() {
  resetActive();
  const favoris = getFavorites();
  const pokemonsFavoris = pokemons.filter((pokemon) => favoris.includes(pokemon.id));
  afficherPokemons(pokemonsFavoris);
  triFav.classList.add("active");
  // On ré-affiche le bouton "Voir tous" (resetActive l'a caché car triFav
  // n'avait pas encore la classe "active" au moment du reset)
  boutonVoirTous.hidden = false;

  // Si aucun favori, on affiche un message
  if (pokemonsFavoris.length === 0) {
      pokedex.innerHTML = '<li class="empty-message">Aucun favori pour le moment</li>';
  }
});

// "Voir tous" : on simule un clic sur le bouton "tri-id"
// pour revenir à l'affichage de tous les Pokémon triés par id
boutonVoirTous.addEventListener('click', function() {
  document.getElementById('tri-id').click();
});