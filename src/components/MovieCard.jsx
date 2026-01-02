import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="border rounded shadow hover:scale-105 transition">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
          className="w-full h-64 object-cover"
        />
        <div className="p-2">
          <h3 className="font-bold">{movie.Title}</h3>
          <p className="text-sm">{movie.Year}</p>
        </div>
      </div>
    </Link>
  );
}
