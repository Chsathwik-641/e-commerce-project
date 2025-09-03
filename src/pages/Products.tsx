import { useState, useEffect } from "react";
import axios from "axios";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { addCartItem } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-gray-700">No products available.</p>
      </div>
    );
  }

  return (
    <div className="p-6 font-sans bg-gray-50 ">
      <h1 className="text-4xl font-bold text-center mb-10 text-purple-700 tracking-tight">
        Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-2xl  hover:shadow-xl flex flex-col overflow-hidden p-1"
          >
            <div className="relative  h-56 flex items-center justify-center bg-purple-100 m-2 rounded-xl">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-40 object-contain hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-2 right-2 flex items-center gap-1 bg-green-100 text-yellow-700 px-2 py-1 rounded-full text-sm font-medium">
                <Star className="w-4 h-4" /> {product.rating.rate} (
                {product.rating.count})
              </span>
            </div>

            <div className="flex-1 flex flex-col p-3 m-2 border border-gray-200 rounded-lg">
              <h2 className="text-lg font-semibold text-gray-800  ">
                {product.title}
              </h2>

              {/* <p className="text-sm text-gray-500  mb-3">
                {product.description}
              </p> */}

              <div className="flex items-center justify-between mb-2">
                <span className="text-xl font-bold text-green-500">
                  ${product.price}
                </span>
              </div>

              <p className="text-xs text-gray-400  mb-3">
                {product.category.toUpperCase()}
              </p>

              <button
                className="mt-auto flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-2 px-3 rounded-xl font-medium"
                onClick={() =>
                  addCartItem(
                    product.id,
                    product.title,
                    product.price,
                    product.image
                  )
                }
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
