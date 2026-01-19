import { create } from "zustand";

export type Theme = "aurora" | "sunset" | "midnight";

type PreferencesState = {
  dedicateTo: string;
  theme: Theme;
  customMessage: string;
  setDedicateTo: (name: string) => void;
  setTheme: (theme: Theme) => void;
  setCustomMessage: (msg: string) => void;
};

export const usePreferencesStore = create<PreferencesState>((set) => ({
  dedicateTo: "Someone Special",
  theme: "aurora",
  customMessage: "This space is just for you. Press play and let the visuals tell our story.",
  setDedicateTo: (name) => set({ dedicateTo: name }),
  setTheme: (theme) => set({ theme }),
  setCustomMessage: (msg) => set({ customMessage: msg })
}));

