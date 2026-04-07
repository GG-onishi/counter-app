import type { PersistedState } from "../types/ev";
import { STORAGE_KEY } from "../domain/evConstants";

export function loadState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as PersistedState;
    if (data?.version !== 1) return null;
    return data;
  } catch {
    return null;
  }
}

export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ストレージ満杯などは握りつぶし（UIは継続利用）
  }
}
