import { BUILT_IN_HUNT_PRESETS } from "../domain/builtInPresets";
import { clampEvToCaps } from "../domain/evCalculations";
import type { EVStats, GameModeId, PersistedState } from "../types/ev";

export const EMPTY_EV: EVStats = {
  hp: 0,
  attack: 0,
  defense: 0,
  spAttack: 0,
  spDefense: 0,
  speed: 0,
};

export const DEFAULT_GAME_MODE: GameModeId = "firered_leafgreen";

export function buildDefaultPersistedState(): PersistedState {
  const counts: Record<string, number> = {};
  for (const p of BUILT_IN_HUNT_PRESETS) counts[p.id] = 0;
  return {
    version: 1,
    gameMode: DEFAULT_GAME_MODE,
    pokemonName: "",
    ev: { ...EMPTY_EV },
    huntCounts: counts,
    customPresets: [],
  };
}

export function normalizeLoadedState(raw: PersistedState): PersistedState {
  const base = buildDefaultPersistedState();
  const mergedCounts = { ...base.huntCounts, ...raw.huntCounts };
  for (const p of BUILT_IN_HUNT_PRESETS) {
    if (mergedCounts[p.id] === undefined) mergedCounts[p.id] = 0;
  }
  for (const p of raw.customPresets ?? []) {
    if (mergedCounts[p.id] === undefined) mergedCounts[p.id] = 0;
  }

  return {
    version: 1,
    gameMode: raw.gameMode ?? DEFAULT_GAME_MODE,
    pokemonName: raw.pokemonName ?? "",
    ev: clampEvToCaps({ ...EMPTY_EV, ...raw.ev }),
    huntCounts: mergedCounts,
    customPresets: raw.customPresets ?? [],
  };
}
