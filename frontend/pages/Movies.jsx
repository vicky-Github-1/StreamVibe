import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';
import { ErrorMessage, Loading } from '../components/LoadState';
import { fetchMovies } from '../services/api';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError('');
    fetchMovies()
      .then(setMovies)
      .catch(() => setError('We couldn’t load movies. Please make sure the backend is running.'))
      .finally(() => setLoading(false));
  }, [retryKey]);

  return (
    <main className="catalog-page">
      <section className="catalog-intro">
        <p className="eyebrow">Your next favorite is waiting</p>
        <h1>Movies</h1>
        <p>Explore the complete movie collection.</p>
      </section>
      <section className="page-section catalog-section">
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage
            message={error}
            onRetry={() => setRetryKey((value) => value + 1)}
          />
        ) : movies.length ? (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No movies available</h2>
            <p>Add movies to the catalog to see them here.</p>
          </div>
        )}
      </section>
    </main>
  );
}
