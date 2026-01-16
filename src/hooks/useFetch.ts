import { useState, useCallback } from "react";

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  fn: (...args: unknown[]) => Promise<void>;
}

const useFetch = <T>(
  cb: (options: Record<string, unknown>, ...args: unknown[]) => Promise<T>,
  options: Record<string, unknown> = {}
): UseFetchResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const fn = useCallback(async (...args: unknown[]) => {
    setLoading(true);
    setError(null);
    try {
      const response = await cb(options, ...args);
      setData(response);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [cb, options]);

  return { data, loading, error, fn };
};

export default useFetch;
