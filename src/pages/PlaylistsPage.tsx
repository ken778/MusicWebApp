import { FormEvent, useState } from "react";
import { usePlaylistsStore } from "../store/usePlaylistsStore";
import { usePlayerStore } from "../store/usePlayerStore";

export const PlaylistsPage = () => {
  const { playlists, createPlaylist, removeTrackFromPlaylist } =
    usePlaylistsStore();
  const { setTrack, setQueue } = usePlayerStore();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createPlaylist(name, description);
    setName("");
    setDescription("");
  };

  const handlePlayPlaylist = (id: string) => {
    const playlist = playlists.find((p) => p.id === id);
    if (!playlist || playlist.tracks.length === 0) return;
    setQueue(playlist.tracks);
    setTrack(playlist.tracks[0]);
  };

  return (
    <div className="space-y-4">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold">Playlists</h2>
        <p className="text-xs text-slate-300 max-w-xl">
          Curate playlists that feel like letters. Start with local playlists;
          later, you can sync with Spotify or YouTube Music using their APIs.
        </p>
      </header>

      <section className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4">
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-3 text-xs"
        >
          <div className="font-medium text-slate-100">Create a playlist</div>
          <div className="space-y-1">
            <label>Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 outline-none focus:border-emerald-400/70 text-xs"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Late night drives, Study focus, Our songs..."
            />
          </div>
          <div className="space-y-1">
            <label>Description (optional)</label>
            <textarea
              rows={3}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 outline-none focus:border-emerald-400/70 text-xs resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What does this playlist feel like? A season, a memory, a place..."
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-full bg-slate-100 text-slate-900 font-medium"
          >
            Save playlist
          </button>
          <p className="text-[0.7rem] text-slate-400">
            Tracks can be added from the Player page via the &ldquo;+ playlist&rdquo;
            buttons next to search results.
          </p>
        </form>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 space-y-3 text-xs max-h-[26rem] overflow-y-auto">
          <div className="flex items-center justify-between text-slate-400 px-1">
            <span>Your playlists</span>
            <span>{playlists.length} total</span>
          </div>
          {playlists.length === 0 && (
            <p className="text-slate-500 px-1">
              No playlists yet. Create one on the left and add songs from the
              Player page.
            </p>
          )}
          {playlists.map((pl) => (
            <div
              key={pl.id}
              className="border border-slate-800 rounded-xl p-3 space-y-2 bg-slate-950/70"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-100 text-[0.8rem]">
                    {pl.name}
                  </div>
                  {pl.description && (
                    <div className="text-[0.7rem] text-slate-400 line-clamp-2">
                      {pl.description}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handlePlayPlaylist(pl.id)}
                  className="px-3 py-1 rounded-full bg-slate-100 text-slate-900 text-[0.7rem] font-medium"
                >
                  Play
                </button>
              </div>
              <div className="space-y-1">
                {pl.tracks.length === 0 && (
                  <p className="text-[0.7rem] text-slate-500">
                    No tracks yet. Add from search results.
                  </p>
                )}
                {pl.tracks.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center gap-2 text-[0.7rem]"
                  >
                    <img
                      src={t.thumbnail}
                      alt={t.title}
                      className="w-7 h-7 rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <div className="line-clamp-1">{t.title}</div>
                      <div className="text-slate-400 line-clamp-1">
                        {t.artist}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeTrackFromPlaylist(pl.id, t.id)}
                      className="text-slate-400 hover:text-rose-400"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

