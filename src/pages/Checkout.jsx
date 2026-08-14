import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Checkout() {
  const navigate = useNavigate();
  // 1️⃣ استدعاء clearCart من الـ Context
  const { cartItems, totalPrice, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    phone: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // 2️⃣ تفريغ السلة فوراً عند تأكيد الطلب
    clearCart();
  };

  if (cartItems.length === 0 && !isSubmitted) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#F9F8F6]">
        <Navbar />
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
          <p className="text-gray-500 text-sm">Your cart is empty.</p>
          <Link
            to="/"
            className="rounded-full bg-black px-6 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800"
          >
            Continue Shopping
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#F9F8F6]">
        <Navbar />
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center px-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-serif font-bold text-gray-900">Thank you for your order!</h2>
          <p className="max-w-sm text-xs text-gray-500">
            We have received your request and sent details to <span className="text-black font-medium">{formData.email}</span>.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-2 rounded-full bg-black px-8 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800"
          >
            Back to Home
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F9F8F6] font-sans">
      <div>
        <Navbar />

        <main className="mx-auto max-w-[1000px] px-6 py-10">
          {/* رابط العودة بالسهم */}
          <Link
            to="/cart"
            className="mb-4 inline-flex items-center gap-2 text-xs text-gray-500 hover:text-black transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            Your Cart
          </Link>

          <h1 className="mb-8 text-2xl font-bold tracking-tight text-[#1A1A1A]">Checkout</h1>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            
            {/* جهة اليسار: SHIPPING INFORMATION */}
            <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl p-8 border border-[#E6E1D8]/60 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <h2 className="mb-6 text-[11px] font-bold tracking-[0.15em] text-[#666666] uppercase">
                SHIPPING INFORMATION
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E6E1D8] bg-[#FAF9F7] px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E6E1D8] bg-[#FAF9F7] px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">Address</label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E6E1D8] bg-[#FAF9F7] px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">City</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E6E1D8] bg-[#FAF9F7] px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E6E1D8] bg-[#FAF9F7] px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>
              </div>
            </div>

            {/* جهة اليمين: ORDER SUMMARY */}
            <div className="lg:col-span-5 bg-[#EFECE6] rounded-2xl p-6">
              <h2 className="mb-6 text-[11px] font-bold tracking-[0.15em] text-[#666666] uppercase">
                ORDER SUMMARY
              </h2>

              {/* عناصر المنتجات */}
              <div className="mb-6 flex flex-col gap-4 max-h-[220px] overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-black p-1.5 flex items-center justify-center">
                        <img
                          src={item.thumbnail || item.images?.[0]}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900 line-clamp-1 w-36">{item.title}</span>
                        <span className="text-[11px] text-gray-500">x{item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-bold text-gray-900">${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              {/* أرقام الحسابات */}
              <div className="border-t border-[#DCD7CD] pt-4 flex flex-col gap-2.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">${totalPrice.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-gray-900">Free</span>
                </div>

                <div className="flex justify-between border-t border-[#DCD7CD] pt-3 text-sm font-bold text-gray-900">
                  <span>Total</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* زر إرسال الطلب */}
              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#1A1A1A] py-3.5 text-xs font-semibold text-white transition hover:bg-black active:scale-[0.99]"
              >
                Place Order
              </button>
            </div>

          </form>
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default Checkout;