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
        const data = await fetchFn(controller.signal, ...fetchFnArgs,);
        if (ignore) return;

        setFetchedData(prevData => {
          const value = saveOnlyThis !== false ? data[saveOnlyThis] : data;

          if (setToPrev === false) return value;
          if (setToPrev === 'object') {
            return saveOnlyThis !== false
              ? { ...prevData, [saveOnlyThis]: value }  
              : { ...prevData, ...value };              
          }

          return arrayNeedsDestruction ? [...prevData, ...value] : [...prevData, value];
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