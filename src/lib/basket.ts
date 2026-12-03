import { useCallback, useSyncExternalStore } from "react";

/** Quote basket: packages picked on /catalogue, carried to /quote within the browser tab. */
const KEY = "ziegtech.basket";
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || "[]");
    cache = Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable-keep in memory */
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const empty: string[] = [];

export function useBasket() {
  const basket = useSyncExternalStore(subscribe, read, () => empty);
  const toggle = useCallback((name: string) => {
    const cur = read();
    write(cur.includes(name) ? cur.filter((n) => n !== name) : [...cur, name]);
  }, []);
  const clear = useCallback(() => write([]), []);
  return { basket, toggle, clear };
}
