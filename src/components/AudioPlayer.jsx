import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, Music } from "lucide-react";

export default function AudioPlayer({ 
  src = "/audio/featured-track.mp3", 
  title = "Featured Track",
  artist = "HELENA'S SON",
  cover = "/images/albums/new-day-cover.webp",
  autoPlay = true 
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef(null);
  const progressRef = useRef(null);
  const playAttemptedRef = useRef(false);

  const tryPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || playAttemptedRef.current) return;
    
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          playAttemptedRef.current = true;
        })
        .catch(() => {
          // Autoplay blocked - will try on first user interaction
        });
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setIsLoaded(true);
      // Try to play once metadata loaded
      if (autoPlay) tryPlay();
    };
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => setIsPlaying(false);
    const handleError = (e) => console.error("Audio error:", e);

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);
    audio.volume = volume;

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, [autoPlay, volume, tryPlay]);

  // Play on first user interaction (click, key, touch, scroll)
  useEffect(() => {
    if (hasInteracted || playAttemptedRef.current) return;

    const handleInteraction = () => {
      setHasInteracted(true);
      tryPlay();
      // Remove listeners after first interaction
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
      document.removeEventListener("scroll", handleInteraction);
    };

    document.addEventListener("click", handleInteraction, { once: true, passive: true });
    document.addEventListener("keydown", handleInteraction, { once: true, passive: true });
    document.addEventListener("touchstart", handleInteraction, { once: true, passive: true });
    document.addEventListener("scroll", handleInteraction, { once: true, passive: true });

    return () => {
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
      document.removeEventListener("scroll", handleInteraction);
    };
  }, [hasInteracted, tryPlay]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * duration;
  };

  const handleVolumeChange = (e) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (audioRef.current) audioRef.current.volume = vol;
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  return (
    <>
      <audio ref={audioRef} src={src} preload="metadata" />

      {/* Floating toggle button */}
      <button 
        className={`audio-toggle ${isPlaying ? "playing" : ""}`}
        onClick={() => setShowPlayer(!showPlayer)}
        aria-label={showPlayer ? "Close player" : "Open player"}
        title={showPlayer ? "Close player" : `Play: ${title}`}
      >
        <Music size={24} />
        {isPlaying && <span className="toggle-pulse" />}
      </button>

      {/* Player panel */}
      {showPlayer && (
        <div className="audio-player-overlay" onClick={() => setShowPlayer(false)}>
          <div className="audio-player" onClick={(e) => e.stopPropagation()}>
            <div className="player-header">
              <div className="track-info">
                <img 
                  className="track-art" 
                  src={cover} 
                  alt={title}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div>
                  <h4>{title}</h4>
                  <p>{artist}</p>
                </div>
              </div>
              <button className="player-close" onClick={() => setShowPlayer(false)} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="player-body">
              <div className="progress-container" ref={progressRef} onClick={handleSeek}>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: duration ? `${(currentTime / duration) * 100}%` : "0%" }}
                  />
                </div>
                <div className="time-labels">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              <div className="controls">
                <button 
                  className="control-btn play-btn" 
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause size={28} /> : <Play size={28} />}
                </button>

                <div className="volume-control">
                  {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={handleVolumeChange}
                    aria-label="Volume"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}