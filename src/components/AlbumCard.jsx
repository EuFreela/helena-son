import { Link } from "react-router-dom";
import { ArrowUpRight, Disc3 } from "lucide-react";

export default function AlbumCard({ album, index }) {
  const coming = album.status !== "released";
  return (
    <Link to={`/albums/${album.slug}`} className={`album-card ${coming ? "album-card--soon" : ""}`}>
      <div className="album-art">
        {album.cover ? <img src={album.cover} alt={`Capa do álbum ${album.title}`} /> : (
          <div className="album-placeholder"><Disc3 size={54} strokeWidth={1} /><span>HELENA'S SON</span><small>ALBUM {String(index + 1).padStart(2, "0")}</small></div>
        )}
        <span className="album-open"><ArrowUpRight size={19} /></span>
      </div>
      <div className="album-meta">
        <div><h3>{album.title}</h3><p>{coming ? "Em breve" : album.year}</p></div>
        <span className="album-index">{String(index + 1).padStart(2, "0")}</span>
      </div>
    </Link>
  );
}