
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Clapperboard, Search, Film } from "lucide-react";

function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/movies?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Clapperboard size={30} />
        <span>Cine<span className="accent">Verse</span></span>
      </Link>

      <form className="nav-search" onSubmit={handleSearch}>
        <Search size={19} />

        <input
          type="search"
          placeholder="Search your favorite movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      <Link to="/movies" className="nav-label">
        <Film size={19} />
        Discover Movies
      </Link>
    </nav>
  );
}

export default Navbar;
