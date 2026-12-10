import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  createMovie,
  deleteMovie,
  fetchMovies,
  updateMovie,
} from "../services/api";
import { ErrorMessage, Loading } from "../components/LoadState";
import {
  handleMovieImageError,
  movieImageFallback,
} from "../components/movieImage";

const emptyMovie = {
  title: "",
  description: "",
  genre: "",
  releaseYear: "",
  duration: "",
  rating: "",
  imageUrl: "",
};
const fields = [
  ["title", "Title", "text"],
  ["genre", "Genre", "text"],
  ["releaseYear", "Release year", "number"],
  ["duration", "Duration (e.g. 2h 10m)", "text"],
  ["rating", "Rating (0–10)", "number"],
  ["imageUrl", "Image URL", "url"],
];

export default function ManageMovies() {
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState(emptyMovie);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadMovies() {
    setError("");
    try {
      setMovies(await fetchMovies());
    } catch {
      setError(
        "Could not load movies. Check that the backend and database are running.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMovies();
  }, []);

  function startEdit(movie) {
    setEditingId(movie._id);
    setForm(
      Object.fromEntries(
        Object.keys(emptyMovie).map((key) => [key, movie[key] ?? ""]),
      ),
    );
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId("");
    setForm(emptyMovie);
  }

  async function submitForm(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    const payload = {
      ...form,
      releaseYear: Number(form.releaseYear),
      rating: Number(form.rating),
    };
    try {
      if (editingId) {
        await updateMovie(editingId, payload);
        setMessage("Movie updated successfully.");
      } else {
        await createMovie(payload);
        setMessage("Movie added successfully.");
      }
      cancelEdit();
      await loadMovies();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Could not save this movie. Please check the details and try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function removeMovie(movie) {
    if (!window.confirm(`Delete "${movie.title}"? This cannot be undone.`))
      return;
    setError("");
    setMessage("");
    try {
      await deleteMovie(movie._id);
      setMovies((current) => current.filter((item) => item._id !== movie._id));
      setMessage(`${movie.title} was deleted.`);
      if (editingId === movie._id) cancelEdit();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Could not delete this movie. Please try again.",
      );
    }
  }

  return (
    <main className="manage-page">
      <section className="catalog-intro manage-intro">
        <p className="eyebrow">Catalog administration</p>
        <h1>Manage Movies</h1>
        <p>Add, update, and remove movies from your catalog.</p>
      </section>
      <section className="manage-layout page-section">
        <form className="manage-form" onSubmit={submitForm}>
          <div className="manage-form-heading">
            <div>
              <p className="eyebrow">
                {editingId ? "Edit catalog entry" : "Build your catalog"}
              </p>
              <h2>{editingId ? "Update Movie" : "Add a Movie"}</h2>
            </div>
            {editingId && (
              <button type="button" className="text-link" onClick={cancelEdit}>
                Cancel edit
              </button>
            )}
          </div>
          {error && (
            <p className="form-message form-error" role="alert">
              {error}
            </p>
          )}
          {message && (
            <p className="form-message form-success" role="status">
              {message}
            </p>
          )}
          <div className="form-grid">
            {fields.map(([name, label, type]) => (
              <label
                className={name === "imageUrl" ? "form-wide" : ""}
                key={name}
              >
                {label}
                <input
                  required
                  name={name}
                  type={type}
                  value={form[name]}
                  onChange={(event) =>
                    setForm({ ...form, [name]: event.target.value })
                  }
                  min={
                    type === "number" && name === "rating"
                      ? "0"
                      : type === "number"
                        ? "1888"
                        : undefined
                  }
                  max={
                    name === "rating"
                      ? "10"
                      : name === "releaseYear"
                        ? "2100"
                        : undefined
                  }
                  step={name === "rating" ? "0.1" : undefined}
                />
              </label>
            ))}
            <label className="form-wide">
              Description
              <textarea
                required
                name="description"
                rows="4"
                maxLength="2000"
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
              />
            </label>
          </div>
          <button
            className="button button-primary form-submit"
            type="submit"
            disabled={saving}
          >
            {saving ? "Saving…" : editingId ? "Save Changes" : "Add Movie"}
          </button>
        </form>

        <div className="manage-list">
          <div className="manage-list-heading">
            <div>
              <p className="eyebrow">Your collection</p>
              <h2>
                Existing Movies <span>{movies.length}</span>
              </h2>
            </div>
          </div>
          {loading ? (
            <Loading />
          ) : error && movies.length === 0 ? (
            <ErrorMessage message={error} onRetry={loadMovies} />
          ) : movies.length ? (
            <div className="manage-movie-list">
              {movies.map((movie) => (
                <article className="manage-movie" key={movie._id}>
                  <Link to={`/movies/${movie._id}`}>
                    <img
                      src={movie.imageUrl || movieImageFallback}
                      alt=""
                      onError={handleMovieImageError}
                    />
                    <span>
                      <b>{movie.title}</b>
                      <small>
                        {movie.genre} · {movie.releaseYear}
                      </small>
                    </span>
                  </Link>
                  <div className="manage-actions">
                    <button
                      type="button"
                      onClick={() => startEdit(movie)}
                      aria-label={`Edit ${movie.title}`}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="delete-action"
                      onClick={() => removeMovie(movie)}
                      aria-label={`Delete ${movie.title}`}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No movies yet</h3>
              <p>Add your first movie using the form.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
