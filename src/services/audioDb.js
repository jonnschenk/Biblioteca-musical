// La clave pública de prueba "2" ya no funciona; la clave gratuita actual es "123".
// https://www.theaudiodb.com/free_music_api
const API_BASE = 'https://www.theaudiodb.com/api/v1/json/123';

export const getSearchAlbumsUrl = (artist) =>
  `${API_BASE}/searchalbum.php?s=${encodeURIComponent(artist)}`;

export const getAlbumDetailUrl = (albumId) =>
  `${API_BASE}/album.php?m=${encodeURIComponent(albumId)}`;

export const getAlbumTracksUrl = (albumId) =>
  `${API_BASE}/track.php?m=${encodeURIComponent(albumId)}`;

// Convierte un álbum de la API al formato que usa la app.
// El id es el idAlbum, que es lo que necesita el endpoint de detalles.
export const mapAlbumToSong = (album) => ({
  id: album.idAlbum,
  title: album.strAlbum,
  artist: album.strArtist,
  album: album.strAlbum,
  year: album.intYearReleased,
  genre: album.strGenre,
  thumbnail: album.strAlbumThumb,
});

// La API responde { album: null } cuando no encuentra nada.
export const mapSearchResponse = (data) => (data?.album ?? []).map(mapAlbumToSong);

export const formatDuration = (milliseconds) => {
  const totalSeconds = Math.round(Number(milliseconds) / 1000);
  if (!totalSeconds) return null;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
};
