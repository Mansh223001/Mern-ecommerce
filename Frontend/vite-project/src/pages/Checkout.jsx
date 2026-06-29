import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const userId = localStorage.getItem("userId");
  const [selectedAddress, setSelectedAddress] = useState(null); 
  const [addresses, setAddresses] = useState([]);
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if(!userId){
        navigate("/login");
        return;
    }

    const loadData = async () => {
      try {
        const cartRes = await api.get(`/cart/${userId}`);
        setCart(cartRes.data);

        const addressRes = await api.get(`/address/${userId}`);
        setAddresses(addressRes.data);
        setSelectedAddress(addressRes.data[0]);
      } catch (error) {
        console.log("CHECKOUT ERROR:", error);
      }
    };

    loadData();
  }, []);

  if (!cart) {
    return <div>Loading...</div>;
  }

  const total = cart.items.reduce(
    (sum, item) =>
      sum + item.quantity * (item.productId?.price || 0),
    0
  );

 const placeOrder = async () => {
  try {

    if (!selectedAddress) {
      alert("Please select an address");
      return;
    }

    const res = await api.post("/order/place", {
      userId,
      addressId: selectedAddress._id
    });

    alert("Order placed successfully");

    navigate(`/order-success/${res.data.order._id}`);

  } catch (error) {

    console.log(error);

    alert("Failed to place order");

  }
};

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Checkout
      </h1>

      <h2 className="font-semibold mb-2">
        Selected Address
      </h2>

      {addresses.length === 0 ? (
        <p>No address found</p>
      ) : (
        addresses.map((addr) => (
          <label key={addr._id} className="block border p-3 rounded cursor-pointer">
            <input
              type="radio"
              name="address"
              value={addr._id}
              checked={selectedAddress?._id === addr._id}
              onChange={() => setSelectedAddress(addr)}
              className= "mr-2"
              />
              <strong>{addr.fullName}</strong>
              <p className="text-sm">
                {addr.addressLine}, {addr.city}, {addr.state} - {addr.pincode}
              </p>
              <p className="text-sm">{addr.phone}</p>
          </label>
        ))
      )}

      <h2 className="font-semibold mt-6 mb-2">
        Order Summary
      </h2>

      <p>Total: ₹{total.toFixed(2)}</p>

    <button onClick={placeOrder}
        className="w-full mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
      >
        Place Order (COD)
      </button>
    </div>
  );
}