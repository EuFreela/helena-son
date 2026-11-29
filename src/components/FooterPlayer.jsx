import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, Music, X } from "lucide-react";

export default function FooterPlayer({ 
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
  const [isMuted, setIsMuted] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const audioRef = useRef(null);
  const progressRef = useRef(null);
  const playAttemptedRef = useRef(false);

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
          setShowPlayer(true);
          playAttemptedRef.current = true;
        })
        .catch(() => {});
    }
  }, [volume]);

  // Try muted autoplay on mount
  useEffect(() => {
    if (!autoPlay) return;
    const timer = setTimeout(() => tryPlay(true), 100);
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

  // Sync volume/mute
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = isMuted ? 0 : volume;
      audio.muted = isMuted;
    }
  }, [volume, isMuted]);

  // Unmute on first interaction
  useEffect(() => {
    if (!isMuted) return;

    const handleInteraction = () => {
      const audio = audioRef.current;
      if (audio) {
        audio.muted = false;
        audio.volume = volume;
        setIsMuted(false);
      }
      document.removeEventListener("pointerdown", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
    };

    document.addEventListener("pointerdown", handleInteraction, { once: true, passive: true });
    document.addEventListener("keydown", handleInteraction, { once: true, passive: true });
    document.addEventListener("touchstart", handleInteraction, { once: true, passive: true });

    return () => {
      document.removeEventListener("pointerdown", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
    };
  }, [isMuted, volume]);

  // Show welcome modal on EVERY page load
  useEffect(() => {
    if (autoPlay) {
      setShowWelcome(true);
    }
  }, [autoPlay]);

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

  // Don't render anything until welcome is dismissed
  if (showWelcome) {
    return (
      <>
        <audio ref={audioRef} src={src} preload="metadata" />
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
                  setShowPlayer(true);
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
              <button className="welcome-skip" onClick={() => {
                setShowWelcome(false);
                setShowPlayer(true);
                tryPlay(true);
              }}>
                Maybe later
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Don't show player until music starts
  if (!showPlayer) {
    return <audio ref={audioRef} src={src} preload="metadata" />;
  }

  return (
    <>
      <audio ref={audioRef} src={src} preload="metadata" />
      
      {/* Fixed Footer Player */}
      <footer className="footer-player">
        <div className="footer-player-inner">
          {/* Cover */}
          <div className="fp-cover">
            <img 
              src={cover} 
              alt={title}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

          {/* Track Info */}
          <div className="fp-info">
            <h4 className="fp-title">{title}</h4>
            <p className="fp-artist">{artist}</p>
          </div>

          {/* Progress */}
          <div className="fp-progress" ref={progressRef} onClick={handleSeek}>
            <div className="fp-progress-bar">
              <div 
                className="fp-progress-fill" 
                style={{ width: duration ? `${(currentTime / duration) * 100}%` : "0%" }}
              />
            </div>
            <div className="fp-time">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="fp-controls">
            <button 
              className="fp-btn fp-play-btn" 
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={22} /> : <Play size={22} />}
            </button>

            <div className="fp-volume">
              <button 
                className="fp-mute-btn"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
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
        </div>
      </footer>
    </>
  );
}