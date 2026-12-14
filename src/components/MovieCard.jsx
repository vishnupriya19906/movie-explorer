
import { Star, Calendar, Play } from "lucide-react";
import { IMAGE_URL } from "../api";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="movie-card"
    >
      <div className="poster-container">
        <img
          src={
            movie.poster_path
              ? `${IMAGE_URL}${movie.poster_path}`
              : "https://placehold.co/500x750/171923/ffffff?text=No+Poster"
          }
          alt={movie.title}
          loading="lazy"
        />

        <span className="rating">
          <Star size={14} fill="currentColor" />
          {movie.vote_average?.toFixed(1) || "N/A"}
        </span>

        <div className="movie-overlay">
          <span className="play-btn">
            <Play size={18} fill="currentColor" />
            View Details
          </span>
        </div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <p>
          <Calendar size={14} />
          {movie.release_date?.slice(0, 4) || "Unknown"}
        </p>
      </div>
    </Link>
  );
}

export default MovieCard;
