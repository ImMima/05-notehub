import { useState, useEffect } from "react";

function useDebounce<T>(value: T, delay: number): T {
  const [debauncedValue, setDebaucedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebaucedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debauncedValue;
}

export default useDebounce;
