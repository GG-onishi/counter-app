import type { SimpleCounterPersisted } from "../types/simpleCounter";

export const SIMPLE_COUNTER_STORAGE_KEY = "poke-simple-counter:v1";

export function loadSimpleCounters(): SimpleCounterPersisted | null {
  try {
    const raw = localStorage.getItem(SIMPLE_COUNTER_STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as SimpleCounterPersisted;
    if (data?.version !== 1 || !Array.isArray(data.rows)) return null;
    return data;
  } catch {
    return null;
  }
}

export function saveSimpleCounters(state: SimpleCounterPersisted): void {
  try {
    localStorage.setItem(SIMPLE_COUNTER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}
