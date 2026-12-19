import { useEffect, useState } from "react";

export function useFetch(initialValue, fetchFn, fetchFnArgs = []) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(false);
  const [fetchedData, setFetchedData] = useState(initialValue);

  useEffect(() => {
    async function fetchData() {
      setStatus('loading');

      try {
        const data = fetchFnArgs !== null ? await fetchFn(...fetchFnArgs) : await fetchFn();
 
        setFetchedData(data);
        setStatus('succeeded');
      }
      catch (err) {
        setError({ message: err.message || 'Failed to fetch data.' });
        setStatus('failed');
      }
    }

    fetchData();
  }, [fetchFn, ...fetchFnArgs]);

  return { status, error, fetchedData, setFetchedData }
}