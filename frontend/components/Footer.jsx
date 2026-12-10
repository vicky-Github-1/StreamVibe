import { Link } from 'react-router-dom';

const columns = [
  { title: 'Home', links: [['Categories', '/movies'], ['Devices', '/#devices'], ['Pricing', '/movies'], ['FAQ', '/#faq']] },
  { title: 'Movies', links: [['Genres', '/movies'], ['Trending', '/movies'], ['New Releases', '/movies'], ['Popular', '/movies']] },
  { title: 'Shows', links: [['Action', '/movies?genre=Action'], ['Adventure', '/movies?genre=Adventure'], ['Comedy', '/movies?genre=Comedy'], ['Drama', '/movies?genre=Drama']] },
  { title: 'Support', links: [['Contact Us', 'mailto:support@streamvibe.example'], ['Help Center', '/#support'], ['Subscription', '/movies'], ['Manage Movies', '/manage']] }
];

function FooterLink({ label, to }) {
  return to.startsWith('mailto:') || to.startsWith('/#') ? <a href={to}>{label}</a> : <Link to={to}>{label}</Link>;
}

export default function Footer() {
  return (
    <footer className="site-footer" id="support">
      <div className="footer-columns">
        {columns.map((column) => (
          <div className="footer-column" key={column.title}>
            <h3>{column.title}</h3>
            {column.links.map(([label, to]) => <FooterLink key={label} label={label} to={to} />)}
          </div>
        ))}
        <div className="footer-column social-column">
          <h3>Connect With Us</h3>
          <div className="social-links">
            <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer">f</a>
            <a href="https://www.twitter.com/" aria-label="X" target="_blank" rel="noreferrer">𝕏</a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 StreamVibe. All rights reserved.</p>
        <div><a href="#terms">Terms of Use</a><a href="#privacy">Privacy Policy</a><a href="#cookies">Cookie Policy</a></div>
      </div>
    </footer>
  );
}
