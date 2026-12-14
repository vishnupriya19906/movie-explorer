
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { TrendingUp } from "lucide-react";

import { fetchMovies } from "../api";
import MovieCard from "../components/MovieCard";

function Movies() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch movie genres
  useEffect(() => {
    fetchMovies("/genre/movie/list?language=en-US")
      .then((data) => {
        setGenres(data.genres || []);
      })
      .catch(() => {
        setError("Unable to load categories.");
      });
  }, []);

  // Fetch movies and search results
  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      setLoading(true);
      setError("");

      try {
        let endpoint;

        if (search.trim()) {
          endpoint = `/search/movie?query=${encodeURIComponent(
            search
          )}&language=en-US`;
        } else if (selectedGenre === "all") {
          endpoint = "/trending/movie/week?language=en-US";
        } else {
          endpoint = `/discover/movie?with_genres=${selectedGenre}&sort_by=popularity.desc`;
        }

        const data = await fetchMovies(
          endpoint,
          controller.signal
        );

        setMovies(data.results || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load movies. Please try again.");
          setMovies([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadMovies();

    return () => controller.abort();
  }, [search, selectedGenre]);

  return (
    <main className="movie-section">
      <div className="section-heading">
        <span className="section-label">
          <TrendingUp size={16} />
          EXPLORE COLLECTION
        </span>

        <h2>
          {search
            ? `Search Results: ${search}`
            : "Discover Movies"}
        </h2>

        <p>Find your next favorite movie today.</p>
      </div>

      {!search && (
        <div className="category-list">
          <button
            className={
              selectedGenre === "all" ? "active" : ""
            }
            onClick={() => setSelectedGenre("all")}
          >
            All Movies
          </button>

          {genres.map((genre) => (
            <button
              key={genre.id}
              className={
                selectedGenre === genre.id ? "active" : ""
              }
              onClick={() => setSelectedGenre(genre.id)}
            >
              {genre.name}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Discovering amazing movies...</p>
        </div>
      ) : error ? (
        <div className="empty-state">
          <h2>Oops!</h2>
          <p>{error}</p>

          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      ) : movies.length === 0 ? (
        <div className="empty-state">
          <h2>No Movies Found!</h2>
          <p>Try another search.</p>
        </div>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Movies;
