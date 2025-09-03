import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Layers } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const hideHeaderRoutes = ["/", "/sign-up"];
  if (hideHeaderRoutes.includes(location.pathname)) return null;

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center py-4 px-6">
        <Link
          to="/products"
          className="flex items-center gap-2 hover:scale-105 transition-transform duration-300"
        >
          <span className="text-2xl font-bold text-purple-700">MyShop</span>
        </Link>

        <nav className="flex-1 flex justify-center items-center gap-6">
          <Link
            to="/products"
            className="relative flex items-center gap-2 text-gray-700 font-medium hover:text-purple-700 transition-colors duration-300"
          >
            <Layers size={18} /> Products
          </Link>

          <Link
            to="/cart"
            className="relative flex items-center gap-2 text-gray-700 font-medium hover:text-purple-700 transition-colors duration-300"
          >
            <ShoppingCart size={24} /> Cart
            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {itemCount}
            </span>
          </Link>
        </nav>
        <button
          onClick={handleLogout}
          className="flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
