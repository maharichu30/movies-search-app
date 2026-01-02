export default function SearchBar({ onSearch, type, setType }) {
  return (
    <div className="flex gap-4 justify-center mb-6">
      <input
        type="text"
        placeholder="Search movies..."
        className="border p-2 w-64 rounded"
        onChange={(e) => onSearch(e.target.value)}
      />

      <select
        className="border p-2 rounded"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="">All</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
      </select>
    </div>
  );
}
