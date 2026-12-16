"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Keep a filter value in the URL query string (?key=value) so filtered views
 * can be shared, survive reloads, and are preserved by the language switcher.
 * Uses history.replaceState to avoid re-rendering the server page on each keystroke.
 */
export function useQueryState(key: string, initial = ""): [string, (value: string) => void] {
  const [value, setValue] = useState(initial);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get(key);
    if (fromUrl !== null) setValue(fromUrl);
  }, [key]);

  const update = useCallback(
    (next: string) => {
      setValue(next);
      const params = new URLSearchParams(window.location.search);
      if (next) params.set(key, next);
      else params.delete(key);
      const qs = params.toString();
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
    },
    [key],
  );

  return [value, update];
}
