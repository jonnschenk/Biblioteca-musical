import SearchBar from '../../components/SearchBar/SearchBar.jsx';
import SearchResults from '../../components/SearchResults/SearchResults.jsx';
import Library from '../../components/Library/Library.jsx';
import useFetch from '../../hooks/useFetch.js';
import { getSearchAlbumsUrl, mapSearchResponse } from '../../services/audioDb.js';
import './styles.css';

function Home({ searchTerm, onSearch, library, onAddSong }) {
  // Sin término de búsqueda pasamos null y el hook no hace ninguna petición.
  const url = searchTerm ? getSearchAlbumsUrl(searchTerm) : null;
  const { data, loading, error, refetch } = useFetch(url);
  const songs = mapSearchResponse(data);

  return (
    <>
      <SearchBar initialValue={searchTerm} onSearch={onSearch} />

      <div className="home__content">
        <SearchResults
          searchTerm={searchTerm}
          songs={songs}
          loading={loading}
          error={error}
          onRetry={refetch}
          library={library}
          onAddSong={onAddSong}
        />
        <Library songs={library} />
      </div>
    </>
  );
}

export default Home;
