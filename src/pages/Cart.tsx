import { useCart } from "../context/CartContext";
import { Plus, Minus, Trash2 } from "lucide-react";

const Cart = () => {
  const {
    items,
    itemCount,
    subtotal,
    removeItem,
    incrementQuantity,
    decrementQuantity,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <p className="text-lg text-gray-700 mb-4">Your cart is empty.</p>
        <a
          href="/products"
          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="p-6 flex justify-center">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8">
        <div className="flex-1 flex flex-col gap-6 shadow-md p-6 bg-gray-100">
          <div className="border-b pb-4 flex justify-between items-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-purple-700 text-center lg:text-left">
              Shopping Cart
            </h1>

            <button
              onClick={clearCart}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg "
            >
              Clear Cart
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex items-start p-5 gap-5 border-b last:border-b-0"
              >
                <img src={item.image} alt={item.title} className="w-32 h-32" />

                <div className="flex flex-col flex-1 justify-between">
                  <h2 className="font-semibold text-gray-800 text-lg">
                    {item.title}
                  </h2>
                  <p className="text-gray-500 mt-1">${item.price}</p>

                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-2  ">
                      {item.quantity > 1 ? (
                        <button
                          className="p-2 hover:bg-purple-100 rounded"
                          onClick={() => decrementQuantity(item.productId)}
                        >
                          <Minus size={16} className="text-purple-700" />
                        </button>
                      ) : (
                        <div className="w-10" />
                      )}
                      <span className="px-3 font-medium text-gray-700">
                        {item.quantity}
                      </span>
                      <button
                        className="p-2 hover:bg-purple-100 rounded"
                        onClick={() => incrementQuantity(item.productId)}
                      >
                        <Plus size={16} className="text-purple-700" />
                      </button>
                    </div>

                    <button
                      className="p-2 text-black hover:bg-red-500 rounded-lg"
                      onClick={() => removeItem(item.productId)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-96 bg-gray-100 p-6 shadow-md sticky top-20 h-max flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
            Order Summary
          </h2>
          <div className="flex justify-between">
            <span className="text-gray-600">Total Items:</span>
            <span className="font-semibold text-gray-800">{itemCount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-semibold text-gray-800">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Discount:</span>
            <span className="font-semibold text-green-600">-$10.00</span>
          </div>
          <div className="flex justify-between mt-4 border-t pt-4 text-lg font-bold">
            <span>Total:</span>
            <span className="text-purple-700">
              ${(subtotal - 10).toFixed(2)}
            </span>
          </div>
          <button className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg font-semibold ">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
