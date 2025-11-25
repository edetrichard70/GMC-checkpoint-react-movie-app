import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.posterURL} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>⭐ {movie.rating}</p>

      <Link to={`/movie/${movie.id}`}>
        <button>Details</button>
      </Link>
    </div>
  );
}

export default MovieCard;
