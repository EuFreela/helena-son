import Header from "../components/Header";
import Footer from "../components/Footer";
import AlbumCard from "../components/AlbumCard";
import { albums } from "../data/albums";
import { members } from "../data/members";
import { ArrowDown, ArrowUpRight, Disc3, Music2, X, Play, Pause, Volume2, VolumeX, LogIn, LogOut } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useSpotifyPlayer } from "../hooks/useSpotifyPlayer";

const FEATURED_TRACK_URI = "spotify:track:7jZRmgUehwKp11RzgMGjPf";

export default function Home() {
  const [showPlayer, setShowPlayer] = useState(false);
  const {
    token,
    isReady,
    currentTrack,
    isPlaying,
    volume,
    playTrack,
    togglePlay,
    setVolume,
    login,
    logout,
  } = useSpotifyPlayer();

  // Auto-play featured track when player is ready (only once)
  const hasPlayedRef = useRef(false);
  useEffect(() => {
    if (isReady && !hasPlayedRef.current) {
      hasPlayedRef.current = true;
      playTrack(FEATURED_TRACK_URI);
    }
  }, [isReady, playTrack]);

  const handleTogglePlayer = () => {
    if (!token) {
      login();
      return;
    }
    setShowPlayer(!showPlayer);
  };

  if (!token) {
    return (
      <div className="page-shell">
        <Header />
        <main>
          <section className="hero">
            <img className="hero-photo" src="/images/band/helena-son-band.webp" alt="The five members of HELENA'S SON in 1970s rock-inspired attire" />
            <div className="hero-shade" />
            <div className="hero-copy">
              <p className="eyebrow">Rock · Alternative · Grunge</p>
              <h1>HELENA'S<br /><em>SON</em></h1>
              <p className="hero-line">Music, reflection and reality.</p>
              <a className="text-link" href="#albums">EXPLORAR LANÇAMENTOS <ArrowDown size={16} /></a>
            </div>
            <div className="hero-caption"><span>01 / 04</span><span>A sonic and visual experience</span></div>
          </section>

          <section className="intro section-wrap" id="band">
            <div className="section-kicker">01 — THE BAND</div>
            <div className="intro-grid">
              <h2>Sound that crosses<br /><em>time.</em></h2>
              <div className="intro-copy">
                <p>Helena's Son is a grunge music project that channels the introspection and emotional weight of the 1990s, reinterpreting them through the dark, existential sensitivity of the modern era. It's a conceptual work about a human being searching for meaning within a fragmented reality. Each album represents a stage of this existential journey, where the character moves from the discovery of the world's falsehood to the emptiness of their own consciousness. It's a narrative about faith, disillusionment, and the failure of human connection in the digital age.</p>
                <p>This project was born from the union of three friends — Lameck S. Fernandes, Adriano Lima and Rodrigo Alves — driven by the same passion: music. Together, they decided to transform feelings, experiences, and emotions into artistic expression — composing albums that translate human perception into sound, words, and atmosphere. Each song becomes a vessel where the intimate turns into art, and what was once only emotion finds shape, rhythm, and voice.</p>
                <p>Based on real experiences lived by the artists themselves, this work transforms memories, pain, lessons learned, and hope into profound songs. Each lyric carries genuine emotion, revealing intense feelings, sincere reflections, and stories that echo the human experience with sensitivity and truth.</p>
                <span className="rule" />
                <p className="muted">Three members. Different perspectives. One shared language.</p>
              </div>
            </div>
            <div className="member-strip">
              {members.map((member, i) => (
                <div className="member" key={member.id}>
                  <span className="member-number">0{i + 1}</span>
                  <strong>{member.name}</strong>
                  <small>{member.role}</small>
                </div>
              ))}
            </div>
          </section>

          <section className="albums-section" id="albums">
            <div className="section-wrap">
              <div className="section-heading">
                <div><div className="section-kicker">02 — DISCOGRAPHY</div><h2>Our <em>albums.</em></h2></div>
                <span className="section-note">FOUR CHAPTERS · ONE STORY IN MOTION</span>
              </div>
              <div className="album-grid">
                {albums.map((album, index) => <AlbumCard key={album.slug} album={album} index={index} />)}
              </div>
            </div>
          </section>

          <section className="manifesto section-wrap">
            <Disc3 className="manifesto-icon" size={38} strokeWidth={1} />
            <p>“Music doesn't need to offer answers.<br />Sometimes it exists to ask the right questions.”</p>
            <span>HELENA'S SON</span>
          </section>
        </main>
        <Footer />
        
        <button 
          className="music-toggle" 
          onClick={handleTogglePlayer}
          aria-label="Connect to Spotify"
        >
          <LogIn size={24} />
        </button>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <Header />
      <main>
        <section className="hero">
          <img className="hero-photo" src="/images/band/helena-son-band.webp" alt="The five members of HELENA'S SON in 1970s rock-inspired attire" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow">Rock · Alternative · Grunge</p>
            <h1>HELENA'S<br /><em>SON</em></h1>
            <p className="hero-line">Music, reflection and reality.</p>
            <a className="text-link" href="#albums">EXPLORAR LANÇAMENTOS <ArrowDown size={16} /></a>
          </div>
          <div className="hero-caption"><span>01 / 04</span><span>A sonic and visual experience</span></div>
        </section>

        <section className="intro section-wrap" id="band">
          <div className="section-kicker">01 — THE BAND</div>
          <div className="intro-grid">
            <h2>Sound that crosses<br /><em>time.</em></h2>
            <div className="intro-copy">
              <p>Helena's Son is a grunge music project that channels the introspection and emotional weight of the 1990s, reinterpreting them through the dark, existential sensitivity of the modern era. It's a conceptual work about a human being searching for meaning within a fragmented reality. Each album represents a stage of this existential journey, where the character moves from the discovery of the world's falsehood to the emptiness of their own consciousness. It's a narrative about faith, disillusionment, and the failure of human connection in the digital age.</p>
              <p>This project was born from the union of three friends — Lameck S. Fernandes, Adriano Lima and Rodrigo Alves — driven by the same passion: music. Together, they decided to transform feelings, experiences, and emotions into artistic expression — composing albums that translate human perception into sound, words, and atmosphere. Each song becomes a vessel where the intimate turns into art, and what was once only emotion finds shape, rhythm, and voice.</p>
              <p>Based on real experiences lived by the artists themselves, this work transforms memories, pain, lessons learned, and hope into profound songs. Each lyric carries genuine emotion, revealing intense feelings, sincere reflections, and stories that echo the human experience with sensitivity and truth.</p>
              <span className="rule" />
              <p className="muted">Three members. Different perspectives. One shared language.</p>
            </div>
          </div>
          <div className="member-strip">
            {members.map((member, i) => (
              <div className="member" key={member.id}>
                <span className="member-number">0{i + 1}</span>
                <strong>{member.name}</strong>
                <small>{member.role}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="albums-section" id="albums">
          <div className="section-wrap">
            <div className="section-heading">
              <div><div className="section-kicker">02 — DISCOGRAPHY</div><h2>Our <em>albums.</em></h2></div>
              <span className="section-note">FOUR CHAPTERS · ONE STORY IN MOTION</span>
            </div>
            <div className="album-grid">
              {albums.map((album, index) => <AlbumCard key={album.slug} album={album} index={index} />)}
            </div>
          </div>
        </section>

        <section className="manifesto section-wrap">
          <Disc3 className="manifesto-icon" size={38} strokeWidth={1} />
          <p>“Music doesn't need to offer answers.<br />Sometimes it exists to ask the right questions.”</p>
          <span>HELENA'S SON</span>
        </section>
      </main>
      <Footer />

      {showPlayer && (
        <div className="music-player-overlay" onClick={() => setShowPlayer(false)}>
          <div className="music-player" onClick={(e) => e.stopPropagation()}>
            <div className="player-header">
              <span>Now Playing</span>
              <div style="display:flex;align-items:center;gap:8px;">
                <button className="player-close" onClick={() => setShowPlayer(false)} aria-label="Close player">
                  <X size={20} />
                </button>
                <button className="player-close" onClick={logout} aria-label="Disconnect Spotify">
                  <LogOut size={20} />
                </button>
              </div>
            </div>
            
            <div className="player-content">
              {currentTrack ? (
                <div className="track-info">
                  <img 
                    src={currentTrack.album?.images?.[1]?.url || currentTrack.album?.images?.[0]?.url} 
                    alt={currentTrack.album?.name}
                    className="track-art"
                  />
                  <div className="track-details">
                    <h4>{currentTrack.name}</h4>
                    <p>{currentTrack.artists?.map(a => a.name).join(", ")}</p>
                    <p className="track-album">{currentTrack.album?.name}</p>
                  </div>
                </div>
              ) : (
                <div className="track-info placeholder">
                  <div className="track-placeholder" />
                  <div className="track-details">
                    <h4>Connecting to Spotify...</h4>
                    <p>Player initializing</p>
                  </div>
                </div>
              )}

              <div className="player-controls">
                <button 
                  className="control-btn" 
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
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    aria-label="Volume"
                  />
                </div>
              </div>

              {!isReady && <p className="player-status">Player not ready. Make sure Spotify is open on another device.</p>}
            </div>
          </div>
        </div>
      )}

      <button 
        className={`music-toggle ${isReady ? "ready" : ""}`} 
        onClick={handleTogglePlayer}
        aria-label={showPlayer ? "Close player" : "Open player"}
        title={isReady ? "Open player" : "Connecting to Spotify..."}
      >
        <Music2 size={24} />
        {isReady && <span className="pulse-ring" />}
      </button>
    </div>
  );
}