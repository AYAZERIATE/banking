import { useEffect, useState } from "react";

export default function useApiData(loader) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        setLoading(true);
        setError("");
        const result = await loader();
        if (!cancelled) setData(result);
      } catch (err) {
        const msg =
          err?.response?.data?.message ||
          err?.response?.data?.errors?.[0] ||
          err?.message ||
          "API error";
        if (!cancelled) setError(msg);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [loader]);


  return { data, loading, error };
}


