import { create } from "zustand";

export type Track = {
  id: string;
  title: string;
  artist: string;
  thumbnail: string;
  source: "youtube";
};

type PlayerState = {
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  setTrack: (track: Track) => void;
  setQueue: (tracks: Track[]) => void;
  togglePlay: (playing?: boolean) => void;
  next: () => void;
  previous: () => void;
};

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  queue: [],
  isPlaying: false,
  setTrack: (track) => set({ currentTrack: track, isPlaying: true }),
  setQueue: (tracks) => set({ queue: tracks }),
  togglePlay: (playing) =>
    set((state) => ({ isPlaying: playing ?? !state.isPlaying })),
  next: () => {
    const { queue, currentTrack } = get();
    if (!currentTrack || queue.length === 0) return;
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const nextTrack = queue[(idx + 1) % queue.length];
    set({ currentTrack: nextTrack, isPlaying: true });
  },
  previous: () => {
    const { queue, currentTrack } = get();
    if (!currentTrack || queue.length === 0) return;
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const prevTrack = queue[(idx - 1 + queue.length) % queue.length];
    set({ currentTrack: prevTrack, isPlaying: true });
  }
}));

