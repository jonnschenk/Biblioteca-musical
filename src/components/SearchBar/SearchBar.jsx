import { useState } from 'react';
import './styles.css';

function SearchBar({ initialValue = '', onSearch }) {
  // Formulario controlado: React es la fuente de verdad del valor del input.
  const [query, setQuery] = useState(initialValue);

  const handleSubmit = (event) => {
    event.preventDefault(); // Enter o clic en el botón disparan el submit
    const term = query.trim();
    if (term) onSearch(term);
  };

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <label htmlFor="artist-search" className="search-bar__label">
        Buscar artista
      </label>
      <input
        id="artist-search"
        type="search"
        className="search-bar__input"
        placeholder="Ej. Coldplay, Oasis, The Weeknd…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <button type="submit" className="search-bar__button" disabled={!query.trim()}>
        Buscar
      </button>
    </form>
  );
}

export default SearchBar;
