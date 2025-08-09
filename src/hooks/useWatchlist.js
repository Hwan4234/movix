const KEY = 'movix_watchlist_v1';

function read() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
  catch { return []; }
}
function write(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export default function useWatchlist() {
  const getAll = () => read();
  const ids = () => new Set(read().map(m => m.id));
  const has = (id) => ids().has(id);

  const add = (movie) => {
    const list = read();
    if (list.find(m => m.id === movie.id)) return;
    const keep = {
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
    };
    write([keep, ...list]);
  };

  const remove = (id) => write(read().filter(m => m.id !== id));
  const toggle = (movie) => (has(movie.id) ? remove(movie.id) : add(movie));

  return { getAll, ids, has, add, remove, toggle };
}
