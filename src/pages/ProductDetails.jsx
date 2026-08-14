import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishListContext"; // 👈 1. استدعاء الـ Wishlist Context

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist(); // 👈 2. سحب الدوال

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // فحص حالة المنتج في الـ Wishlist
  const isLiked = product ? isInWishlist(product.id) : false;

  useEffect(() => {
    const getProductDetails = async () => {
      try {
        const response = await axios.get(
          `https://dummyjson.com/products/${id}`
        );
        setProduct(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product details:", error);
        setLoading(false);
      }
    };

    getProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fbf9f5]">
        <p className="text-sm font-medium text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fbf9f5]">
        <p className="text-base font-medium text-gray-600">Product not found!</p>
        <button
          onClick={() => navigate(-1)}
          className="rounded-full bg-black px-6 py-2 text-sm text-white"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#fbf9f5]">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Content */}
      <main className="mx-auto w-full max-w-[1100px] flex-1 px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-black"
        >
          <span>&lt;</span> Back
        </button>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
          
          {/* الصورة */}
          <div className="flex h-[450px] w-full items-center justify-center overflow-hidden rounded-3xl bg-[#1c1f23] p-8 shadow-sm">
            <img
              src={product.thumbnail || product.images?.[0]}
              alt={product.title}
              className="h-full w-full object-contain"
            />
          </div>

          {/* المعلومات */}
          <div className="flex flex-col gap-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-widest uppercase text-amber-700">
                  {product.category}
                </span>

                {/* 👈 3. ربط زرار القلب بالمفضلة */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle Wishlist"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:bg-gray-100 active:scale-90"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill={isLiked ? "currentColor" : "none"}
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className={`h-5 w-5 transition-colors ${
                      isLiked ? "text-black" : "text-gray-600"
                    }`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                    />
                  </svg>
                </button>
              </div>

              <h1 className="mt-1 text-3xl font-bold text-gray-900">
                {product.title}
              </h1>
            </div>

            {/* السعر */}
            <div className="text-2xl font-semibold text-gray-900">
              ${product.price}
            </div>

            {/* الوصف */}
            <div className="flex flex-col gap-2">
              <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
                DESCRIPTION
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                {product.description}
              </p>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-6 pt-2">
              <span className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
                QUANTITY
              </span>
              <div className="flex items-center gap-4 rounded-lg bg-[#eeece7] px-3 py-1 text-sm font-medium">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="text-gray-500 hover:text-black"
                >
                  -
                </button>
                <span className="w-4 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="text-gray-500 hover:text-black"
                >
                  +
                </button>
              </div>
            </div>

            {/* زرار Add to Cart */}
            <button
              onClick={() => addToCart(product, quantity)}
              className="mt-2 w-full rounded-2xl bg-[#343a40] py-3.5 text-sm font-medium text-white transition hover:bg-black active:scale-[0.98]"
            >
              Add to Cart
            </button>

            <div className="flex items-center justify-between text-[11px] font-medium text-gray-500 pt-2 border-t border-gray-200">
              <span>✓ Free shipping</span>
              <span>✓ Authentic</span>
              <span>✓ Easy returns</span>
            </div>

          </div>

        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default ProductDetails;