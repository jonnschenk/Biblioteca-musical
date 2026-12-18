import Song from '../Song/Song.jsx';
import StatusMessage from '../StatusMessage/StatusMessage.jsx';
import './styles.css';

function SearchResults({ searchTerm, songs, loading, error, onRetry, library, onAddSong }) {
  const addedIds = new Set(library.map((song) => song.id));

  const renderContent = () => {
    if (!searchTerm) {
      return <StatusMessage message="Busca un artista para ver sus álbumes." />;
    }

    if (loading) {
      return <StatusMessage message="Cargando..." />;
    }

    if (error) {
      return (
        <StatusMessage
          type="error"
          message="Hubo un problema al cargar los datos. Intenta nuevamente."
          onRetry={onRetry}
        />
      );
    }

    if (songs.length === 0) {
      return <StatusMessage message={`No encontramos resultados para "${searchTerm}".`} />;
    }

    // Solo llegamos aquí cuando terminó de cargar, sin error y con datos.
    return (
      <div className="search-results__list">
        {songs.map((song) => (
          <Song
            key={song.id}
            id={song.id}
            title={song.title}
            artist={song.artist}
            album={song.album}
            year={song.year}
            thumbnail={song.thumbnail}
            onAdd={() => onAddSong(song)}
            isAdded={addedIds.has(song.id)}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="search-results" aria-labelledby="search-results-title">
      <h2 id="search-results-title">
        Resultados de búsqueda{searchTerm && `: ${searchTerm}`}
      </h2>
      {renderContent()}
    </section>
  );
}

export default SearchResults;
