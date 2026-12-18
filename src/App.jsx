import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router';
import Header from './components/Header/Header.jsx';
import Home from './pages/Home/Home.jsx';
import SongDetail from './pages/SongDetail/SongDetail.jsx';
import './App.css';

function App() {
  // Estado principal: término de búsqueda y biblioteca.
  // Viven en App para conservarse al navegar entre páginas.
  const [searchTerm, setSearchTerm] = useState('');
  const [library, setLibrary] = useState([]);

  useEffect(() => {
    console.log('¡La aplicación se ha cargado correctamente!');
  }, []);

  useEffect(() => {
    console.log(`Biblioteca actualizada: ${library.length} canción(es)`, library);
  }, [library]);

  const handleAddSong = (song) => {
    setLibrary((prevLibrary) => {
      const alreadyAdded = prevLibrary.some((item) => item.id === song.id);
      return alreadyAdded ? prevLibrary : [...prevLibrary, song];
    });
  };

  return (
    <div className="app">
      <Header title="Biblioteca musical" subtitle="Tu música favorita en un solo lugar" />

      <main className="app__content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                searchTerm={searchTerm}
                onSearch={setSearchTerm}
                library={library}
                onAddSong={handleAddSong}
              />
            }
          />
          <Route path="/song/:id" element={<SongDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
