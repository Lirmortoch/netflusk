import { useEffect, useState } from "react";

export function useFetch(initialValue, fetchFn, fetchFnArgs = [], setToPrev = false) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(false);
  const [fetchedData, setFetchedData] = useState(initialValue);

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      setStatus('loading');

      try {
        const data = fetchFnArgs !== null ? await fetchFn(...fetchFnArgs) : await fetchFn();
        if (ignore) return;

        setFetchedData(prevData => {
          if (setToPrev === false) return data;

          return setToPrev === 'object' ? {...prevData, data} : [...prevData, data];
        });
        setStatus('succeeded');
      }
      catch (err) {
        if (ignore) return;
        setError({ message: err.message || 'Failed to fetch data.' });
        setStatus('failed');
      }
    }

    fetchData();
    return () => { ignore = true }
  }, [fetchFn, ...fetchFnArgs]);

  return { status, error, fetchedData, setFetchedData }
}