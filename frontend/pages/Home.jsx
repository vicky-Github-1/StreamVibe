
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { ErrorMessage, Loading } from '../components/LoadState';
import {
  handleMovieImageError,
  movieImageFallback,
} from '../components/movieImage';
import { fetchMovies } from '../services/api';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError('');
    fetchMovies()
      .then(setMovies)
      .catch(() => setError('We couldn’t load the movie catalog. Please check the API connection.'))
      .finally(() => setLoading(false));
  }, [retryKey]);

  const backgroundMovies = movies.length
    ? Array.from({ length: 8 }, (_, index) => movies[index % movies.length])
    : [];

  const faqs = [
    {
      question: 'How can I browse movies?',
      answer: 'Visit the Movies page to explore all available movies in our catalog.'
    },
    {
      question: 'How can I view movie details?',
      answer: 'Click on any movie card to view its available details.'
    },
    {
      question: 'Can I search for specific movies?',
      answer: 'Yes, visit the Movies page and use the available search functionality.'
    },
    {
      question: 'How often is the movie catalog updated?',
      answer: 'The catalog is updated whenever new movies are added through the management page.'
    },
    {
      question: 'What should I do if movies are not loading?',
      answer: 'Check your internet connection and try again. If the issue continues, the API server might be unavailable.'
    }
  ];

  return (
    <main>
      <section className="hero">
        <div className="hero-collage" aria-hidden="true">
          {backgroundMovies.map((movie, index) => (
            <img
              key={`${movie._id}-${index}`}
              src={movie.imageUrl || movieImageFallback}
              alt=""
              className={`collage-poster collage-${index + 1}`}
              onError={handleMovieImageError}
            />
          ))}
        </div>
        <div className="hero-shade" />
        <div className="hero-copy">
          <h1>Discover your next favorite movie</h1>
          <p>Browse the movie collection and find a story worth watching.</p>
          <Link className="button button-primary" to="/movies">
            Browse Movies
          </Link>
        </div>
      </section>

      <section className="page-section featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">From the catalog</p>
            <h2>Explore Movies</h2>
          </div>
          <Link className="text-link" to="/movies">
            View all movies <span>→</span>
          </Link>
        </div>

        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage
            message={error}
            onRetry={() => setRetryKey((value) => value + 1)}
          />
        ) : movies.length ? (
          <div className="movie-grid home-movie-grid">
            {movies.slice(0, 4).map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No movies available</h2>
            <p>The catalog is empty. Add movies from the management page.</p>
            <Link className="button button-outline" to="/manage">
              Manage Movies
            </Link>
          </div>
        )}
      </section>

      <section className="page-section faq-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Got questions?</p>
            <h2>Frequently Asked Questions</h2>
          </div>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={index}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
