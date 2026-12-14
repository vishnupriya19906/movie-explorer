
import { Link } from "react-router-dom";
import { Home, Search } from "lucide-react";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Lost in the Movie Universe?</h2>
      <p>The page you are looking for could not be found.</p>

      <Link to="/" className="hero-btn">
        <Home size={18} />
        Back to Home
      </Link>

      <Link to="/movies" className="text-link">
        <Search size={17} />
        Explore Movies
      </Link>
    </div>
  );
}

export default NotFound;
