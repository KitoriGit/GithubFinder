import { GitUser } from './user.js';

export const getGithubUser = async (username) => {
    try {
        // 1. Preparamos la URL
        const url = `https://api.github.com/users/${username}`;

        // 2. Iniciamos la petición (await espera a que el servidor responda)
        const response = await fetch(url);

        // 🛑 CHECKPOINT CRÍTICO: 
        // fetch NO lanza error (catch) si es un 404 (No encontrado).
        // Tenemos que verificar manualmente la propiedad 'ok'.
        if (!response.ok) {
            // Si response.ok es false (ej: status 404), lanzamos un error manual
            throw new Error(`Error: Usuario no encontrado (Status: ${response.status})`);
        }

        // 3. Convertimos la respuesta (stream) a JSON leíble
        const data = await response.json();

        // Creamos la instancia de User con los datos necesarios
        const user = new GitUser(
            data.name || data.login,
            data.avatar_url,
            data.bio,
            data.html_url,
            data.public_repos,
            data.followers
        );

        return user;
    } catch (error) {
        // 5. Si algo falla (red o el error manual que lanzamos arriba) cae aquí
        console.error("❌ Algo salió mal:", error.message);
        return null; // Retorno explícito para indicar que no hubo datos
    }
};
