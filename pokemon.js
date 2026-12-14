// =====================================================
//  CODE FOURNI : tu n'as pas besoin de le modifier
// =====================================================

// On lit l'id dans l'adresse de la page (ex : pokemon.html?id=25)
const params = new URLSearchParams(document.location.search);
const id = params.get('id');

// L'objet qui décrira le Pokémon :
// { id: 25, name: 'pikachu', image: 'https://…', types: 'electric', attack: 55, ability: 'static', height: 0.4, weight: 6 }
let pokemon;

fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then((res) => res.json())
    .then((data) => {
        pokemon = {
            id: data.id,
            name: data.name,
            image: data.sprites.other['official-artwork'].front_default,
            types: data.types.map((t) => t.type.name).join(', '),
            attack: data.stats[1].base_stat,
            ability: data.abilities[0].ability.name,
            height: data.height / 10, // en mètres
            weight: data.weight / 10  // en kilogrammes
        };

        afficherPokemon(pokemon);
    })
    .catch((erreur) => {
        // Affiche la vraie erreur dans la console (utile si ton code dans afficherPokemon plante)
        console.error(erreur);
        document.getElementById('pokemon-detail').innerHTML = '<p>Pokémon introuvable</p>';
    });

// =====================================================
//  À TOI DE JOUER
// =====================================================

function afficherPokemon(pokemon) {
    // 1. Regarde dans la console (F12) ce que contient "pokemon"
    console.log(pokemon);
    

    // 2. Récupère le conteneur
    let pokeContainer = document.getElementById("pokemon-detail");

    // 3. Écris le HTML du Pokémon dans une variable (interpolation avec ${...}) :
    //    - un <h1> avec le nom
    //    - une <img> avec la classe "detail-image"
    //    - son numéro, ses types, son attaque, sa capacité, sa taille (m) et son poids (kg) dans des <p>
    //    Astuce : mets l'image et les <p> dans <div class="detail"> et <div class="detail-info">
    //    (voir le README pour le schéma)

    let pokeDetail = `
                        <div class="detail">
                            <img class="detail-image" src="${pokemon.image}" alt="">
                            <div class="detail-info">
                                <h1>${pokemon.name}</h1>
                                <p class="empty-message">${pokemon.types}</p>
                                <p class="empty-message">attack : ${pokemon.attack}</p>
                                <p class="empty-message">capacity : ${pokemon.ability}</p>
                            </div>
                        </div>`

                        
    // 4. Ajoute ce HTML dans le conteneur avec insertAdjacentHTML
    pokeContainer.insertAdjacentHTML("afterbegin", pokeDetail)

}
