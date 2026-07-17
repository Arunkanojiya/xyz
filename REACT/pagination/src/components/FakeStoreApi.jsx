import React, { useEffect, useState } from "react";

function FakeStoreApi() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 5; // items per page

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // total pages based on total products
  const totalPages = Math.ceil(products.length / limit);

  // slice products for the current page
  // this line of code is works as skip for frontend because we can't use skip in frontend
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const currentProducts = products.slice(startIndex, endIndex);

  // 🔹 Build page numbers using for loop
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex flex-col items-center p-6">
      <h2 className="text-xl font-bold mb-4">🛒 Fake Store Pagination</h2>

      {/* Show products */}
      <div className="w-full max-w-md">
        {currentProducts.map((product) => (
          <div
            key={product.id}
            className="border p-3 mb-2 rounded bg-gray-100 text-center"
          >
            <h4>{product.id}. {product.title}</h4>
            <p className="text-sm text-gray-600">${product.price}</p>
          </div>
        ))}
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

        {/* Page number buttons (from for loop array) */}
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

export default FakeStoreApi;
