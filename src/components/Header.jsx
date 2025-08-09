import { MovixWordmark } from './MovixLogo';

export default function Header({ onMenu }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="menu-btn" onClick={onMenu} aria-label="메뉴 열기">☰</button>
        <div className="brand" aria-label="Movix 홈">
          <MovixWordmark height={45} />
        </div>
        <div style={{ width: 36 }} />
      </div>
    </header>
  );
}
