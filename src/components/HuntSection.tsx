import { BUILT_IN_HUNT_PRESETS } from "../domain/builtInPresets";
import type { PersistedState } from "../types/ev";
import { SectionCard } from "./SectionCard";
import { HuntPresetRow } from "./HuntPresetRow";

interface HuntSectionProps {
  state: PersistedState;
  onKill: (id: string) => void;
  onResetCount: (id: string) => void;
}

export function HuntSection({ state, onKill, onResetCount }: HuntSectionProps) {
  return (
    <SectionCard
      title="狩り用カウンター"
      description="倒した数を記録しつつ、対応する努力値をまとめて加算できます。"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-700">プリセット</p>
        <div className="space-y-2">
          {BUILT_IN_HUNT_PRESETS.map((p) => (
            <HuntPresetRow
              key={p.id}
              preset={p}
              state={state}
              onKill={onKill}
              onResetCount={onResetCount}
            />
          ))}
        </div>
      </div>

      {state.customPresets.length > 0 ? (
        <div className="mt-6 space-y-2 border-t border-slate-100 pt-5">
          <p className="text-sm font-medium text-slate-700">カスタム対象</p>
          <div className="space-y-2">
            {state.customPresets.map((p) => (
              <HuntPresetRow
                key={p.id}
                preset={p}
                state={state}
                onKill={onKill}
                onResetCount={onResetCount}
              />
            ))}
          </div>
        </div>
      ) : null}
    </SectionCard>
  );
}
