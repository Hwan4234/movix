import { useEffect, useState } from 'react';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
import Modal from './components/Modal';
import { getTrendingMovies, searchMovies, getMovieDetail } from './api/tmdb';

export default function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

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
    const data = await getMovieDetail(id);
    setSelectedMovie(data);
  }

  return (
    <div>
      <Header query={query} onChange={setQuery} onSubmit={handleSearch} />

      <div className="container">
        {loading && <p className="loading">로딩 중…</p>}

        <main className="grid">
          {!loading && movies.map((m) => (
            <MovieCard key={m.id} movie={m} onClick={() => openDetail(m.id)} />
          ))}
        </main>
      </div>

      <Modal open={!!selectedMovie} onClose={() => setSelectedMovie(null)}>
        {selectedMovie && (
          <div className="modal-content">
            <img
              src={
                selectedMovie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`
                  : ''
              }
              alt={selectedMovie.title}
            />
            <div>
              <h2>{selectedMovie.title}</h2>
              <div className="detail-meta">
                <span>개봉일 {selectedMovie.release_date || '—'}</span>
                <span>
                  평점 ⭐ {typeof selectedMovie.vote_average === 'number'
                    ? selectedMovie.vote_average.toFixed(1) : '—'}
                </span>
              </div>
              <p style={{ marginTop: 10, lineHeight: 1.6 }}>
                {selectedMovie.overview || '줄거리 정보 없음'}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
