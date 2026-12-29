import { useEffect, useState } from "react";

export function useFetch(initialValue, fetchFn, fetchFnArgs = [], setToPrev = false, saveOnlyThis = false, arrayNeedsDestruction = false) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(false);
  const [fetchedData, setFetchedData] = useState(initialValue);

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;

    async function fetchData() {
      setStatus('loading');

      try {
        const data = await fetchFn(...fetchFnArgs, controller.signal);
        if (ignore) return;

        setFetchedData(prevData => {
          if (saveOnlyThis !== false) {
            if (setToPrev === false) return data[saveOnlyThis];  
            
            return setToPrev === 'object' ? {...prevData, saveOnlyThis: data[saveOnlyThis]} : arrayNeedsDestruction ? [...prevData, ...data[saveOnlyThis]] : [...prevData, data[saveOnlyThis]];
          }

          if (setToPrev === false) return data;

          return setToPrev === 'object' ? {...prevData, data} : arrayNeedsDestruction ? [...prevData, ...data] : [...prevData, data];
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
    return () => { 
      ignore = true;
      controller.abort();
    }
  }, [fetchFn, ...fetchFnArgs]);

  return { status, error, fetchedData, setFetchedData }
}