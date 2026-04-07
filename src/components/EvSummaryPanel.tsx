import {
  getRemainingTotal,
  getTotalEv,
} from "../domain/evCalculations";
import {
  MAX_EV_PER_STAT,
  MAX_EV_TOTAL,
} from "../domain/evConstants";
import type { EVStats } from "../types/ev";

interface EvSummaryPanelProps {
  ev: EVStats;
}

export function EvSummaryPanel({ ev }: EvSummaryPanelProps) {
  const total = getTotalEv(ev);
  const remaining = getRemainingTotal(ev);
  const totalPct = Math.min(100, (total / MAX_EV_TOTAL) * 100);
  const isTotalMax = total >= MAX_EV_TOTAL;
  const isLowRemaining = !isTotalMax && remaining <= 20 && remaining > 0;

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-slate-600">合計努力値</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {total}
            <span className="text-lg font-normal text-slate-400">
              {" "}
              / {MAX_EV_TOTAL}
            </span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-600">残り振れる</p>
          <p
            className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
              isLowRemaining ? "text-amber-600" : "text-slate-900"
            }`}
          >
            {remaining}
          </p>
        </div>
      </div>

      <div
        className="h-3 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={total}
        aria-valuemin={0}
        aria-valuemax={MAX_EV_TOTAL}
      >
        <div
          className={`h-full rounded-full transition-all ${
            isTotalMax
              ? "bg-emerald-500"
              : isLowRemaining
                ? "bg-amber-500"
                : "bg-blue-500"
          }`}
          style={{ width: `${totalPct}%` }}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {isTotalMax ? (
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
            合計510到達
          </span>
        ) : null}
        {isLowRemaining ? (
          <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
            残りわずか（{remaining}）
          </span>
        ) : null}
        {remaining === 0 && !isTotalMax ? (
          <span className="text-xs text-slate-500">
            どこかの能力が上限のため振れません
          </span>
        ) : null}
      </div>

      <p className="text-xs text-slate-500">
        各能力 {MAX_EV_PER_STAT} まで · 他能力に振り直す場合はテンプレまたは個別に調整
      </p>
    </div>
  );
}
