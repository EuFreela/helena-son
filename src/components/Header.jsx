import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <Link to="/" className="wordmark" onClick={close}>HELENA'S <span>SON</span></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menu">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links is-open" : "nav-links"}>
        <NavLink to="/" end onClick={close}>Home</NavLink>
        <a href="/#band" onClick={close}>The Band</a>
        <a href="/#albums" onClick={close}>Albums</a>
        <a href="https://elasticstage.com/helena-son" target="_blank" rel="noopener noreferrer" onClick={close}>Physical Releases</a>
        <a href="https://helenas-son-shop.fourthwall.com/en-brl/collections/all" target="_blank" rel="noopener noreferrer" onClick={close}>Shop</a>
      </nav>
    </header>
  );
}