import type { GameModeId } from "../types/ev";

interface GameModeBarProps {
  mode: GameModeId;
  onChange: (mode: GameModeId) => void;
}

const OPTIONS: { id: GameModeId; label: string; hint: string }[] = [
  {
    id: "firered_leafgreen",
    label: "FR/LG など（標準510）",
    hint: "手動カウント向け",
  },
  {
    id: "scarlet_violet",
    label: "SV 予備（同じ上限で運用）",
    hint: "将来ルール分岐用の枠",
  },
];

export function GameModeBar({ mode, onChange }: GameModeBarProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-600">
          ゲームモード（拡張用）
        </span>
        <select
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-base text-slate-900 outline-none ring-blue-500/30 focus:ring-4"
          value={mode}
          onChange={(e) => onChange(e.target.value as GameModeId)}
        >
          {OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
      <p className="mt-2 text-xs text-slate-500">
        {OPTIONS.find((o) => o.id === mode)?.hint}
      </p>
    </div>
  );
}
