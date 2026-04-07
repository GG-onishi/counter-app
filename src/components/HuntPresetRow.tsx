import { maxAddDeltaForStat } from "../domain/evCalculations";
import { getEvCapsForMode } from "../domain/evConstants";
import { STAT_LABEL_JA } from "../lib/statLabels";
import type { HuntPreset, PersistedState } from "../types/ev";

interface HuntPresetRowProps {
  preset: HuntPreset;
  state: PersistedState;
  onKill: (id: string) => void;
  onResetCount: (id: string) => void;
}

const killBtn =
  "min-h-[44px] flex-1 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300";

const subBtn =
  "min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm active:scale-[0.98]";

export function HuntPresetRow({
  preset,
  state,
  onKill,
  onResetCount,
}: HuntPresetRowProps) {
  const caps = getEvCapsForMode(state.gameMode);
  const count = state.huntCounts[preset.id] ?? 0;
  const canKill =
    maxAddDeltaForStat(state.ev, preset.stat, preset.amount, caps) >=
    preset.amount;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-semibold text-slate-900">
          {preset.name}
        </p>
        <p className="mt-1 text-sm text-slate-600">
          {STAT_LABEL_JA[preset.stat]} ＋{preset.amount}{" "}
          <span className="text-slate-400">·</span>{" "}
          <span className="font-mono tabular-nums">倒した {count} 匹</span>
        </p>
        {!canKill ? (
          <p className="mt-1 text-xs text-amber-700">
            努力値上限のためこの分は加算できません
          </p>
        ) : null}
      </div>
      <div className="flex gap-2 sm:w-auto sm:shrink-0">
        <button
          type="button"
          className={killBtn}
          disabled={!canKill}
          onClick={() => onKill(preset.id)}
        >
          倒した
        </button>
        <button
          type="button"
          className={subBtn}
          onClick={() => onResetCount(preset.id)}
        >
          カウント消去
        </button>
      </div>
    </div>
  );
}
