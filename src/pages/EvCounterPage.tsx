import { STAT_KEYS } from "../types/ev";
import type { EvTemplateKind, StatKey } from "../types/ev";
import { usePersistedEvState } from "../hooks/usePersistedEvState";
import { PokemonNameHeader } from "../components/PokemonNameHeader";
import { EvSummaryPanel } from "../components/EvSummaryPanel";
import { EvStatCard } from "../components/EvStatCard";
import { TemplateSection } from "../components/TemplateSection";
import { HuntSection } from "../components/HuntSection";
import { CustomHuntManager } from "../components/CustomHuntManager";
import { GameModeBar } from "../components/GameModeBar";

export default function EvCounterPage() {
  const [state, dispatch] = usePersistedEvState();

  return (
    <div className="mx-auto max-w-3xl px-3 py-6 pb-24 sm:px-4 sm:py-10">
      <header className="mb-6 space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          努力値カウンター
        </h1>
        <p className="text-sm text-slate-600">
          ローカル保存 · ファイアレッド等の手動カウント向け
        </p>
      </header>

      <div className="space-y-4">
        <PokemonNameHeader
          value={state.pokemonName}
          onChange={(name) =>
            dispatch({ type: "SET_POKEMON_NAME", name })
          }
        />

        <GameModeBar
          mode={state.gameMode}
          onChange={(mode) => dispatch({ type: "SET_GAME_MODE", mode })}
        />

        <EvSummaryPanel ev={state.ev} />

        <section className="space-y-3">
          <h2 className="px-1 text-lg font-semibold text-slate-800">
            能力別
          </h2>
          <div className="space-y-3">
            {STAT_KEYS.map((key) => (
              <EvStatCard
                key={key}
                stat={key}
                ev={state.ev}
                onAdjust={(stat, delta) =>
                  dispatch({ type: "ADJUST_STAT", stat, delta })
                }
              />
            ))}
          </div>
        </section>

        <TemplateSection
          onApply={(kind, allocation) => {
            const payload: {
              type: "APPLY_TEMPLATE";
              kind: EvTemplateKind;
              allocation?: [StatKey, StatKey, StatKey];
            } = { type: "APPLY_TEMPLATE", kind };
            if (allocation) payload.allocation = allocation;
            dispatch(payload);
          }}
        />

        <HuntSection
          state={state}
          onKill={(presetId) =>
            dispatch({ type: "HUNT_KILL", presetId })
          }
          onResetCount={(presetId) =>
            dispatch({ type: "RESET_HUNT_COUNT", presetId })
          }
        />

        <CustomHuntManager
          presets={state.customPresets}
          onAdd={(preset) =>
            dispatch({ type: "ADD_CUSTOM_PRESET", preset })
          }
          onUpdate={(preset) =>
            dispatch({ type: "UPDATE_CUSTOM_PRESET", preset })
          }
          onDelete={(id) =>
            dispatch({ type: "DELETE_CUSTOM_PRESET", id })
          }
        />
      </div>

      <footer className="mt-10 text-center text-xs text-slate-400">
        データはこのブラウザの LocalStorage に保存されます
      </footer>
    </div>
  );
}
