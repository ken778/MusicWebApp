import { create } from "zustand";
import type { Track } from "./usePlayerStore";

export type Playlist = {
  id: string;
  name: string;
  description?: string;
  tracks: Track[];
};

type PlaylistsState = {
  playlists: Playlist[];
  createPlaylist: (name: string, description?: string) => void;
  addTrackToPlaylist: (playlistId: string, track: Track) => void;
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => void;
};

const STORAGE_KEY = "for-you-playlists-v1";

const loadInitial = (): Playlist[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Playlist[];
  } catch {
    return [];
  }
};

const persist = (playlists: Playlist[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists));
  } catch {
    // ignore
  }
};

export const usePlaylistsStore = create<PlaylistsState>((set, get) => ({
  playlists: loadInitial(),
  createPlaylist: (name, description) =>
    set((state) => {
      const playlist: Playlist = {
        id: crypto.randomUUID(),
        name,
        description,
        tracks: []
      };
      const playlists = [...state.playlists, playlist];
      persist(playlists);
      return { playlists };
    }),
  addTrackToPlaylist: (playlistId, track) =>
    set((state) => {
      const playlists = state.playlists.map((p) =>
        p.id === playlistId && !p.tracks.some((t) => t.id === track.id)
          ? { ...p, tracks: [...p.tracks, track] }
          : p
      );
      persist(playlists);
      return { playlists };
    }),
  removeTrackFromPlaylist: (playlistId, trackId) =>
    set((state) => {
      const playlists = state.playlists.map((p) =>
        p.id === playlistId
          ? { ...p, tracks: p.tracks.filter((t) => t.id !== trackId) }
          : p
      );
      persist(playlists);
      return { playlists };
    })
}));

