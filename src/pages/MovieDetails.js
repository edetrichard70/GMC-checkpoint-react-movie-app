import { useParams, Link } from "react-router-dom";
import movies from "../data/moviesData";

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  return (
    <div className="details">
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>

      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title={movie.title}
        allowFullScreen
      ></iframe>

      <br />
      <Link to="/">
        <button>Back</button>
      </Link>
    </div>
  );
}

export default MovieDetails;
