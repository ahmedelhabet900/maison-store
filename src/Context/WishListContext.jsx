/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = localStorage.getItem("wishlistItems");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const toggleWishlist = (product) => {
    if (!product) return;

    // التعامل مع الاختلاف بين id و _id وتحويل القيم لنصوص لمقارنة دقيقة
    const productId = product.id ?? product._id;
    if (productId === undefined || productId === null) return;

    setWishlistItems((prev) => {
      const exists = prev.some(
        (item) => String(item.id ?? item._id) === String(productId)
      );
      if (exists) {
        return prev.filter(
          (item) => String(item.id ?? item._id) !== String(productId)
        );
      } else {
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (id) => {
    if (id === undefined || id === null) return false;
    return wishlistItems.some(
      (item) => String(item.id ?? item._id) === String(id)
    );
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, toggleWishlist, isInWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    return {
      wishlistItems: [],
      toggleWishlist: () => {},
      isInWishlist: () => false,
    };
  }
  return context;
}