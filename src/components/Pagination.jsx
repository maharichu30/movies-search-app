export default function Pagination({ page, setPage }) {
  return (
    <div className="flex justify-center gap-4 mt-6">
      <button
        className="px-4 py-2 bg-gray-300 rounded"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <span className="font-bold">{page}</span>

      <button
        className="px-4 py-2 bg-gray-300 rounded"
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
