import { FormEvent, useState } from "react";
import { usePlayerStore, type Track } from "../store/usePlayerStore";
import { YouTubePlayer } from "../components/YouTubePlayer";
import { usePlaylistsStore } from "../store/usePlaylistsStore";

type YoutubeSearchItem = {
  id: { videoId: string };
  snippet: {
    title: string;
    channelTitle: string;
    thumbnails: { medium?: { url: string } };
  };
};

export const PlayerPage = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Track[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { currentTrack, queue, setTrack, setQueue, isPlaying, togglePlay, next, previous } =
    usePlayerStore();
  const { playlists, addTrackToPlaylist } = usePlaylistsStore();

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
      if (!apiKey) {
        setError("Missing YouTube API key. Add VITE_YOUTUBE_API_KEY to your env.");
        setLoading(false);
        return;
      }

      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=15&q=${encodeURIComponent(
          query
        )}&key=${apiKey}`
      );
      if (!res.ok) {
        throw new Error("YouTube API error");
      }
      const data = await res.json();
      const tracks: Track[] = (data.items as YoutubeSearchItem[]).map((item) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        artist: item.snippet.channelTitle,
        thumbnail:
          item.snippet.thumbnails.medium?.url ??
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
        source: "youtube"
      }));
      setResults(tracks);
      setQueue(tracks);
      if (!currentTrack && tracks[0]) {
        setTrack(tracks[0]);
        // Auto-start playback for first track
        setTimeout(() => togglePlay(true), 500);
      }
    } catch (err) {
      console.error(err);
      setError("Unable to search YouTube. Check your API key or network.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTrack = (track: Track) => {
    setTrack(track);
    // Ensure playback starts when track is selected
    if (!isPlaying) {
      setTimeout(() => togglePlay(true), 100);
    }
  };

  return (
    <div className="space-y-4">
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Music player</h2>
        <form
          onSubmit={handleSearch}
          className="flex gap-2 text-sm items-center"
        >
          <input
            type="text"
            placeholder="Search any song, artist, or album on YouTube Music..."
            className="flex-1 px-3 py-2 rounded-full bg-slate-900/80 border border-slate-700 text-slate-100 text-sm outline-none focus:border-emerald-400/70"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-full bg-slate-100 text-slate-900 font-medium"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>
        {error && <p className="text-xs text-rose-400">{error}</p>}
      </section>

      <section className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 items-start">
        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 flex gap-3 items-center">
            <div className="w-20 h-20 rounded-2xl bg-slate-800 overflow-hidden flex items-center justify-center">
              {currentTrack ? (
                <img
                  src={currentTrack.thumbnail}
                  alt={currentTrack.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-[0.65rem] text-slate-500 text-center px-2">
                  Nothing playing
                </span>
              )}
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-[0.25em] text-slate-400 mb-1">
                Now Playing
              </div>
              <div className="text-sm font-semibold line-clamp-2">
                {currentTrack?.title || "Search to start playing"}
              </div>
              <div className="text-xs text-slate-400">
                {currentTrack?.artist || "Artist will appear here"}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Playback</span>
              <span>{queue.length} in queue</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={previous}
                className="w-9 h-9 rounded-full border border-slate-600 flex items-center justify-center text-xs"
              >
                ◀◀
              </button>
              <button
                onClick={() => togglePlay()}
                className="w-11 h-11 rounded-full bg-slate-100 text-slate-900 flex items-center justify-center text-xs font-semibold"
              >
                {isPlaying ? "Pause" : "Play"}
              </button>
              <button
                onClick={next}
                className="w-9 h-9 rounded-full border border-slate-600 flex items-center justify-center text-xs"
              >
                ▶▶
              </button>
            </div>
          </div>

          <YouTubePlayer />
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3 space-y-3 max-h-[26rem] overflow-y-auto">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>Results & queue</span>
            <span>Tap to play • Long press to add to playlist</span>
          </div>
          {results.length === 0 && (
            <p className="text-xs text-slate-500 px-1">
              Search for any track, artist, or album to start building a queue.
            </p>
          )}
          {results.map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => handleSelectTrack(track)}
              className={`w-full flex items-center gap-3 px-2 py-2 rounded-xl text-left text-xs hover:bg-slate-900/80 ${
                currentTrack?.id === track.id ? "bg-slate-900 border border-slate-600" : ""
              }`}
            >
              <img
                src={track.thumbnail}
                alt={track.title}
                className="w-10 h-10 rounded-lg object-cover"
              />
              <div className="flex-1">
                <div className="font-medium text-[0.8rem] line-clamp-1">
                  {track.title}
                </div>
                <div className="text-[0.7rem] text-slate-400 line-clamp-1">
                  {track.artist}
                </div>
              </div>
              {playlists.length > 0 && (
                <div className="flex flex-col gap-1">
                  {playlists.slice(0, 2).map((pl) => (
                    <button
                      key={pl.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addTrackToPlaylist(pl.id, track);
                      }}
                      className="px-2 py-1 rounded-full border border-slate-600 text-[0.65rem] text-slate-200 hover:bg-slate-800"
                    >
                      + {pl.name}
                    </button>
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

