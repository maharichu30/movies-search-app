import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/omdbApi";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  if (!movie) return <p className="text-center">Loading...</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        <img src={movie.Poster} className="w-64" />

        <div>
          <h1 className="text-2xl font-bold">{movie.Title}</h1>
          <p>{movie.Year} • {movie.Genre}</p>
          <p className="mt-4">{movie.Plot}</p>
          <p className="mt-2"><b>Actors:</b> {movie.Actors}</p>
          <p><b>Rating:</b> {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}
