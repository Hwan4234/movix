import { api } from './client';
export const getTrendingMovies = () => api('/trending/movie/week');
export const searchMovies = (query) => api('/search/movie', { query });
export const getMovieDetail = (id) => api(`/movie/${id}`);
