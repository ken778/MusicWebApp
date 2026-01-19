import { Link } from "react-router-dom";
import { usePreferencesStore } from "../store/usePreferencesStore";
import { VisualSlideshow } from "../components/VisualSlideshow";

export const LandingPage = () => {
  const { dedicateTo, customMessage } = usePreferencesStore();

  const handleInstallPrompt = () => {
    // Browsers manage PWA prompts; this is just a hint message
    alert(
      "To install, open the browser menu and choose 'Add to Home Screen' or 'Install App'."
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="flex-1 space-y-4">
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">
            For {dedicateTo || "You"}
          </div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Your personal{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
              music & visual
            </span>{" "}
            space.
          </h1>
          <p className="text-sm text-slate-300 max-w-xl">
            {customMessage}
          </p>
          <div className="flex flex-wrap gap-3 text-xs">
            <Link
              to="/player"
              className="px-4 py-2 rounded-full bg-slate-100 text-slate-900 font-medium"
            >
              Start listening
            </Link>
            <Link
              to="/visuals"
              className="px-4 py-2 rounded-full border border-slate-500/60 text-slate-100"
            >
              Open visual gallery
            </Link>
            <button
              onClick={handleInstallPrompt}
              className="px-4 py-2 rounded-full border border-emerald-400/70 text-emerald-200/90"
            >
              How to install
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs text-slate-300 mt-4">
            <div>
              <div className="font-semibold text-slate-100 mb-1">
                Seamless discovery
              </div>
              <p>
                Search YouTube, queue songs, and build playlists that feel like
                handwritten mixtapes.
              </p>
            </div>
            <div>
              <div className="font-semibold text-slate-100 mb-1">
                Immersive visuals
              </div>
              <p>
                A living gallery of artist art, mood-based images, and your own
                photos telling the story behind each track.
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1 w-full">
          <VisualSlideshow mode="mood" userImages={[]} intervalMs={3500} />
        </div>
      </div>
    </div>
  );
};

