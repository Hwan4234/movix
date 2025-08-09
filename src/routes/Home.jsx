import { useEffect, useState, useMemo } from 'react';
import { getTrendingMovies, searchMovies, getMovieDetail } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import Modal from '../components/Modal';
import useWatchlist from '../hooks/useWatchlist';
import { useToast } from '../components/Toast';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [query, setQuery] = useState('');
  const wl = useWatchlist();
  const toast = useToast();

  const isRecent = (release) => {
    if (!release) return false;
    const d = new Date(release);
    if (Number.isNaN(+d)) return false;
    const now = new Date();
    const diff = (now - d) / (1000 * 60 * 60 * 24);
    return diff <= 30;
  };

  useEffect(() => { loadTrending(); }, []);

  async function loadTrending() {
    setLoading(true);
    try {
      const data = await getTrendingMovies();
      setMovies(data.results || []);
    } finally { setLoading(false); }
  }

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return loadTrending();
    setLoading(true);
    try {
      const data = await searchMovies(query.trim());
      setMovies(data.results || []);
    } finally { setLoading(false); }
  }

  async function openDetail(id) {
    const detail = await getMovieDetail(id);
    setSelectedMovie(detail);
  }

  function toggleWatchlistWithToast(movie){
    const already = wl.has(movie.id);
    wl.toggle(movie);
    toast.show(already ? 'Watchlist에서 제거했어요.' : 'Watchlist에 추가했어요! ⭐', {
      type: already ? 'warn' : 'success'
    });
  }

  const isSearching = query.trim().length > 0;
  const sectionTitle = isSearching ? '검색 결과' : '지금 뜨는 영화';
  const sectionSub = isSearching ? `“${query}”에 대한 결과` : 'TMDB 주간 트렌드 · Trending Now';

  return (
    <>
      <form onSubmit={handleSearch} className="container" style={{ paddingTop: 12 }}>
        <input
          className="search-input"
          placeholder="영화 검색…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="영화 검색"
        />
      </form>

      {loading && <p className="loading">로딩 중…</p>}

      <section className="container">
        <div className="section-head">
          <div className="section-title">
            <span className="pill">Trending</span>
            <h2>{sectionTitle}</h2>
          </div>
          <div className="section-sub">{sectionSub}</div>
        </div>

        <div className="grid">
          {!loading && movies.map((m) => (
            <MovieCard
              key={m.id}
              movie={m}
              saved={wl.has(m.id)}
              onClick={() => openDetail(m.id)}
            >
              {isRecent(m.release_date) && <span className="badge-new">NEW</span>}
            </MovieCard>
          ))}
        </div>
      </section>

      <Modal open={!!selectedMovie} onClose={() => setSelectedMovie(null)}>
        {selectedMovie && (
          <div className="modal-content">
            <img
              src={selectedMovie.poster_path ? `https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}` : ''}
              alt={selectedMovie.title}
            />
            <div>
              <h2>{selectedMovie.title}</h2>
              <div className="detail-meta">
                <span>개봉일 {selectedMovie.release_date || '—'}</span>
                <span>평점 ⭐ {typeof selectedMovie.vote_average === 'number' ? selectedMovie.vote_average.toFixed(1) : '—'}</span>
              </div>

              <div className="btn-row">
                <button
                  className={`wl-btn ${wl.has(selectedMovie.id) ? 'on' : ''}`}
                  onClick={() => toggleWatchlistWithToast(selectedMovie)}
                >
                  {wl.has(selectedMovie.id) ? '⭐ Watchlist에서 제거' : '⭐ Watchlist에 추가'}
                </button>
              </div>

              <p style={{ marginTop: 10, lineHeight: 1.6 }}>
                {selectedMovie.overview || '줄거리 정보 없음'}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
