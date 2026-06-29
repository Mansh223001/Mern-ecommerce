import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function AddProduct() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: 0,
  });

  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/product/add", form);

      console.log(res.data);

      alert("Product added successfully");

      navigate("/admin/products");

    } catch (error) {
      console.log("ADD ERROR:", error);
      console.log("DATA:", error.response?.data);

      setMsg(
        error.response?.data?.message ||
        "An error occurred"
      );
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Add New Product
      </h2>

      {msg && (
        <p className="text-red-500 text-center mb-4">
          {msg}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            value={form[key]}
            onChange={handleChange}
            placeholder={key}
            type={
              key === "price" || key === "stock"
                ? "number"
                : "text"
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
          />
        ))}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}