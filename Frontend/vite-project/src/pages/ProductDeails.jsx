import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const loadProduct = async () => {
    try {
      const res = await api.get("/product");

      const p = res.data.find((item) => item._id === id);

      setProduct(p);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-auto mb-4 rounded"
      />

      <h1 className="text-2xl font-bold mt-4">
        {product.title}
      </h1>

      <p className="text-gray-700 mt-2">
        {product.description}
      </p>

      <p className="text-xl font-semibold mt-4">
        ₹{product.price}
      </p>

      <button
        className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
}