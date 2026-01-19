import { useEffect, useRef, useState } from "react";
import { usePlayerStore } from "../store/usePlayerStore";

declare global {
  interface Window {
    YT?: typeof YT;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiLoaded = false;
let apiReady = false;

export const YouTubePlayer = () => {
  const iframeRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YT.Player | null>(null);
  const [playerReady, setPlayerReady] = useState(false);
  const { currentTrack, isPlaying, next, togglePlay } = usePlayerStore();

  // Load YouTube IFrame API
  useEffect(() => {
    if (apiLoaded) return;
    
    // Check if API is already loaded
    if (window.YT && window.YT.Player) {
      apiReady = true;
      apiLoaded = true;
      return;
    }

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    
    // Set up callback before appending script
    window.onYouTubeIframeAPIReady = () => {
      apiReady = true;
      console.log("YouTube IFrame API ready");
    };
    
    document.body.appendChild(tag);
    apiLoaded = true;
  }, []);

  // Initialize player once API is ready
  useEffect(() => {
    if (!apiReady || !window.YT || !iframeRef.current || playerRef.current) return;

    console.log("Initializing YouTube player...");
    try {
      playerRef.current = new window.YT.Player(iframeRef.current, {
        height: "0",
        width: "0",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          enablejsapi: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0
        },
        events: {
          onReady: (event) => {
            console.log("YouTube player ready");
            setPlayerReady(true);
            // Unmute the player (YouTube may mute by default)
            try {
              event.target.unMute();
              console.log("Player unmuted");
            } catch (e) {
              console.warn("Could not unmute:", e);
            }
            if (currentTrack) {
              event.target.loadVideoById(currentTrack.id);
            }
          },
          onStateChange: (event) => {
            const state = event.data;
            if (state === window.YT.PlayerState.ENDED) {
              console.log("Video ended, playing next");
              next();
            } else if (state === window.YT.PlayerState.PLAYING) {
              console.log("Video playing");
              togglePlay(true);
            } else if (state === window.YT.PlayerState.PAUSED) {
              console.log("Video paused");
              togglePlay(false);
            } else if (state === window.YT.PlayerState.BUFFERING) {
              console.log("Video buffering");
            }
          },
          onError: (event) => {
            console.error("YouTube player error:", event.data);
          }
        }
      });
    } catch (error) {
      console.error("Failed to create YouTube player:", error);
    }
  }, [apiReady, currentTrack, next, togglePlay]);

  // Load video when track changes
  useEffect(() => {
    const player = playerRef.current;
    if (!player || !playerReady || !currentTrack) return;
    
    console.log("Loading video:", currentTrack.id, currentTrack.title);
    try {
      player.loadVideoById(currentTrack.id);
      // Auto-play when track changes
      setTimeout(() => {
        if (isPlaying) {
          player.playVideo();
        }
      }, 500);
    } catch (error) {
      console.error("Failed to load video:", error);
    }
  }, [currentTrack, playerReady]);

  // Control playback based on isPlaying state
  useEffect(() => {
    const player = playerRef.current;
    if (!player || !playerReady) return;

    try {
      if (isPlaying) {
        console.log("Playing video");
        // Ensure player is unmuted before playing
        player.unMute();
        player.playVideo().catch((err: any) => {
          console.error("Play failed:", err);
          // If play fails, try again after a short delay
          setTimeout(() => {
            try {
              player.unMute();
              player.playVideo();
            } catch (e) {
              console.error("Retry play failed:", e);
            }
          }, 500);
        });
      } else {
        console.log("Pausing video");
        player.pauseVideo();
      }
    } catch (error) {
      console.error("Failed to control playback:", error);
    }
  }, [isPlaying, playerReady]);

  return (
    <div 
      ref={iframeRef} 
      style={{ display: "none" }}
      aria-hidden="true"
    />
  );
};

