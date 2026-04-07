import { NavLink } from "react-router-dom";

const linkBase =
  "rounded-xl px-4 py-2.5 text-sm font-semibold transition sm:text-base";

export function AppNav() {
  return (
    <nav
      className="sticky top-0 z-10 border-b border-slate-200/80 bg-slate-100/95 px-3 py-3 backdrop-blur sm:px-4"
      aria-label="メイン"
    >
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:justify-start">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${linkBase} ${
              isActive
                ? "bg-white text-blue-700 shadow-sm ring-1 ring-slate-200"
                : "text-slate-600 hover:bg-white/80"
            }`
          }
        >
          努力値
        </NavLink>
        <NavLink
          to="/simple"
          className={({ isActive }) =>
            `${linkBase} ${
              isActive
                ? "bg-white text-blue-700 shadow-sm ring-1 ring-slate-200"
                : "text-slate-600 hover:bg-white/80"
            }`
          }
        >
          簡易カウンター
        </NavLink>
      </div>
    </nav>
  );
}
