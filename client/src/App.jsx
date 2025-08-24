import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5; // items per page

  const fetchProducts = async (page) => {
    try {
      const res = await fetch(`http://localhost:3000/api/products?page=${page}&limit=${limit}`);
      const data = await res.json();
      setProducts(data.products || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">📦 Product List</h1>

      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {products.length > 0 ? (
          products.map((product) => (
            <div
              key={product._id}
              className="bg-gray-800 rounded-2xl shadow-lg p-5 hover:scale-105 transition"
            >
              <h2 className="text-xl font-semibold mb-2">{product.prodName}</h2>
              <p className="text-gray-400">{product.prodDesc}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-400">No products found</p>
        )}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center gap-4 mt-8">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 disabled:opacity-40"
        >
          ⬅ Prev
        </button>
        <span className="text-lg">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
          className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 disabled:opacity-40"
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default App;
