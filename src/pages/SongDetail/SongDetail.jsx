import { Link, useParams } from 'react-router';
import StatusMessage from '../../components/StatusMessage/StatusMessage.jsx';
import useFetch from '../../hooks/useFetch.js';
import {
  formatDuration,
  getAlbumDetailUrl,
  getAlbumTracksUrl,
} from '../../services/audioDb.js';
import './styles.css';

function SongDetail() {
  const { id } = useParams();

  const album = useFetch(getAlbumDetailUrl(id));
  const tracks = useFetch(getAlbumTracksUrl(id));

  const renderContent = () => {
    if (album.loading) {
      return <StatusMessage message="Cargando..." />;
    }

    if (album.error) {
      return (
        <StatusMessage
          type="error"
          message="Hubo un problema al cargar los datos. Intenta nuevamente."
          onRetry={album.refetch}
        />
      );
    }

    const info = album.data?.album?.[0];
    if (!info) {
      return <StatusMessage message="No encontramos información para este elemento." />;
    }

    const trackList = tracks.data?.track ?? [];

    return (
      <article className="song-detail__card">
        {info.strAlbumThumb && (
          <img
            className="song-detail__cover"
            src={`${info.strAlbumThumb}/medium`}
            alt={`Portada de ${info.strAlbum}`}
          />
        )}

        <div className="song-detail__info">
          <h2>{info.strAlbum}</h2>
          <dl className="song-detail__data">
            <dt>Artista</dt>
            <dd>{info.strArtist}</dd>
            <dt>Álbum</dt>
            <dd>{info.strAlbum}</dd>
            {info.intYearReleased && (
              <>
                <dt>Año</dt>
                <dd>{info.intYearReleased}</dd>
              </>
            )}
            {info.strGenre && (
              <>
                <dt>Género</dt>
                <dd>{info.strGenre}</dd>
              </>
            )}
          </dl>

          {info.strDescriptionES || info.strDescriptionEN ? (
            <p className="song-detail__description">
              {info.strDescriptionES || info.strDescriptionEN}
            </p>
          ) : null}

          <h3>Canciones</h3>
          {tracks.loading && <p>Cargando canciones...</p>}
          {tracks.error && (
            <StatusMessage
              type="error"
              message="No se pudieron cargar las canciones."
              onRetry={tracks.refetch}
            />
          )}
          {!tracks.loading && !tracks.error && trackList.length === 0 && (
            <p>No hay canciones registradas para este álbum.</p>
          )}
          {!tracks.loading && !tracks.error && trackList.length > 0 && (
            <ol className="song-detail__tracks">
              {trackList.map((track) => (
                <li key={track.idTrack}>
                  <span>{track.strTrack}</span>
                  <span className="song-detail__duration">
                    {formatDuration(track.intDuration)}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </article>
    );
  };

  return (
    <section className="song-detail">
      <Link to="/" className="song-detail__back">
        ← Volver a los resultados
      </Link>
      {renderContent()}
    </section>
  );
}

export default SongDetail;
