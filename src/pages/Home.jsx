import Header from "../components/Header";
import Footer from "../components/Footer";
import AlbumCard from "../components/AlbumCard";
import { albums } from "../data/albums";
import { members } from "../data/members";
import { ArrowDown, ArrowUpRight, Disc3, Music, Music2, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [showPlayer, setShowPlayer] = useState(false);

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
              <button className="player-close" onClick={() => setShowPlayer(false)} aria-label="Close player">
                <X size={20} />
              </button>
            </div>
            <iframe
              title="Spotify Player"
              src="https://open.spotify.com/embed/track/7jZRmgUehwKp11RzgMGjPf?utm_source=generator"
              width="100%"
              height="152"
              frameBorder="0"
              allowFullScreen=""
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </div>
      )}
      
      <button 
        className="music-toggle" 
        onClick={() => setShowPlayer(true)}
        aria-label="Open music player"
      >
        <Music2 size={24} />
      </button>
    </div>
  );
}