import MovieCard from "./MovieCard";
import Filter from "./Filter";
import movies from "../data/moviesData";
import { useState } from "react";

function MovieList() {
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState(0);

  return (
    <div>
      <Filter setSearch={setSearch} setRating={setRating} />

      <div className="movie-list">
        {movies
          .filter(
            (m) =>
              m.title.toLowerCase().includes(search.toLowerCase()) &&
              m.rating >= rating
          )
          .map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
      </div>
    </div>
  );
}

export default MovieList;
