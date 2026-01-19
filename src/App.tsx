import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { LandingPage } from "./pages/LandingPage";
import { PlayerPage } from "./pages/PlayerPage";
import { VisualsPage } from "./pages/VisualsPage";
import { PersonalizePage } from "./pages/PersonalizePage";
import { PlaylistsPage } from "./pages/PlaylistsPage";

const App = () => {
  if ("mediaSession" in navigator) {
    // Basic Media Session hooks; can be enhanced to show artwork and metadata
    navigator.mediaSession.setActionHandler("play", () => {
      // Will be handled via store in a real setup
    });
    navigator.mediaSession.setActionHandler("pause", () => {
      // Same as above
    });
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/player" element={<PlayerPage />} />
        <Route path="/visuals" element={<VisualsPage />} />
        <Route path="/playlists" element={<PlaylistsPage />} />
        <Route path="/personalize" element={<PersonalizePage />} />
      </Routes>
    </Layout>
  );
};

export default App;

