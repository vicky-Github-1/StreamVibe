import { Link } from 'react-router-dom';
import {
  handleMovieImageError,
  movieImageFallback,
} from './movieImage';

export default function MovieCard({ movie }) {
  return (
    <Link className="movie-card" to={`/movies/${movie._id}`}>
      <div className="movie-poster-wrap">
        <img
          src={movie.imageUrl || movieImageFallback}
          alt={`${movie.title} poster`}
          loading="lazy"
          onError={handleMovieImageError}
        />
        <span className="play-overlay" aria-hidden="true">▶</span>
      </div>
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <div className="movie-meta">
          <span>{movie.releaseYear}</span>
          <span className="rating">
            <b>★</b> {Number(movie.rating).toFixed(1)}
          </span>
        </div>
        <span className="movie-genre">{movie.genre}</span>
      </div>
    </Link>
  );
}
