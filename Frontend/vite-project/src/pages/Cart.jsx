import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const userId = localStorage.getItem("userId");

  const [cart, setCart] = useState({
    items: [],
  });
  const navigate = useNavigate();

  // Load Cart
  const loadCart = async () => {
    try {
      if (!userId) return;

      const res = await api.get(`/cart/${userId}`);

      setCart(res.data);
    } catch (error) {
      console.log("LOAD CART ERROR:", error);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  // Remove Item
  const removeItem = async (productId) => {
    try {
      await api.post("/cart/remove", {
        userId,
        productId,
      });

      loadCart();

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.log(error);
    }
  };

  // Update Quantity
  const updateQuantity = async (productId, quantity) => {
    try {
      if (quantity < 1) {
        await removeItem(productId);
        return;
      }

      await api.post("/cart/update", {
        userId,
        productId,
        quantity,
      });

      loadCart();

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.log(error);
    }
  };

  const total = cart.items.reduce(
    (sum, item) =>
      sum + (item.productId?.price || 0) * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Your Cart
      </h1>

      {cart.items.length === 0 ? (
        <div>Your cart is empty</div>
      ) : (
        <>
          <div className="space-y-4">
            {cart.items.map((item) => (
              <div
                key={item.productId._id}
                className="flex justify-between items-center p-4 border rounded shadow-sm"
              >
                {/* Left Side */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.productId.image}
                    alt={item.productId.title}
                    className="w-20 h-20 object-cover rounded"
                  />

                  <div>
                    <h2 className="text-lg font-bold">
                      {item.productId.title}
                    </h2>

                    <p className="text-gray-600">
                      ₹{item.productId.price}
                    </p>
                  </div>
                </div>

                {/* Quantity Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.productId._id,
                        item.quantity - 1
                      )
                    }
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.productId._id,
                        item.quantity + 1
                      )
                    }
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                </div>

                {/* Item Total */}
                <div className="font-bold">
                  ₹
                  {(
                    item.productId.price * item.quantity
                  ).toFixed(2)}
                </div>

                {/* Remove Button */}
                <button
                  onClick={() =>
                    removeItem(item.productId._id)
                  }
                  className="text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Grand Total */}
          <div className="text-right mt-6">
            <h2 className="text-2xl font-bold">
              Total: ₹{total.toFixed(2)}
            </h2>
          </div>
          <button
            onClick={() => navigate("/checkoutaddress")}
            className="mt-4 w-full bg-blue-500 text-white font-bold py-2 rounded hover:bg-blue-700"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}