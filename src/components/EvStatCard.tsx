import {
  maxAddDeltaForStat,
} from "../domain/evCalculations";
import {
  MAX_EV_PER_STAT,
  MAX_EV_TOTAL,
} from "../domain/evConstants";
import { STAT_LABEL_JA } from "../lib/statLabels";
import type { EVStats, StatKey } from "../types/ev";

interface EvStatCardProps {
  stat: StatKey;
  ev: EVStats;
  onAdjust: (stat: StatKey, delta: number) => void;
}

const btnClass =
  "min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm transition active:scale-[0.98] disabled:cursor-not-allowed disabled:border-slate-100 disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none";

export function EvStatCard({ stat, ev, onAdjust }: EvStatCardProps) {
  const value = ev[stat];
  const pct = Math.min(100, (value / MAX_EV_PER_STAT) * 100);
  const atCap = value >= MAX_EV_PER_STAT;
  const add1 = maxAddDeltaForStat(ev, stat, 1) >= 1;
  const add10 = maxAddDeltaForStat(ev, stat, 10) >= 1;
  const canSub1 = value >= 1;
  const canSub10 = value >= 10;

  return (
    <article
      className={`rounded-2xl border p-4 shadow-sm transition-colors sm:p-5 ${
        atCap
          ? "border-emerald-200 bg-emerald-50/60"
          : "border-slate-200/80 bg-white"
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-800">
            {STAT_LABEL_JA[stat]}
          </h3>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {value}
            <span className="text-base font-normal text-slate-400">
              {" "}
              / {MAX_EV_PER_STAT}
            </span>
          </p>
        </div>
        {atCap ? (
          <span className="shrink-0 rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
            252
          </span>
        ) : null}
      </div>

      <div
        className="mb-4 h-2 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={MAX_EV_PER_STAT}
      >
        <div
          className={`h-full rounded-full transition-all ${
            atCap ? "bg-emerald-500" : "bg-indigo-500"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button
          type="button"
          className={btnClass}
          disabled={!add10}
          onClick={() => onAdjust(stat, 10)}
          aria-label={`${STAT_LABEL_JA[stat]} 努力値を10増やす`}
        >
          ＋10
        </button>
        <button
          type="button"
          className={btnClass}
          disabled={!add1}
          onClick={() => onAdjust(stat, 1)}
          aria-label={`${STAT_LABEL_JA[stat]} 努力値を1増やす`}
        >
          ＋1
        </button>
        <button
          type="button"
          className={btnClass}
          disabled={!canSub1}
          onClick={() => onAdjust(stat, -1)}
          aria-label={`${STAT_LABEL_JA[stat]} 努力値を1減らす`}
        >
          −1
        </button>
        <button
          type="button"
          className={btnClass}
          disabled={!canSub10}
          onClick={() => onAdjust(stat, -10)}
          aria-label={`${STAT_LABEL_JA[stat]} 努力値を10減らす`}
        >
          −10
        </button>
      </div>

      {!add1 && value < MAX_EV_PER_STAT ? (
        <p className="mt-2 text-xs text-amber-700">
          合計 {MAX_EV_TOTAL} の余裕がないため加算できません
        </p>
      ) : null}
    </article>
  );
}
