import { Link } from 'react-router';
import './styles.css';

function Song({ id, title, artist, album, year, thumbnail, onAdd, isAdded = false }) {
  return (
    <article className="song">
      {thumbnail && (
        <img className="song__cover" src={`${thumbnail}/small`} alt="" loading="lazy" />
      )}

      <h3 className="song__title">
        <Link to={`/song/${id}`}>{title}</Link>
      </h3>
      <p>Artista: {artist}</p>
      {album && album !== title && <p>Álbum: {album}</p>}
      {year && <p>Año: {year}</p>}

      {onAdd && (
        <button
          type="button"
          className="song__button"
          onClick={onAdd}
          disabled={isAdded}
        >
          {isAdded ? 'En tu biblioteca' : 'Agregar a mi biblioteca'}
        </button>
      )}
    </article>
  );
}

export default Song;
