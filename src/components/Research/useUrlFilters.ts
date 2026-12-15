"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Filter values kept in the address bar, so a filtered list can be shared and is still there after
 * opening a result and pressing Back. The page itself stays static.
 */
export function useUrlFilters<K extends string>(keys: readonly K[]) {
  const [values, setValues] = useState(() => Object.fromEntries(keys.map((k) => [k, ""])) as Record<K, string>);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (keys.some((k) => params.get(k))) {
      setValues(Object.fromEntries(keys.map((k) => [k, params.get(k) ?? ""])) as Record<K, string>);
    }
  }, [keys]);

  const update = useCallback(
    (changes: Partial<Record<K, string>>) => {
      const next = { ...values, ...changes };
      setValues(next);
      const params = new URLSearchParams();
      keys.forEach((k) => next[k].trim() && params.set(k, next[k]));
      const query = params.toString();
      window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    },
    [keys, values]
  );

  return [values, update] as const;
}

/** True when every word typed appears somewhere in the text, ignoring case and accents. */
export function matchesQuery(text: string, query: string) {
  const normalise = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
  const haystack = normalise(text);
  return normalise(query).split(/\s+/).every((word) => haystack.includes(word));
}
