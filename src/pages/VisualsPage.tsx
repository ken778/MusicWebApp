import { useState } from "react";
import { VisualSlideshow, type ImageSourceMode } from "../components/VisualSlideshow";
import { usePlayerStore } from "../store/usePlayerStore";

export const VisualsPage = () => {
  const [mode, setMode] = useState<ImageSourceMode>("user");
  const [userImages, setUserImages] = useState<string[]>([]);
  const { currentTrack } = usePlayerStore();

  const handleUpload = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (typeof e.target?.result === "string") {
          setUserImages((prev) => [...prev, e.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <div className="space-y-4">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Visual gallery</h2>
          <p className="text-xs text-slate-300 max-w-md">
            A full-screen slideshow that follows the music. Use your own photos,
            artist art, or mood-based imagery to tell a story with each song.
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <button
            onClick={() => setMode("user")}
            className={`px-3 py-1 rounded-full border ${
              mode === "user"
                ? "bg-slate-100 text-slate-900 border-slate-100"
                : "border-slate-600 text-slate-200"
            }`}
          >
            Personal photos
          </button>
          <button
            onClick={() => setMode("artist")}
            className={`px-3 py-1 rounded-full border ${
              mode === "artist"
                ? "bg-slate-100 text-slate-900 border-slate-100"
                : "border-slate-600 text-slate-200"
            }`}
          >
            Artist / album
          </button>
          <button
            onClick={() => setMode("mood")}
            className={`px-3 py-1 rounded-full border ${
              mode === "mood"
                ? "bg-slate-100 text-slate-900 border-slate-100"
                : "border-slate-600 text-slate-200"
            }`}
          >
            Mood-based
          </button>
        </div>
      </header>

      <VisualSlideshow mode={mode} userImages={userImages} />

      <section className="grid md:grid-cols-2 gap-4 text-xs">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 space-y-2">
          <div className="font-semibold text-slate-100">Personal gallery</div>
          <p className="text-slate-300">
            Upload photos that matter to you – trips, moments, screenshots,
            notes. They will be prioritized in the slideshow when &ldquo;Personal
            photos&rdquo; is selected.
          </p>
          <label className="inline-flex items-center gap-2 mt-2">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-900 cursor-pointer">
              Upload photos
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleUpload(e.target.files)}
            />
          </label>
          {userImages.length > 0 && (
            <p className="text-[0.7rem] text-slate-400 mt-1">
              {userImages.length} photo{userImages.length > 1 ? "s" : ""} in
              your gallery.
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 space-y-2">
          <div className="font-semibold text-slate-100">Now playing context</div>
          {currentTrack ? (
            <>
              <p className="text-slate-300">
                Visuals adapt to <span className="font-medium">{currentTrack.title}</span> –
                blending channel art, album-style imagery, and ambient scenes that
                echo the song&apos;s mood.
              </p>
              <p className="text-[0.7rem] text-slate-400">
                For deeper sync like beat detection and lyric-based imagery, you
                can connect a backend later (e.g. audio analysis or lyrics APIs).
              </p>
            </>
          ) : (
            <p className="text-slate-300">
              Start playing a song to let the visuals follow the music. You can
              still explore the gallery and upload photos now.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

