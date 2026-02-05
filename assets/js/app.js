import { getGithubUser } from './modules/github-api.js';
import { renderCard, renderError, renderLoading, renderRecent } from './modules/ui.js';
// Importamos el array y la función desde el nuevo archivo
import { recentSearches, addRecentSearch } from './modules/storage.js';


const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-btn');
const recentList = document.querySelector('.recentList');

renderRecent(recentSearches);

// Extraemos la lógica de búsqueda a una función reutilizable
const handleSearch = async (username) => {
    // const username = searchInput.value;
    if (!username) return; // Evitamos búsquedas vacías

    searchButton.disabled = true;
    recentList.style.pointerEvents = 'none';
    renderLoading();

    setTimeout(async () => {
        const userData = await getGithubUser(username);

        if (userData) {
            addRecentSearch(userData); // Guardamos solo si la búsqueda fue exitosa
            renderCard(userData);
            renderRecent(recentSearches);
        } else {
            renderError();
        }
        searchButton.disabled = false;
        recentList.style.pointerEvents = '';
    }, 1500);
};

searchButton.addEventListener('click', () => {
    handleSearch(searchInput.value);
});

// Agregamos el evento para detectar la tecla Enter
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleSearch(searchInput.value);
    }
});

// Evento para volver a buscar un usuario desde el historial
recentList.addEventListener('click', async (e) => {
    // Buscamos el elemento li más cercano (por si el click fue en la imagen o texto)
    const li = e.target.closest('.recentUser');

    if (li) {
        const username = li.dataset.username;
        searchInput.value = username; // Feedback visual en el input

        handleSearch(username);
    }
});