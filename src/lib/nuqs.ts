// Minimal nuqs-compatible query-state shim for staging UI.
// Two usages in the corpus: tab state on user-profile and user-settings.
// Replace with router-native search params when those pages get real state.
import { useCallback, useSyncExternalStore } from "react";

const CHANGE_EVENT = "dal:locationchange";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getSearch() {
  return window.location.search;
}

export const parseAsString = {
  withDefault(defaultValue: string) {
    const parser: {
      defaultValue: string;
      parse: (v: string | null) => string;
      withOptions: (opts: Record<string, unknown>) => typeof parser;
    } = {
      defaultValue,
      parse: (v: string | null) => v ?? defaultValue,
      // Options like history/shallow are no-ops in the shim.
      withOptions: () => parser,
    };
    return parser;
  },
};

export function useQueryState(
  key: string,
  options: { defaultValue: string; parse?: (v: string | null) => string } = {
    defaultValue: "",
  },
) {
  const search = useSyncExternalStore(subscribe, getSearch);
  const value = options.parse
    ? options.parse(new URLSearchParams(search).get(key))
    : (new URLSearchParams(search).get(key) ?? options.defaultValue);

  const setValue = useCallback(
    (next: string | null) => {
      const params = new URLSearchParams(window.location.search);
      if (next === null || next === options.defaultValue) params.delete(key);
      else params.set(key, next);
      const qs = params.toString();
      window.history.replaceState(
        null,
        "",
        window.location.pathname + (qs ? `?${qs}` : "") + window.location.hash,
      );
      window.dispatchEvent(new Event(CHANGE_EVENT));
    },
    [key, options.defaultValue],
  );

  return [value, setValue] as const;
}
