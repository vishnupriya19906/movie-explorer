
import { Link } from "react-router-dom";
import {
  Sparkles,
  Clapperboard,
  TrendingUp,
  Star,
} from "lucide-react";

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={16} />
            YOUR ULTIMATE MOVIE DESTINATION
          </span>

          <h1>
            Discover Your Next
            <br />
            <span className="gradient-text">
              Favorite Movie.
            </span>
          </h1>

          <p>
            Step into a world of cinema. Explore trending
            blockbusters, discover hidden gems and find
            stories worth remembering.
          </p>

          <div className="hero-stats">
            <div>
              <TrendingUp />
              <h3>Trending</h3>
              <p>Popular movies</p>
            </div>

            <div>
              <Star />
              <h3>Top Rated</h3>
              <p>Best cinema</p>
            </div>

            <div>
              <Clapperboard />
              <h3>Discover</h3>
              <p>New stories</p>
            </div>
          </div>

          <Link to="/movies" className="hero-btn">
            <Clapperboard size={19} />
            Explore Movies
          </Link>
        </div>
      </section>

      <section className="home-feature">
        <span className="section-label">WELCOME TO CINEVERSE</span>
        <h2>Every Movie Has a Story.</h2>
        <p>
          Your next favorite movie is just one click away.
          Search, explore and enjoy the magic of cinema.
        </p>

        <Link to="/movies" className="text-link">
          Start Exploring →
        </Link>
      </section>
    </main>
  );
}

export default Home;
