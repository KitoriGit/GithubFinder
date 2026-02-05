// import { GitUser } from './user.js';

const profileCard = document.getElementById('profile-card');
const recentList = document.querySelector('#recentSearches ul');

export const renderCard = (user) => {
    const { pic, userName, bio, url, repos, followers } = user;

    // Reiniciamos la animación eliminando y agregando la clase
    profileCard.classList.remove('appear');
    void profileCard.offsetWidth; // Truco: leer una propiedad de dimensión fuerza al navegador a "repintar" (Reflow)
    profileCard.classList.add('appear');

    profileCard.innerHTML = `
        <div class="profilePic">
            <img src="${pic}" class="picture" alt="Foto de perfil de ${userName}">
            <strong class="userName">${userName || 'Sin nombre de usuario disponible'}</strong>
        </div>
        <div class="description">
            <p><strong>Bio: </strong>${bio || 'Sin biografía disponible'}</p>
        </div>
        <div class="stats">
            <p><strong>Seguidores: </strong>${followers}</p>
            <p><strong>Repos: </strong>${repos}</p>
        </div>
        <a href="${url}" class="btn" target="_blank">Ver perfil</a>
    `;
}

export const renderError = () => {
    profileCard.innerHTML = `
        <img src="assets/media/Esppm.png" alt="error-404">
        <div class="errorDescription">
            <h3>No hay resultados para mostrar</h3>
            <p>El usuario que busca no existe</p>
        </div>
    `;
}

export const renderRecent = (usersList) => {
    // Limpiamos la lista actual
    recentList.innerHTML = '';

    // Creamos los badges
    const html = usersList.map(user => {
        const { url, userName, pic } = user;

        // Extraemos el login (handle) de la URL para asegurar una búsqueda válida
        // Usamos filter(Boolean) para eliminar strings vacíos por si hay slash final
        const login = url ? url.split('/').filter(Boolean).pop() : userName;

        return `
        <li class="recentUser" data-username="${login}">
            <div class="picContainer">
                <img src="${pic}" alt="Foto de perfil de ${userName}">
            </div>
            <span class="userName">${userName}</span>
        </li>
        `
    }).join('');
    recentList.innerHTML = html;
}

export const renderLoading = () => {
    profileCard.innerHTML = `
        <div class="loading">
            <span class="loader">Buscando en la caja de usuarios...</span>
        </div>
    `;
}