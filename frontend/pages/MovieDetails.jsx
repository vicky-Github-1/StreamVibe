import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ErrorMessage, Loading } from '../components/LoadState';
import {
  handleMovieImageError,
  movieImageFallback,
} from '../components/movieImage';
import { fetchMovie } from '../services/api';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    fetchMovie(id)
      .then(setMovie)
      .catch((requestError) => {
        setError(
          requestError.response?.data?.message ||
            'We couldn’t load this movie. Please try again.',
        );
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main className="detail-page">
        <Loading label="Loading movie details…" />
      </main>
    );
  }
  if (error || !movie) {
    return (
      <main className="detail-page">
        <ErrorMessage message={error || 'Movie not found.'} />
        <Link className="button button-outline" to="/movies">
          Back to movies
        </Link>
      </main>
    );
  }

  return (
    <main className="detail-page">
      <div className="detail-banner">
        <img
          className="detail-banner-image"
          src={movie.imageUrl || movieImageFallback}
          alt=""
          onError={handleMovieImageError}
        />
        <div className="detail-banner-shade" />
        <Link className="back-link" to="/movies">
          ← <span>Back to movies</span>
        </Link>
      </div>
      <section className="detail-content">
        <img
          className="detail-poster"
          src={movie.imageUrl || movieImageFallback}
          alt={`${movie.title} poster`}
          onError={handleMovieImageError}
        />
        <div className="detail-info">
          <p className="eyebrow">
            {movie.genre} <span>·</span> {movie.releaseYear} <span>·</span>{' '}
            {movie.duration}
          </p>
          <h1>{movie.title}</h1>
          <div className="detail-rating">
            <span>★</span> {Number(movie.rating).toFixed(1)} <small>/ 10</small>
          </div>
          <h2>Overview</h2>
          <p className="detail-description">{movie.description}</p>
        </div>
      </section>
    </main>
  );
}
