import { useMemo, useState } from "react";
import type { EvTemplateKind, StatKey } from "../types/ev";
import { STAT_KEYS } from "../types/ev";
import { STAT_LABEL_JA } from "../lib/statLabels";
import { canApplyTemplateAllocation } from "../domain/evCalculations";
import { SectionCard } from "./SectionCard";

interface TemplateSectionProps {
  onApply: (
    kind: EvTemplateKind,
    allocation: [StatKey, StatKey, StatKey] | undefined,
  ) => void;
}

const SPLIT_KINDS: EvTemplateKind[] = [
  "split_252_252_6",
  "split_252_252_4",
  "split_252_128_128",
];

function kindLabel(kind: EvTemplateKind): string {
  switch (kind) {
    case "split_252_252_6":
      return "252 / 252 / 6";
    case "split_252_252_4":
      return "252 / 252 / 4";
    case "split_252_128_128":
      return "252 / 128 / 128";
    default:
      return "";
  }
}

function slotLabels(kind: EvTemplateKind): [string, string, string] {
  switch (kind) {
    case "split_252_252_6":
      return ["252 を振る能力", "252 を振る能力", "6 を振る能力"];
    case "split_252_252_4":
      return ["252 を振る能力", "252 を振る能力", "4 を振る能力"];
    case "split_252_128_128":
      return ["252 を振る能力", "128 を振る能力", "128 を振る能力"];
    default:
      return ["", "", ""];
  }
}

const tplBtnClass =
  "rounded-xl border border-slate-200 bg-white px-3 py-3 text-left text-sm font-semibold text-slate-800 shadow-sm transition active:scale-[0.98]";

export function TemplateSection({ onApply }: TemplateSectionProps) {
  const [activeKind, setActiveKind] = useState<EvTemplateKind | null>(
    "split_252_252_6",
  );
  const [slots, setSlots] = useState<[StatKey, StatKey, StatKey]>([
    "spAttack",
    "speed",
    "hp",
  ]);

  const labels = useMemo((): [string, string, string] => {
    if (!activeKind || activeKind === "reset_all") return ["", "", ""];
    return slotLabels(activeKind);
  }, [activeKind]);

  const uniqueOk =
    activeKind && activeKind !== "reset_all"
      ? canApplyTemplateAllocation(slots, 3)
      : false;

  const handleApplySplit = () => {
    if (!activeKind || activeKind === "reset_all") return;
    if (!uniqueOk) return;
    onApply(activeKind, slots);
  };

  const handleResetAll = () => {
    if (
      !window.confirm(
        "努力値と狩りカウンターをすべてリセットします。よろしいですか？",
      )
    ) {
      return;
    }
    onApply("reset_all", undefined);
  };

  return (
    <SectionCard
      title="テンプレ適用"
      description="配分したい能力を選んでから適用してください。テンプレは現在の努力値を上書きします。"
    >
      <div className="grid gap-2 sm:grid-cols-3">
        {SPLIT_KINDS.map((k) => (
          <button
            key={k}
            type="button"
            className={`${tplBtnClass} ${
              activeKind === k
                ? "border-blue-400 bg-blue-50 ring-2 ring-blue-200"
                : ""
            }`}
            onClick={() => setActiveKind(k)}
          >
            {kindLabel(k)}
          </button>
        ))}
      </div>

      {activeKind && activeKind !== "reset_all" ? (
        <div className="mt-5 space-y-3">
          {labels.map((label, idx) => (
            <label key={idx} className="block">
              <span className="mb-1 block text-sm font-medium text-slate-600">
                {label}
              </span>
              <select
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-base text-slate-900 outline-none ring-blue-500/30 focus:ring-4"
                value={slots[idx]}
                onChange={(e) => {
                  const v = e.target.value as StatKey;
                  const next = [...slots] as [StatKey, StatKey, StatKey];
                  next[idx] = v;
                  setSlots(next);
                }}
              >
                {STAT_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {STAT_LABEL_JA[key]}
                  </option>
                ))}
              </select>
            </label>
          ))}

          {!uniqueOk ? (
            <p className="text-sm text-amber-700">
              同じ能力が重複しています。3つそれぞれ別の能力を選んでください。
            </p>
          ) : null}

          <button
            type="button"
            className="w-full rounded-2xl bg-blue-600 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300"
            disabled={!uniqueOk}
            onClick={handleApplySplit}
          >
            この配分で適用（{kindLabel(activeKind)}）
          </button>
        </div>
      ) : null}

      <div className="mt-6 border-t border-slate-100 pt-4">
        <button
          type="button"
          className="w-full rounded-2xl border border-rose-200 bg-rose-50 py-3.5 text-base font-semibold text-rose-800 shadow-sm transition hover:bg-rose-100 active:scale-[0.99]"
          onClick={handleResetAll}
        >
          全リセット（努力値・狩りカウント）
        </button>
      </div>
    </SectionCard>
  );
}
