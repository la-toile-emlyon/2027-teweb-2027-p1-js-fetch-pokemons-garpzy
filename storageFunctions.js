// BONUS : deux petites fonctions pour garder les favoris dans le localStorage.
// Le localStorage ne stocke que du texte : on convertit avec JSON.stringify / JSON.parse.

// Retourne le tableau des ids favoris (ex : [1, 25, 150]), ou un tableau vide
function getFavorites() {
    return JSON.parse(localStorage.getItem('favorites')) || [];
}

// Enregistre le tableau des ids favoris
function saveFavorites(favorites) {
    localStorage.setItem('favorites', JSON.stringify(favorites));
}
