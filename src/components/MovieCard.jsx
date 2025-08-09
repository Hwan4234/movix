// src/components/MovieCard.jsx
export default function MovieCard({ movie, onClick, saved = false, children }) {
  return (
    <button className="card" onClick={onClick} aria-label={`${movie.title} 상세 보기`}>
      {saved && <span className="badge-star" aria-hidden>★</span>}
      {children}
      <img
        src={movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : ''}
        alt={movie.title}
        loading="lazy"
      />
      <div className="title">{movie.title}</div>
    </button>
  );
}
