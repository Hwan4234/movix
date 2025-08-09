import { Outlet, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function Shell() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => { setOpen(false); }, [loc.pathname]);

  return (
    <div className="app-shell">
      <Header onMenu={() => setOpen(v => !v)} />
      <div className="shell-body">
        <Sidebar open={open} onClose={() => setOpen(false)} />
        <main className="container shell-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
