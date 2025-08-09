const BASE = 'https://api.themoviedb.org/3';

export async function api(path, params = {}) {
  const url = new URL(BASE + path);
  url.searchParams.set('api_key', import.meta.env.VITE_TMDB_KEY);
  url.searchParams.set('language', 'ko-KR');
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(id);
  }
}
