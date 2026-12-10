import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer" id="support">
      <div className="footer-columns">
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
        </div>
        <div className="footer-column">
          <h3>Catalog</h3>
          <Link to="/manage">Manage Movies</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} StreamVibe.</p>
      </div>
    </footer>
  );
}
