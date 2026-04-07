import { useCallback, useEffect, useMemo, useState } from "react";
import {
  loadSimpleCounters,
  saveSimpleCounters,
} from "../storage/simpleCounterStorage";
import type {
  SimpleCounterPersisted,
  SimpleCounterRow,
} from "../types/simpleCounter";

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `sc-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalize(rows: SimpleCounterRow[]): SimpleCounterRow[] {
  return rows.map((r) => ({
    id: r.id,
    label: String(r.label ?? "").slice(0, 80),
    count: Number.isFinite(r.count) ? Math.max(0, Math.floor(r.count)) : 0,
  }));
}

function readStored(): { rows: SimpleCounterRow[]; pokemonName: string } {
  const loaded = loadSimpleCounters();
  if (!loaded) return { rows: [], pokemonName: "" };
  const name =
    typeof loaded.pokemonName === "string"
      ? loaded.pokemonName.slice(0, 80)
      : "";
  return {
    rows: normalize(loaded.rows),
    pokemonName: name,
  };
}

export function useSimpleCounters() {
  const [rows, setRows] = useState<SimpleCounterRow[]>(() => readStored().rows);
  const [pokemonName, setPokemonName] = useState(() => readStored().pokemonName);

  const persisted = useMemo(
    (): SimpleCounterPersisted => ({
      version: 1,
      rows,
      pokemonName,
    }),
    [rows, pokemonName],
  );

  useEffect(() => {
    saveSimpleCounters(persisted);
  }, [persisted]);

  const addRow = useCallback((label: string) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    setRows((prev) => [
      ...prev,
      { id: newId(), label: trimmed.slice(0, 80), count: 0 },
    ]);
  }, []);

  const adjust = useCallback((id: string, delta: number) => {
    if (delta === 0) return;
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, count: Math.max(0, r.count + delta) }
          : r,
      ),
    );
  }, []);

  const removeRow = useCallback((id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  }, []);

  return { rows, pokemonName, setPokemonName, addRow, adjust, removeRow };
}
