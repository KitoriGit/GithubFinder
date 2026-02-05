// 1. Exportamos el array directamente.
// Al usar 'export', este array se vuelve accesible para otros archivos.
export const recentSearches = JSON.parse(localStorage.getItem('users')) || [];

// 2. También podemos exportar funciones que manipulen ese objeto/array.
export const addRecentSearch = (user) => {
    const { userName } = user;

    // Usamos .some() para comparar por propiedad (valor) en lugar de referencia de objeto
    if (recentSearches.some(existingUser => existingUser.userName === userName)) return;

    while (recentSearches.length >= 3) {
        recentSearches.shift();
    }
    recentSearches.push(user);
    localStorage.setItem('users', JSON.stringify(recentSearches));
};