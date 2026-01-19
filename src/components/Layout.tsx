import { Link, NavLink } from "react-router-dom";
import { usePreferencesStore } from "../store/usePreferencesStore";

const themeClasses: Record<string, string> = {
  aurora:
    "from-emerald-500/20 via-sky-500/10 to-fuchsia-500/20 border-emerald-500/40",
  sunset:
    "from-orange-500/20 via-rose-500/10 to-purple-500/20 border-orange-500/40",
  midnight:
    "from-slate-800/80 via-slate-900/90 to-black border-slate-600/40"
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { dedicateTo, theme } = usePreferencesStore();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <div
        className={`flex-1 bg-gradient-to-br ${themeClasses[theme]} border-b`}
      >
        <header className="backdrop-blur bg-slate-950/70 border-b border-slate-800/60 sticky top-0 z-20">
          <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between gap-3">
            <Link to="/" className="flex flex-col min-w-0">
              <span className="text-[0.6rem] sm:text-xs uppercase tracking-[0.2em] text-slate-400">
                For
              </span>
              <span className="font-semibold text-base sm:text-lg -mt-0.5 truncate">
                {dedicateTo || "You"}
              </span>
            </Link>
            <nav className="flex-1 flex justify-end">
              <div className="flex gap-2 sm:gap-3 text-[0.7rem] sm:text-xs md:text-sm overflow-x-auto no-scrollbar max-w-full">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `px-2 py-1 rounded-full whitespace-nowrap ${
                      isActive
                        ? "bg-slate-100 text-slate-900"
                        : "text-slate-300 hover:text-white"
                    }`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/player"
                  className={({ isActive }) =>
                    `px-2 py-1 rounded-full whitespace-nowrap ${
                      isActive
                        ? "bg-slate-100 text-slate-900"
                        : "text-slate-300 hover:text-white"
                    }`
                  }
                >
                  Player
                </NavLink>
                <NavLink
                  to="/visuals"
                  className={({ isActive }) =>
                    `px-2 py-1 rounded-full whitespace-nowrap ${
                      isActive
                        ? "bg-slate-100 text-slate-900"
                        : "text-slate-300 hover:text-white"
                    }`
                  }
                >
                  Visuals
                </NavLink>
                <NavLink
                  to="/playlists"
                  className={({ isActive }) =>
                    `px-2 py-1 rounded-full whitespace-nowrap ${
                      isActive
                        ? "bg-slate-100 text-slate-900"
                        : "text-slate-300 hover:text-white"
                    }`
                  }
                >
                  Playlists
                </NavLink>
                <NavLink
                  to="/personalize"
                  className={({ isActive }) =>
                    `px-2 py-1 rounded-full whitespace-nowrap ${
                      isActive
                        ? "bg-slate-100 text-slate-900"
                        : "text-slate-300 hover:text-white"
                    }`
                  }
                >
                  For You
                </NavLink>
              </div>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
          {children}
        </main>
      </div>
      <footer className="border-t border-slate-800/60 bg-slate-950/90 text-[0.65rem] sm:text-xs text-slate-500 px-3 sm:px-4 py-2 text-center">
        Made as a personal space for someone special – music, memories, and
        visuals in one place.
      </footer>
    </div>
  );
};


