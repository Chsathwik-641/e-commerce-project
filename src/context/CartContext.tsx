import React, { createContext, useEffect, useState, useContext } from "react";
import { toast } from "react-toastify";

interface CartItem {
  productId: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addCartItem: (
    productId: number,
    title: string,
    price: number,
    image: string,
    quantity?: number
  ) => void;
  removeItem: (productId: number) => void;
  incrementQuantity: (productId: number) => void;
  decrementQuantity: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [itemCount, setItemCount] = useState(0);
  const [subtotal, setSubtotal] = useState(0);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCartItems(JSON.parse(storedCart));
  }, []);

  useEffect(() => {
    const totalItems = cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
    const totalPrice = cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    setItemCount(totalItems);
    setSubtotal(totalPrice);
  }, [cartItems]);

  const addCartItem = (
    productId: number,
    title: string,
    price: number,
    image: string,
    quantity: number = 1
  ) => {
    try {
      const localCart: CartItem[] = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      const index = localCart.findIndex((item) => item.productId === productId);

      if (index !== -1) {
        localCart[index].quantity += quantity;
      } else {
        localCart.push({ productId, title, price, image, quantity });
      }

      setCartItems(localCart);
      localStorage.setItem("cart", JSON.stringify(localCart));
      toast.success("Product added to cart successfully");
    } catch (error) {
      console.error("Failed to add item to cart:", error);
    }
  };

  const removeItem = (productId: number) => {
    const updated = cartItems.filter((item) => item.productId !== productId);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    toast.success("Product removed from the cart successfully");
  };

  const incrementQuantity = (productId: number) => {
    const updated = cartItems.map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const decrementQuantity = (productId: number) => {
    const updated = cartItems.map((item) =>
      item.productId === productId
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    );
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) {
      removeItem(productId);
      return;
    }
    const updated = cartItems.map((item) =>
      item.productId === productId ? { ...item, quantity } : item
    );
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cart");
  };

  return (
    <CartContext.Provider
      value={{
        items: cartItems,
        itemCount,
        subtotal,
        addCartItem,
        removeItem,
        incrementQuantity,
        decrementQuantity,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
