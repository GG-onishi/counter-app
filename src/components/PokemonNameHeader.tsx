interface PokemonNameHeaderProps {
  value: string;
  onChange: (name: string) => void;
}

export function PokemonNameHeader({ value, onChange }: PokemonNameHeaderProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-600">
          育成中のポケモン
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="例: リザードン、ゲンガー"
          autoComplete="off"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none ring-blue-500/30 transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4"
        />
      </label>
    </div>
  );
}
