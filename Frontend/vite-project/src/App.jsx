import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Product from "./pages/ProductDeails.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import AddProduct from "./admin/AddProduct.jsx";
import EditProduct from "./admin/EditProduct.jsx";
import ProductList from "./admin/ProductList.jsx";
import Cart from "./pages/Cart.jsx";
import Navbar from "./components/Navbar.jsx";
import Checkout from "./pages/Checkout.jsx";
import CheckoutAddress from "./pages/Checkoutaddress.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";

function Layout() {
  return <>
    <Navbar />
    <Outlet />
  </>;
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/product/:id", element: <Product /> },
      { path: "cart", element: <Cart /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },

      { path: "/admin/products", element: <ProductList /> },
      { path: "/admin/add-product", element: <AddProduct /> },
      { path: "/admin/product/:id", element: <EditProduct /> },
      { path: "/checkout", element: <Checkout /> },
      { path: "/checkoutaddress", element: <CheckoutAddress /> },
      { path: "/order-success/:id", element: <OrderSuccess /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
