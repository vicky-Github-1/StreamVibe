export const movieImageFallback = '/movie-placeholder.svg';

export function handleMovieImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = movieImageFallback;
}
