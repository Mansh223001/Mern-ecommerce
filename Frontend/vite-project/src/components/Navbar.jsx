import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useState, useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();

  // Get userId from localStorage
  const userId = localStorage.getItem("userId");

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const loadCart = async () => {
      try {
        if (!userId) {
          setCartCount(0);
          return;
        }

        const res = await api.get(`/cart/${userId}`);

        const total = res.data.items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );

        setCartCount(total);
      } catch (error) {
        console.log("Cart Error:", error);
      }
    };

    loadCart();

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, [userId]);

  const logout = () => {
    localStorage.clear();
    setCartCount(0);
    navigate("/login");
  };

  return (
    <nav className="flex justify-between p-4 shadow">
      <Link to="/" className="font-bold text-xl">
        Mansh Store
      </Link>

      <div className="flex gap-4 items-center">
        <Link to="/cart" className="relative text-xl">
          🛒

          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full px-2 text-sm">
              {cartCount}
            </span>
          )}
        </Link>

        {!userId ? (
          <>
            <Link to="/login" className="text-lg">
              Login
            </Link>

            <Link to="/signup" className="text-lg">
              Sign Up
            </Link>
          </>
        ) : (
          <button onClick={logout} className="text-lg">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}