import { BUILT_IN_HUNT_PRESETS } from "../domain/builtInPresets";
import {
  applyDeltaToStat,
  applySplitTemplate,
  maxAddDeltaForStat,
} from "../domain/evCalculations";
import { getEvCapsForMode } from "../domain/evConstants";
import type {
  EvTemplateKind,
  HuntPreset,
  PersistedState,
  StatKey,
} from "../types/ev";

export type EvAction =
  | { type: "SET_POKEMON_NAME"; name: string }
  | { type: "SET_GAME_MODE"; mode: PersistedState["gameMode"] }
  | { type: "ADJUST_STAT"; stat: StatKey; delta: number }
  | {
      type: "APPLY_TEMPLATE";
      kind: EvTemplateKind;
      allocation?: [StatKey, StatKey, StatKey];
    }
  | { type: "HUNT_KILL"; presetId: string }
  | { type: "RESET_HUNT_COUNT"; presetId: string }
  | { type: "ADD_CUSTOM_PRESET"; preset: HuntPreset }
  | { type: "UPDATE_CUSTOM_PRESET"; preset: HuntPreset }
  | { type: "DELETE_CUSTOM_PRESET"; id: string }
  | { type: "REPLACE"; state: PersistedState };

function templateParts(kind: EvTemplateKind): [number, number, number] | null {
  switch (kind) {
    case "split_252_252_6":
      return [252, 252, 6];
    case "split_252_252_4":
      return [252, 252, 4];
    case "split_252_128_128":
      return [252, 128, 128];
    default:
      return null;
  }
}

function allPresetIds(state: PersistedState): string[] {
  return [
    ...BUILT_IN_HUNT_PRESETS.map((p) => p.id),
    ...state.customPresets.map((p) => p.id),
  ];
}

export function evReducer(
  state: PersistedState,
  action: EvAction,
): PersistedState {
  const caps = getEvCapsForMode(state.gameMode);

  switch (action.type) {
    case "REPLACE":
      return action.state;

    case "SET_POKEMON_NAME":
      return { ...state, pokemonName: action.name };

    case "SET_GAME_MODE":
      return { ...state, gameMode: action.mode };

    case "ADJUST_STAT": {
      const next = applyDeltaToStat(state.ev, action.stat, action.delta, caps);
      return { ...state, ev: next };
    }

    case "APPLY_TEMPLATE": {
      if (action.kind === "reset_all") {
        const huntCounts = { ...state.huntCounts };
        for (const id of allPresetIds(state)) huntCounts[id] = 0;
        return {
          ...state,
          ev: {
            hp: 0,
            attack: 0,
            defense: 0,
            spAttack: 0,
            spDefense: 0,
            speed: 0,
          },
          huntCounts,
        };
      }
      if (!action.allocation) return state;
      const parts = templateParts(action.kind);
      if (!parts) return state;
      const ev = applySplitTemplate(state.ev, action.allocation, parts);
      return { ...state, ev };
    }

    case "HUNT_KILL": {
      const preset =
        BUILT_IN_HUNT_PRESETS.find((p) => p.id === action.presetId) ??
        state.customPresets.find((p) => p.id === action.presetId);
      if (!preset) return state;
      const addable = maxAddDeltaForStat(
        state.ev,
        preset.stat,
        preset.amount,
        caps,
      );
      if (addable < preset.amount) return state;
      const ev = applyDeltaToStat(state.ev, preset.stat, preset.amount, caps);
      const huntCounts = {
        ...state.huntCounts,
        [preset.id]: (state.huntCounts[preset.id] ?? 0) + 1,
      };
      return { ...state, ev, huntCounts };
    }

    case "RESET_HUNT_COUNT": {
      const huntCounts = { ...state.huntCounts, [action.presetId]: 0 };
      return { ...state, huntCounts };
    }

    case "ADD_CUSTOM_PRESET": {
      const huntCounts = {
        ...state.huntCounts,
        [action.preset.id]: state.huntCounts[action.preset.id] ?? 0,
      };
      return {
        ...state,
        customPresets: [...state.customPresets, action.preset],
        huntCounts,
      };
    }

    case "UPDATE_CUSTOM_PRESET": {
      const customPresets = state.customPresets.map((p) =>
        p.id === action.preset.id ? action.preset : p,
      );
      return { ...state, customPresets };
    }

    case "DELETE_CUSTOM_PRESET": {
      const customPresets = state.customPresets.filter(
        (p) => p.id !== action.id,
      );
      const { [action.id]: _removed, ...huntCounts } = state.huntCounts;
      return { ...state, customPresets, huntCounts };
    }

    default:
      return state;
  }
}
