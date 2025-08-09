import { useState } from 'react';
import MovieCard from '../components/MovieCard';
import Modal from '../components/Modal';
import { getMovieDetail } from '../api/tmdb';
import useWatchlist from '../hooks/useWatchlist';
import { useToast } from '../components/Toast';

export default function Watchlist() {
  const wl = useWatchlist();
  const toast = useToast(); 
  const [selected, setSelected] = useState(null);

  const list = wl.getAll();

  async function openDetail(id) {
    const d = await getMovieDetail(id);
    setSelected(d);
  }

  function removeWithToast(id){
    wl.remove(id);
    toast.show('Watchlist에서 제거했어요.', { type: 'warn' }); 
  }

  return (
    <section className="container">
      <h2 style={{ margin: '8px 0 12px' }}>Watchlist</h2>

      {list.length === 0 ? (
        <p style={{ color: 'var(--sub)' }}>
          아직 담긴 영화가 없어요. 홈에서 ⭐ 버튼을 눌러 추가해 보세요.
        </p>
      ) : (
        <div className="grid">
          {list.map((m) => (
            <MovieCard
              key={m.id}
              movie={m}
              saved
              onClick={() => openDetail(m.id)}
            />
          ))}
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div className="modal-content">
            <img
              src={selected.poster_path ? `https://image.tmdb.org/t/p/w500${selected.poster_path}` : ''}
              alt={selected.title}
            />
            <div>
              <h2>{selected.title}</h2>
              <div className="detail-meta">
                <span>개봉일 {selected.release_date || '—'}</span>
                <span>평점 ⭐ {typeof selected.vote_average === 'number' ? selected.vote_average.toFixed(1) : '—'}</span>
              </div>

              <div className="btn-row">
                <button
                  className="wl-btn on"
                  onClick={() => { removeWithToast(selected.id); setSelected(null); }}
                >
                  ⭐ Watchlist에서 제거
                </button>
              </div>

              <p style={{ marginTop: 10, lineHeight: 1.6 }}>
                {selected.overview || '줄거리 정보 없음'}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
