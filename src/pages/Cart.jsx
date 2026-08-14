

// export default Cart;

import { Link, useNavigate } from "react-router-dom"; // 👈 أضفنا useNavigate
import { useCart } from "../Context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Cart() {
  const navigate = useNavigate(); // 👈 تفعيل الـ Navigation
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#fbf9f5]">
      <div>
        <Navbar />

        <main className="mx-auto max-w-[1100px] px-6 py-10">
          <h1 className="mb-8 text-2xl font-bold text-gray-900">Your Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 py-16">
              <p className="text-gray-500">Your cart is currently empty.</p>
              <Link
                to="/"
                className="rounded-full bg-black px-6 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              {/* قائمة المنتجات */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b border-gray-200 pb-6"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#eeece7] p-2">
                        <img
                          src={item.thumbnail || item.images?.[0]}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                          {item.category}
                        </p>
                        <p className="text-sm font-bold text-gray-900 mt-1">
                          ${item.price}
                        </p>
                      </div>
                    </div>

                    {/* التحكم بالكمية والحذف */}
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3 rounded-lg bg-[#eeece7] px-3 py-1 text-xs font-medium">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="text-gray-500 hover:text-black"
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-gray-500 hover:text-black"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs font-medium text-red-500 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* ملخص الحساب Order Summary */}
              <div className="h-fit rounded-2xl bg-[#eeece7] p-6">
                <h2 className="mb-4 text-base font-bold text-gray-900">
                  Order Summary
                </h2>

                <div className="flex justify-between border-b border-gray-300 py-3 text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">${totalPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between border-b border-gray-300 py-3 text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-700">Free</span>
                </div>

                <div className="flex justify-between py-4 text-base font-bold text-gray-900">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>

                {/* ✅ تم إضافة onClick والتوجيه هنا */}
                <button
                  onClick={() => navigate("/checkout")}
                  className="mt-4 w-full rounded-2xl bg-black py-3.5 text-sm font-medium text-white transition hover:bg-gray-800 active:scale-[0.98]"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default Cart;