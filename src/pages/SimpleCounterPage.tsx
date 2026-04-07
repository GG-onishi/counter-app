import { useMemo, useState, type FormEvent } from "react";
import { useSimpleCounters } from "../hooks/useSimpleCounters";
import { SectionCard } from "../components/SectionCard";

/** 大きな ＋ … 親幅いっぱいの正方形（aspect-square） */
const plusBtnClass =
  "touch-target flex aspect-square w-full max-w-full items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold leading-none text-white shadow-md shadow-blue-600/20 transition active:scale-[0.96] active:bg-blue-700 sm:text-3xl";

/** −1 … 下段のテキスト操作と並べる小さめボタン */
const minusOneBtnClass =
  "touch-target inline-flex min-h-[30px] min-w-[2.25rem] items-center justify-center rounded-md border border-slate-300 bg-white px-1.5 text-[11px] font-bold leading-none text-slate-800 shadow-sm transition active:bg-slate-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-300 disabled:shadow-none sm:min-h-[32px] sm:min-w-[2.5rem] sm:text-xs";

/** 削除と同サイズのテキスト操作 */
const textActionClass =
  "touch-target rounded-md py-0.5 text-[10px] font-medium underline underline-offset-2 sm:text-[11px]";

export default function SimpleCounterPage() {
  const { rows, pokemonName, setPokemonName, addRow, adjust, removeRow } =
    useSimpleCounters();
  const [draft, setDraft] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    addRow(draft);
    setDraft("");
  };

  const totalCount = useMemo(
    () => rows.reduce((sum, r) => sum + r.count, 0),
    [rows],
  );

  return (
    <div className="mx-auto max-w-3xl px-3 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] sm:px-4 sm:py-8">
      <header className="mb-3 space-y-0.5 sm:mb-4 sm:space-y-1">
        <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          簡易カウンター
        </h1>
        <p className="hidden text-xs text-slate-500 sm:block sm:text-sm">
          テキストでステータス名を追加し、プラス・マイナスで数えます（別途保存）
        </p>
      </header>

      <div className="mb-2.5 rounded-xl border border-slate-200/80 bg-white p-2 shadow-sm sm:p-2.5">
        <label className="block">
          <span className="mb-1 block text-[11px] font-medium text-slate-500 sm:text-xs">
            育成中のポケモン
          </span>
          <input
            type="text"
            value={pokemonName}
            onChange={(e) => setPokemonName(e.target.value.slice(0, 80))}
            placeholder="例: リザードン"
            autoComplete="off"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-sm text-slate-900 outline-none ring-blue-500/25 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-2 sm:text-base"
          />
        </label>
      </div>

      <SectionCard
        title="ステータスを追加"
        description="例: タマゴ歩数、残りレベル、入手数 など"
        className="!p-3 sm:!p-4"
      >
        <form
          onSubmit={onSubmit}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-stretch gap-1.5 sm:gap-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="ステータス名"
            maxLength={80}
            className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-sm text-slate-900 outline-none ring-blue-500/30 focus:border-blue-400 focus:bg-white focus:ring-2 sm:min-h-[44px] sm:flex-1 sm:px-3 sm:text-base"
            autoComplete="off"
          />
          <button
            type="submit"
            className="touch-target min-h-[44px] shrink-0 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300 sm:px-5 sm:text-base"
            disabled={!draft.trim()}
          >
            追加
          </button>
        </form>
      </SectionCard>

      <section className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
        <div className="space-y-1 px-0.5 sm:px-1">
          <h2 className="text-xs font-semibold text-slate-600 sm:text-sm">
            一覧
          </h2>
          <p className="text-[11px] text-slate-500 sm:text-xs">
            合計{" "}
            <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 sm:text-sm">
              {totalCount}
            </span>
          </p>
        </div>
        {rows.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 bg-white px-3 py-6 text-center text-xs text-slate-500 sm:text-sm">
            まだありません。上のフォームから追加してください。
          </p>
        ) : (
          <ul className="grid grid-cols-3 gap-1 sm:gap-2">
            {rows.map((row) => (
              <li
                key={row.id}
                className="flex h-full min-w-0 flex-col rounded-xl border border-slate-200/80 bg-white p-2 shadow-sm ring-1 ring-slate-900/[0.03] sm:p-2.5"
              >
                {/* 項目名だけ大きく・背景で区切って見やすく */}
                <div className="-mx-0.5 rounded-lg bg-slate-100/90 px-1.5 py-1 text-center sm:px-2 sm:py-1.5">
                  <p className="text-base font-semibold leading-snug text-slate-900 line-clamp-2 sm:text-[1.0625rem]">
                    {row.label}
                  </p>
                </div>
                <p className="mt-1 min-h-[2.6rem] text-center font-mono text-5xl font-bold tabular-nums leading-none tracking-tight text-slate-800 sm:min-h-[3.25rem] sm:text-6xl">
                  {row.count}
                </p>

                <div className="mt-auto w-full pt-1.5">
                  <button
                    type="button"
                    className={plusBtnClass}
                    onClick={() => adjust(row.id, 1)}
                    aria-label={`${row.label} を1増やす`}
                  >
                    ＋
                  </button>
                </div>

                <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-0.5 sm:gap-x-3">
                  <button
                    type="button"
                    className={minusOneBtnClass}
                    disabled={row.count <= 0}
                    onClick={() => adjust(row.id, -1)}
                    aria-label={`${row.label} を1減らす`}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    className={`${textActionClass} text-blue-600 decoration-blue-300/80 active:text-blue-800`}
                    onClick={() => adjust(row.id, 10)}
                    aria-label={`${row.label} を10増やす`}
                  >
                    ＋10
                  </button>
                  <button
                    type="button"
                    className={`${textActionClass} text-slate-600 decoration-slate-300/80 active:text-slate-900 disabled:cursor-not-allowed disabled:text-slate-300 disabled:no-underline`}
                    disabled={row.count <= 0}
                    onClick={() => adjust(row.id, -10)}
                    aria-label={`${row.label} を10減らす`}
                  >
                    −10
                  </button>
                  <button
                    type="button"
                    className={`${textActionClass} text-rose-600 decoration-rose-300/80 active:text-rose-800`}
                    onClick={() => {
                      if (
                        window.confirm(
                          `「${row.label}」を一覧から削除しますか？`,
                        )
                      ) {
                        removeRow(row.id);
                      }
                    }}
                  >
                    削除
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="mt-6 text-center text-[10px] text-slate-400 sm:mt-8 sm:text-xs">
        努力値とは別キーで LocalStorage に保存されます
      </footer>
    </div>
  );
}
