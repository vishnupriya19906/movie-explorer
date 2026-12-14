
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Calendar, Clock, ArrowLeft } from "lucide-react";
import { fetchMovies, IMAGE_URL, BACKDROP_URL } from "../api";

function MovieDetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetails() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchMovies(
          `/movie/${id}?language=en-US`,
          controller.signal
        );
        setMovie(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load movie details.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadDetails();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading movie details...</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="empty-state">
        <h2>Movie Not Found</h2>
        <p>{error || "This movie is unavailable."}</p>
        <Link to="/movies" className="hero-btn">
          Back to Movies
        </Link>
      </div>
    );
  }

  return (
    <main className="details-page">
      <div
        className="details-backdrop"
        style={{
          backgroundImage: movie.backdrop_path
            ? `linear-gradient(90deg, #080811 5%, #080811bb 65%, #08081177), url(${BACKDROP_URL}${movie.backdrop_path})`
            : "none",
        }}
      >
        <div className="details-container">
          <Link to="/movies" className="back-link">
            <ArrowLeft size={18} /> Back to Movies
          </Link>

          <div className="details-layout">
            <img
              className="details-poster"
              src={
                movie.poster_path
                  ? `${IMAGE_URL}${movie.poster_path}`
                  : "https://placehold.co/500x750"
              }
              alt={movie.title}
            />

            <div className="details-info">
              <span className="section-label">MOVIE DETAILS</span>

              <h1>{movie.title}</h1>

              <p className="details-tagline">
                {movie.tagline}
              </p>

              <div className="modal-meta">
                <span>
                  <Star size={17} />
                  {movie.vote_average?.toFixed(1) || "N/A"}/10
                </span>

                <span>
                  <Calendar size={17} />
                  {movie.release_date || "Unknown"}
                </span>

                <span>
                  <Clock size={17} />
                  {movie.runtime ? `${movie.runtime} min` : "N/A"}
                </span>
              </div>

              <h3>Overview</h3>
              <p>{movie.overview || "No overview available."}</p>

              <h3>Genres</h3>
              <div className="genre-list">
                {movie.genres?.map((genre) => (
                  <span key={genre.id}>{genre.name}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default MovieDetailsPage;
