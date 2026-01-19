import { FormEvent, useState } from "react";
import { usePreferencesStore, type Theme } from "../store/usePreferencesStore";

export const PersonalizePage = () => {
  const { dedicateTo, theme, customMessage, setDedicateTo, setTheme, setCustomMessage } =
    usePreferencesStore();
  const [localName, setLocalName] = useState(dedicateTo);
  const [localMessage, setLocalMessage] = useState(customMessage);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDedicateTo(localName);
    setCustomMessage(localMessage);
  };

  const themeLabel: Record<Theme, string> = {
    aurora: "Aurora (emerald / cyan)",
    sunset: "Sunset (orange / rose)",
    midnight: "Midnight (deep slate)"
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Make it feel like theirs</h2>
      <p className="text-xs text-slate-300 max-w-xl">
        Set who this space is dedicated to, choose a visual theme, and craft a
        custom welcome message that appears on the landing page.
      </p>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-4 text-xs"
      >
        <div className="space-y-1">
          <label className="font-medium text-slate-100">
            Dedicated to
          </label>
          <input
            type="text"
            placeholder="e.g. Aisha, To the one who loves late-night playlists..."
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 outline-none focus:border-emerald-400/70 text-xs"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <div className="font-medium text-slate-100">Theme</div>
          <div className="grid grid-cols-3 gap-2">
            {(["aurora", "sunset", "midnight"] as Theme[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheme(t)}
                className={`flex flex-col gap-1 px-2 py-2 rounded-xl border text-left ${
                  theme === t
                    ? "border-slate-100 bg-slate-100 text-slate-900"
                    : "border-slate-700 text-slate-200"
                }`}
              >
                <span className="text-[0.75rem] font-medium">
                  {themeLabel[t]}
                </span>
                <span className="h-5 rounded-lg bg-gradient-to-r from-emerald-400 via-sky-400 to-fuchsia-400 opacity-70" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label className="font-medium text-slate-100">
            Custom greeting
          </label>
          <textarea
            rows={4}
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 outline-none focus:border-emerald-400/70 text-xs resize-none"
            value={localMessage}
            onChange={(e) => setLocalMessage(e.target.value)}
          />
          <p className="text-[0.7rem] text-slate-400">
            This appears on the landing page as the first thing they read.
          </p>
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-full bg-slate-100 text-slate-900 font-medium"
        >
          Save personalization
        </button>
      </form>
    </div>
  );
};

