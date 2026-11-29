import { createContext, useContext } from "react";
import FooterPlayer from "../components/FooterPlayer";

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  return (
    <AudioContext.Provider value={null}>
      <div className="app-wrapper">
        {children}
        <FooterPlayer 
          src="/audio/featured-track.wav"
          title="Ain't a Rotten Heart"
          artist="HELENA'S SON"
          cover="/images/albums/new-day-cover.webp"
          autoPlay={true}
        />
      </div>
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return context;
}