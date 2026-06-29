import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CheckoutAddress() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveAddress = async () => {
    try {
      await api.post("/address/add", {
        ...form,
        userId,
      });

      alert("Address saved successfully!");

      navigate("/checkout");
    } catch (error) {
      console.log(error);
      alert("Failed to save address");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Checkout Address
      </h1>

      <div className="space-y-4">
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            type="text"
            placeholder={key}
            value={form[key]}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
          />
        ))}
      </div>

      <button
        onClick={saveAddress}
        className="w-full mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
      >
        Save Address
      </button>
    </div>
  );
}