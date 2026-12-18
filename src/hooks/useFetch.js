import { useCallback, useEffect, useState } from 'react';

/**
 * Hace una petición GET a `url` y expone los estados de carga, éxito y error.
 * Si `url` es null no hace nada (útil antes de que el usuario busque).
 * `refetch` vuelve a ejecutar la misma petición (botón "Reintentar").
 */
function useFetch(url) {
  const [attempt, setAttempt] = useState(0);
  // Guardamos a qué petición pertenece la última respuesta recibida.
  const [result, setResult] = useState({ requestKey: null, data: null, error: null });

  const requestKey = url ? `${url}#${attempt}` : null;

  useEffect(() => {
    if (!url) return undefined;

    const controller = new AbortController();
    const key = `${url}#${attempt}`;

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => setResult({ requestKey: key, data, error: null }))
      .catch((error) => {
        // Si cancelamos la petición (cambió la URL o se desmontó), no es un error real.
        if (error.name === 'AbortError') return;
        setResult({ requestKey: key, data: null, error });
      });

    return () => controller.abort();
  }, [url, attempt]);

  const refetch = useCallback(() => setAttempt((n) => n + 1), []);

  // Está cargando mientras la última respuesta no corresponda a la petición actual.
  const isCurrent = requestKey !== null && result.requestKey === requestKey;
  const loading = requestKey !== null && !isCurrent;

  return {
    data: isCurrent ? result.data : null,
    loading,
    error: isCurrent ? result.error : null,
    refetch,
  };
}

export default useFetch;
