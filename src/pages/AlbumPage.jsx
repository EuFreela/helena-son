import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Play, Disc3 } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { albums } from "../data/albums";

export default function AlbumPage() {
  const { slug } = useParams();
  const album = albums.find((item) => item.slug === slug);

  if (!album) return <div className="not-found"><Link to="/">Back to home</Link></div>;

  const coming = album.status !== "released";
  return (
    <div className="page-shell album-page">
      <Header />
      <main>
        <div className="album-breadcrumb section-wrap"><Link to="/"><ArrowLeft size={15} /> Home</Link><span>/</span><span>Albums</span><span>/</span><strong>{album.title}</strong></div>
        <section className="album-hero section-wrap">
          <div className="album-cover-large">
            {album.cover ? <img src={album.cover} alt={`${album.title} cover`} /> : <div className="album-placeholder"><Disc3 size={80} /><span>HELENA'S SON</span></div>}
          </div>
          <div className="album-detail">
            <p className="eyebrow">{coming ? "UPCOMING RELEASE" : "ALBUM · HELENA'S SON"}</p>
            <h1>{album.title}</h1>
            <p className="album-year">{album.year || "DATE TBA"}</p>
            <div className="tag-row">{(album.styles || ["Rock", "Alternative"]).map((tag) => <span key={tag}>{tag}</span>)}</div>
            <p className="album-description">{album.description}</p>
            {coming ? <span className="coming-label">More info coming soon.</span> : (
              <div className="listen-actions">
                {album.spotify && <a className="button button-primary" href={album.spotify} target="_blank" rel="noreferrer"><Play size={15} fill="currentColor" /> Listen now</a>}
                {album.youtube && <a className="button button-outline" href={album.youtube} target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={15} /></a>}
                {!album.spotify && !album.youtube && <span className="coming-label">Streaming links will be added.</span>}
              </div>
            )}
          </div>
        </section>

        {!coming && (
          <section className="album-content section-wrap">
            <div className="track-panel">
              <div className="content-heading"><div className="section-kicker">TRACKLIST</div><h2>The <em>tracks.</em></h2></div>
              <ol className="track-list">
                {album.tracks.map((track, i) => <li key={track}><span>{String(i + 1).padStart(2, "0")}</span><strong>{track}</strong><span className="track-play"><Play size={13} /></span></li>)}
              </ol>
            </div>
            <aside className="credits-panel">
              <div className="section-kicker">CREDITS</div>
              <h2>Made by <em>many hands.</em></h2>
              <h3>{album.credits.heading}</h3>
              {album.credits.people.map((person) => <p key={person}>{person}</p>)}
              <span className="rule" />
              <p className="muted">HELENA'S SON</p>
            </aside>
          </section>
        )}
        <div className="back-discography section-wrap"><Link to="/#albums"><ArrowLeft size={16} /> Back to discography</Link></div>
      </main>
      <Footer />
    </div>
  );
}