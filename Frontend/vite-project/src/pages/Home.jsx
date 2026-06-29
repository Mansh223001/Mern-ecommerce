import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // Load products
  const loadProducts = async () => {
    try {
      const res = await api.get(
        `/product?search=${search}&category=${category}`
      );

      setProducts(res.data);
    } catch (error) {
      console.log("LOAD ERROR:", error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [search, category]);

  // Add to cart
  const addToCart = async (productId) => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login to add to cart");
      return;
    }

    try {
      const res = await api.post("/cart/add", {
        userId,
        productId,
      });

      const total = res.data.cart.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );

      localStorage.setItem("cartCount", total);

      window.dispatchEvent(new Event("cartUpdated"));

      alert("Product added to cart!");
    } catch (error) {
      console.log("CART ERROR:", error);
    }
  };

  return (
    <div className="p-6">
      {/* Search & Category */}
      <div className="mb-6 flex gap-4">
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Laptops">Laptops</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Sports">Sports</option>
          <option value="Books">Books</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {products.map((product) => (
          <div
            key={product._id}
            className="border p-3 rounded shadow hover:shadow-lg transition"
          >
            <Link to={`/product/${product._id}`}>
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-40 object-contain bg-white rounded"
              />

              <h2 className="mt-2 font-semibold text-lg">
                {product.title}
              </h2>

              <p className="text-gray-600">
                ₹{product.price}
              </p>
            </Link>

            <button
              onClick={() => addToCart(product._id)}
              className="mt-3 w-full bg-blue-500 text-white font-bold py-2 rounded hover:bg-blue-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}