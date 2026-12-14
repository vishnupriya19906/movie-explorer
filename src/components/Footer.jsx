import { Clapperboard, Heart } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="footer-logo">
        <Clapperboard size={25} />
        Cine<span className="accent">Verse</span>
      </Link>

      <p>Discover movies. Explore stories. Enjoy cinema.</p>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
      </div>

      <small>Movie data provided by TMDB.</small>

      <div className="copyright">
        <span>© 2026 CineVerse.</span>
        <span>
          Made with <Heart size={13} fill="currentColor" /> using React
        </span>
      </div>
    </footer>
  );
}

export default Footer;