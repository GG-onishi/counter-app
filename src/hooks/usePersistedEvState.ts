import { useEffect, useReducer, type Dispatch } from "react";
import type { PersistedState } from "../types/ev";
import { loadState, saveState } from "../storage/persist";
import {
  buildDefaultPersistedState,
  normalizeLoadedState,
} from "../state/initialState";
import { evReducer, type EvAction } from "../state/evReducer";

function createInitialState(_: number): PersistedState {
  const loaded = loadState();
  return loaded ? normalizeLoadedState(loaded) : buildDefaultPersistedState();
}

export function usePersistedEvState(): [PersistedState, Dispatch<EvAction>] {
  const [state, dispatch] = useReducer(evReducer, 0, createInitialState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  return [state, dispatch];
}
