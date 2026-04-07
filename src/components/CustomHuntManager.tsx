import { useState } from "react";
import type { HuntPreset, StatKey } from "../types/ev";
import { STAT_KEYS } from "../types/ev";
import { STAT_LABEL_JA } from "../lib/statLabels";
import { SectionCard } from "./SectionCard";

interface CustomHuntManagerProps {
  presets: HuntPreset[];
  onAdd: (preset: HuntPreset) => void;
  onUpdate: (preset: HuntPreset) => void;
  onDelete: (id: string) => void;
}

function newPresetId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `custom-${crypto.randomUUID()}`;
  }
  return `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-base text-slate-900 outline-none ring-blue-500/30 focus:ring-4";

const primaryBtn =
  "w-full rounded-2xl bg-slate-800 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-slate-900 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-400";

export function CustomHuntManager({
  presets,
  onAdd,
  onUpdate,
  onDelete,
}: CustomHuntManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [stat, setStat] = useState<StatKey>("speed");
  const [amountStr, setAmountStr] = useState("1");

  const amount = Math.max(1, Math.min(252, Number.parseInt(amountStr, 10) || 1));

  const startEdit = (p: HuntPreset) => {
    setEditingId(p.id);
    setName(p.name);
    setStat(p.stat);
    setAmountStr(String(p.amount));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setName("");
    setStat("speed");
    setAmountStr("1");
  };

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;

    if (editingId) {
      onUpdate({
        id: editingId,
        name: trimmed,
        stat,
        amount,
      });
      cancelEdit();
      return;
    }

    onAdd({
      id: newPresetId(),
      name: trimmed,
      stat,
      amount,
    });
    setName("");
    setAmountStr("1");
  };

  return (
    <SectionCard
      title="カスタム狩り対象"
      description="名前・上昇能力・1匹あたりの努力値を登録できます。"
    >
      <div className="space-y-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-600">
            名前
          </span>
          <input
            className={fieldClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例: ビードル"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-600">
            上昇する能力
          </span>
          <select
            className={fieldClass}
            value={stat}
            onChange={(e) => setStat(e.target.value as StatKey)}
          >
            {STAT_KEYS.map((k) => (
              <option key={k} value={k}>
                {STAT_LABEL_JA[k]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-600">
            1匹あたりの加算（1〜252）
          </span>
          <input
            type="number"
            min={1}
            max={252}
            className={fieldClass}
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
          />
        </label>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button type="button" className={primaryBtn} onClick={handleSubmit}>
            {editingId ? "更新する" : "追加する"}
          </button>
          {editingId ? (
            <button
              type="button"
              className="rounded-2xl border border-slate-200 bg-white py-3.5 text-base font-semibold text-slate-800 shadow-sm sm:w-40"
              onClick={cancelEdit}
            >
              キャンセル
            </button>
          ) : null}
        </div>
      </div>

      {presets.length > 0 ? (
        <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5">
          {presets.map((p) => (
            <li
              key={p.id}
              className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-slate-900">{p.name}</p>
                <p className="text-sm text-slate-600">
                  {STAT_LABEL_JA[p.stat]} ＋{p.amount}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800"
                  onClick={() => startEdit(p)}
                >
                  編集
                </button>
                <button
                  type="button"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-800"
                  onClick={() => {
                    if (window.confirm(`「${p.name}」を削除しますか？`)) {
                      onDelete(p.id);
                      if (editingId === p.id) cancelEdit();
                    }
                  }}
                >
                  削除
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </SectionCard>
  );
}
