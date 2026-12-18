# Biblioteca musical

Aplicación en React para buscar música en [The Audio DB](https://www.theaudiodb.com/) y armar una biblioteca personal. Proyecto académico construido por etapas.

🔗 Demo: [https://jonnschenk.github.io/Biblioteca-musical/](https://jonnschenk.github.io/Biblioteca-musical/)

## Etapas

- [x] **Etapa 1 — Componentes de clase:** `Header` y `Song` como componentes de clase con props y ciclo de vida (`componentDidMount`).
- [x] **Etapa 2 — Componentes funcionales y hooks:** refactor a componentes funcionales, estado con `useState`, efectos con `useEffect`, lista de resultados de búsqueda y biblioteca personal con datos ficticios.
- [x] **Etapa 3 — API y rutas:** búsqueda real con The Audio DB mediante el custom hook `useFetch`, navegación con React Router (`/` y `/song/:id`), renderizado condicional de carga, error y reintento, y página de detalles.

## Funcionalidades

- Búsqueda de álbumes por artista con un formulario controlado (clic en "Buscar" o Enter).
- Resultados reales de The Audio DB con portada, artista y año.
- Mensajes de "Cargando...", error con botón "Reintentar" y búsqueda sin resultados.
- Página de detalles en `/song/:id` con artista, álbum, año, género y canciones del álbum.
- La búsqueda y la biblioteca se conservan al navegar entre páginas.
- Botón "Agregar a mi biblioteca" en cada canción; evita duplicados.
- Biblioteca personal que se actualiza en tiempo real.
- Mensaje en consola cada vez que la biblioteca cambia (`useEffect`).
- Diseño responsive con modo claro y oscuro.

## Tecnologías

- React 19 (componentes funcionales y hooks)
- React Router
- API de [The Audio DB](https://www.theaudiodb.com/free_music_api)
- Vite
- CSS por componente
- Oxlint
- GitHub Actions + GitHub Pages para el despliegue

## Instalación y uso

```bash
git clone https://github.com/jonnschenk/Biblioteca-musical.git
cd Biblioteca-musical
npm install
npm run dev       # servidor de desarrollo
npm run build     # versión de producción en dist/
npm run lint      # revisión con Oxlint
```

## Estructura

```
src/
├── App.jsx / App.css       # Estado principal (búsqueda y biblioteca) y rutas
├── main.jsx                # Punto de entrada con BrowserRouter
├── index.css               # Variables y estilos globales
├── hooks/
│   └── useFetch.js         # Petición HTTP con estados de carga, éxito y error
├── services/
│   └── audioDb.js          # URLs de The Audio DB y transformación de datos
├── pages/
│   ├── Home/               # Ruta /: búsqueda, resultados y biblioteca
│   └── SongDetail/         # Ruta /song/:id: detalles del álbum
└── components/
    ├── Header/             # Título y subtítulo
    ├── SearchBar/          # Formulario de búsqueda por artista
    ├── SearchResults/      # Resultados con renderizado condicional
    ├── StatusMessage/      # Mensajes de carga y error con reintento
    ├── Song/               # Tarjeta de canción con enlace al detalle
    └── Library/            # Biblioteca personal del usuario
```

Cada componente tiene su propia carpeta con su archivo `.jsx` y su `styles.css`.

## Notas sobre la API

- Se usan los endpoints `searchalbum.php?s=` (álbumes de un artista), `album.php?m=` (detalles de un álbum) y `track.php?m=` (canciones de un álbum).
- La clave pública de prueba `2` ya no responde; se usa la clave gratuita actual, `123`.
- Con la clave gratuita la API devuelve un número limitado de resultados (por ejemplo, un álbum por artista).
- `searchalbum.php` devuelve álbumes, así que cada resultado representa un álbum y su `idAlbum` es el id de la ruta `/song/:id`.
- En GitHub Pages, el despliegue copia `index.html` como `404.html` para que las rutas de React Router funcionen al recargar la página.

## Autor

Jonathan M. Ramírez · [GitHub](https://github.com/jonnschenk)
