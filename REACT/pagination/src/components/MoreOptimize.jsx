import React, { useEffect, useState } from "react";

function ServerPagination() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);        // current page
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false); // ✅ loading state
  const [cache, setCache] = useState({});       // ✅ cache pages
  const limit = 5;

  useEffect(() => {
    // ✅ if we already have cached data for this page, use it instantly
    if (cache[page]) {
      setPosts(cache[page]);
      return;
    }

    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`)
      .then((res) => {
        const totalCount = res.headers.get("x-total-count");   // total items from API
        setTotalPages(Math.ceil(totalCount / limit));          // calculate total pages
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setCache((prev) => ({ ...prev, [page]: data })); // save in cache
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [page, limit, cache]);

  // 🔹 Build page numbers using for loop
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex flex-col items-center p-6">
      <h2 className="text-xl font-bold mb-4">📄 Optimized Pagination</h2>

      {/* Show posts */}
      <div className="w-full max-w-md">
        {loading ? (
          <p className="text-gray-500 text-center">Loading...</p>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              className="border p-3 mb-2 rounded bg-gray-100"
            >
              {post.id}. {post.title}
            </div>
          ))
        )}
      </div>

      {/* Pagination controls */}
      <div className="flex gap-2 mt-4 flex-wrap justify-center">
        {/* Prev Button */}
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-400"
        >
          Prev
        </button>

        {/* Page number buttons */}
        {pages.map((num) => (
          <button
            key={num}
            onClick={() => setPage(num)}
            className={`px-3 py-1 rounded ${
              page === num
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {num}
          </button>
        ))}

        {/* Next Button */}
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-blue-500 text-white rounded disabled:bg-gray-400"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ServerPagination;
