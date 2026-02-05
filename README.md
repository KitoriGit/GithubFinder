# Buscador de Perfiles GitHub

Este proyecto es una Single Page Application (SPA) diseñada para buscar y visualizar perfiles de usuarios de GitHub.

## Arquitectura de Archivos

El proyecto sigue una estructura modular y escalable, separando claramente las responsabilidades (Separation of Concerns).

```text
github-profile-searcher/
│
├── .vscode/
│   └── settings.json         # Configuración para compilación automática de SASS
│
├── assets/
│   ├── css/
│   │   └── main.css          # CSS generado automáticamente (No editar)
│   │
│   ├── media/                # Imágenes, iconos y recursos estáticos
│   │
│   ├── js/
│   │   ├── modules/          # Lógica modularizada
│   │   │   ├── github-api.js # Conexión con la API de GitHub
│   │   │   └── ui.js         # Manipulación del DOM y renderizado
│   │   └── app.js            # Punto de entrada JS (Orquestador)
│   │
│   └── scss/
│       ├── base/             # Configuraciones globales
│       │   ├── _reset.scss   # Normalización
│       │   └── _vars.scss    # Variables (colores, fuentes)
│       │
│       ├── components/       # Estilos por componente
│       │   ├── _search.scss  # Buscador
│       │   ├── _card.scss    # Tarjeta de perfil
│       │   └── _error.scss   # Mensajes de error
│       │
│       └── main.scss         # Archivo principal SASS
│
├── index.html                # Estructura HTML principal
└── README.md                 # Documentación
```

## Detalles de la Estructura

### 1. Raíz (`/`)

- **index.html**: Esqueleto de la aplicación.
- **.vscode/settings.json**: Configuración clave para el entorno de desarrollo. Define cómo la extensión _Live Sass Compiler_ transforma `main.scss` en `main.css`.

### 2. Estilos (`assets/scss/`)

Utilizamos SASS para potenciar CSS.

- **Modularización**: Separación en `base` (configuraciones globales) y `components` (elementos visuales).
- **Partials**: Los archivos que inician con `_` no se compilan solos, sino que son importados por `main.scss`.
- **Compilación**: El archivo `main.scss` unifica todo y genera el archivo final en `assets/css/main.css`.

### 3. JavaScript (`assets/js/`)

Uso de **ES Modules** nativos.

- **app.js**: Cerebro de la aplicación. Importa los módulos y maneja el flujo principal.
- **modules/github-api.js**: Encargado exclusivamente de la comunicación con la API (fetch).
- **modules/ui.js**: Encargado de pintar la interfaz y manejar el DOM.
