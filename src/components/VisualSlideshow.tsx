import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePlayerStore } from "../store/usePlayerStore";

export type ImageSourceMode = "user" | "artist" | "mood";

type VisualSlideshowProps = {
  mode: ImageSourceMode;
  intervalMs?: number;
  userImages: string[];
};

const fallbackImages = [
  "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80"
];

export const VisualSlideshow = ({
  mode,
  intervalMs = 3500,
  userImages
}: VisualSlideshowProps) => {
  const { currentTrack, isPlaying } = usePlayerStore();
  const [images, setImages] = useState<string[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const loadImages = async () => {
      if (mode === "user" && userImages.length > 0) {
        setImages(userImages);
        return;
      }

      if (mode === "artist" && currentTrack) {
        setImages([currentTrack.thumbnail, ...fallbackImages]);
        return;
      }

      // Mood-based fallback using Unsplash keywords (no API key required for simple hotlinks, but recommended to use official API in production)
      const keyword = currentTrack
        ? encodeURIComponent(`${currentTrack.title} ${currentTrack.artist}`)
        : "music vibes";
      setImages([
        `https://source.unsplash.com/1200x800/?${keyword}`,
        ...fallbackImages
      ]);
    };

    loadImages();
    setIndex(0);
  }, [mode, currentTrack, userImages]);

  useEffect(() => {
    if (!isPlaying || images.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [images, intervalMs, isPlaying]);

  if (images.length === 0) return null;

  return (
    <div className="relative w-full h-72 md:h-96 overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-900/60">
      <AnimatePresence mode="wait">
        <motion.img
          key={images[index]}
          src={images[index]}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
        <div>
          <div className="uppercase tracking-[0.25em] text-[0.6rem] text-slate-400">
            Visual Story
          </div>
          <div className="text-xs">
            {mode === "user" && "Your memories in motion"}
            {mode === "artist" && "Artist & album inspired visuals"}
            {mode === "mood" && "Mood-based images from the web"}
          </div>
        </div>
        <div className="flex gap-1">
          {images.slice(0, 5).map((_, i) => (
            <span
              key={i}
              className={`h-[3px] rounded-full transition-all ${
                i === index ? "w-5 bg-slate-100" : "w-2 bg-slate-500/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

