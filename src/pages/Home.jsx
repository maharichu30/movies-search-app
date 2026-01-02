import { useEffect, useState } from "react";
import { searchMovies } from "../services/omdbApi";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function Home() {
  const [query, setQuery] = useState("avengers"); 
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await searchMovies(query, page, type);


        if (data.Response === "False") {
          setError(data.Error);
          setMovies([]);
        } else {
          setMovies(data.Search.slice(0, 8)); 
          setError("");
        }
      } catch {
        setError("Unable to fetch movies. Check API key.");
      }
    };

    fetchMovies();
  }, [query, page, type]);

  return (
    <div className="p-6">
      <SearchBar onSearch={setQuery} type={type} setType={setType} />

      {error && (
        <p className="text-red-500 text-center mt-4">{error}</p>
      )}

      {movies.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}

      <Pagination page={page} setPage={setPage} />
      

    </div>
  );
}
