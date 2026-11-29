import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, Music, X } from "lucide-react";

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
  const [isMuted, setIsMuted] = useState(true); // Start muted for autoplay
  const [showWelcome, setShowWelcome] = useState(false);
  const audioRef = useRef(null);
  const progressRef = useRef(null);
  const playAttemptedRef = useRef(false);

  // Show welcome modal on first visit (once per session)
  useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem("helena-son-welcome");
    if (!hasSeenWelcome && autoPlay) {
      setShowWelcome(true);
      sessionStorage.setItem("helena-son-welcome", "true");
    }
  }, [autoPlay]);

  const tryPlay = useCallback((muted = true) => {
    const audio = audioRef.current;
    if (!audio || playAttemptedRef.current) return;
    
    audio.muted = muted;
    audio.volume = muted ? 0 : volume;
    
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setIsMuted(muted);
          playAttemptedRef.current = true;
        })
        .catch(() => {
          // Autoplay blocked even with mute - will try on interaction
        });
    }
  }, [volume]);

  // Try muted autoplay immediately on mount
  useEffect(() => {
    if (!autoPlay) return;
    const timer = setTimeout(() => tryPlay(true), 100); // Small delay for DOM ready
    return () => clearTimeout(timer);
  }, [autoPlay, tryPlay]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setIsLoaded(true);
    };
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => setIsPlaying(false);
    const handleError = (e) => console.error("Audio error:", e);

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, []);

  // Sync volume/mute state to audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = isMuted ? 0 : volume;
      audio.muted = isMuted;
    }
  }, [volume, isMuted]);

  // Unmute on first user interaction (pointerdown is most reliable)
  useEffect(() => {
    if (!isMuted) return; // Already unmuted

    const handleInteraction = () => {
      const audio = audioRef.current;
      if (audio) {
        audio.muted = false;
        audio.volume = volume;
        setIsMuted(false);
      }
      // Remove all listeners
      document.removeEventListener("pointerdown", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
    };

    // pointerdown catches click, touch, pen - more reliable than scroll
    document.addEventListener("pointerdown", handleInteraction, { once: true, passive: true });
    document.addEventListener("keydown", handleInteraction, { once: true, passive: true });
    document.addEventListener("touchstart", handleInteraction, { once: true, passive: true });

    return () => {
      document.removeEventListener("pointerdown", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
    };
  }, [isMuted, volume]);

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

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const newMuted = !isMuted;
    audio.muted = newMuted;
    audio.volume = newMuted ? 0 : volume;
    setIsMuted(newMuted);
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
    if (audioRef.current && !isMuted) {
      audioRef.current.volume = vol;
    }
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
        className={`audio-toggle ${isPlaying ? "playing" : ""} ${isMuted ? "muted" : ""}`}
        onClick={() => setShowPlayer(!showPlayer)}
        aria-label={showPlayer ? "Close player" : "Open player"}
        title={showPlayer ? "Close player" : `Play: ${title}`}
      >
        <Music size={24} />
        {(isPlaying || isMuted) && <span className="toggle-pulse" />}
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
                  <button 
                    className="mute-btn"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={handleVolumeChange}
                    aria-label="Volume"
                    disabled={isMuted}
                  />
                </div>
              </div>
              
              {isMuted && <p className="player-status">Click anywhere to enable sound</p>}
            </div>
          </div>
        </div>
      )}

      {/* Welcome modal - shows once per session */}
      {showWelcome && (
        <div className="welcome-overlay" onClick={() => setShowWelcome(false)}>
          <div className="welcome-modal" onClick={(e) => e.stopPropagation()}>
            <div className="welcome-content">
              <img src={cover} alt={title} className="welcome-cover" />
              <h3>Welcome to HELENA'S SON</h3>
              <p>Press play to start the music experience</p>
              <button 
                className="welcome-btn"
                onClick={() => {
                  setShowWelcome(false);
                  // Try to play with sound (user gesture = allowed)
                  const audio = audioRef.current;
                  if (audio) {
                    audio.muted = false;
                    audio.volume = volume;
                    audio.play().then(() => {
                      setIsPlaying(true);
                      setIsMuted(false);
                      playAttemptedRef.current = true;
                    }).catch(() => {});
                  }
                }}
              >
                <Play size={20} /> Enable Sound & Play
              </button>
              <button className="welcome-skip" onClick={() => setShowWelcome(false)}>
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}