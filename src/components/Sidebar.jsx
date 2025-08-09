import { NavLink } from 'react-router-dom';

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div className={`sb-overlay ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <nav className="sb-nav">
          <NavLink to="/" end className="sb-link" onClick={onClose}>
            <span>🏠</span> <span>Home</span>
          </NavLink>
          <NavLink to="/watchlist" className="sb-link" onClick={onClose}>
            <span>⭐</span> <span>Watchlist</span>
          </NavLink>
          <NavLink to="/about" className="sb-link" onClick={onClose}>
            <span>ℹ️</span> <span>About</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
}
