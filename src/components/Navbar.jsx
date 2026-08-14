

// export default Navbar;
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishListContext";

function Navbar() {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  // حساب إجمالي عدد القطع في السلة
  const totalCartCount = cartItems
    ? cartItems.reduce((acc, item) => acc + item.quantity, 0)
    : 0;

  // حساب إجمالي عدد المنتجات المفضلة
  const wishlistCount = wishlistItems ? wishlistItems.length : 0;

  return (
    <nav className="w-full h-[80.8px] bg-[#FFFFFF] border-b border-[#E6E1D8] flex items-center justify-between px-8 z-10 sticky top-0">
      
      {/* 1. الشعار (Logo) */}
      <Link to="/" className="flex flex-col">
        <span className="text-[25px] font-serif font-bold tracking-[0.2em] text-[#1A1A1A]">
          MAISON
        </span>
        <span className="text-[12px] tracking-[0.25em] text-[#FFC700] uppercase -mt-1">
          THE ART OF LIVING WELL
        </span>
      </Link>

      {/* 2. الروابط الرئيسية */}
      <div className="flex items-center gap-8 text-[20px] text-[#666666]">
        <Link to="/category/electronics" className="hover:text-[#1A1A1A] transition-colors">
          Electronics
        </Link>
        <Link to="/category/fashion" className="hover:text-[#1A1A1A] transition-colors">
          Fashion
        </Link>
        <Link to="/category/home" className="hover:text-[#1A1A1A] transition-colors">
          Home
        </Link>
        <Link to="/category/beauty" className="hover:text-[#1A1A1A] transition-colors">
          Beauty
        </Link>
      </div>

      {/* 3. الأيقونات وزر تغيير اللغة */}
      <div className="flex items-center gap-5 text-[#1A1A1A]">
        
        {/* أيقونة البحث */}
        <button aria-label="Search" className="hover:opacity-75 transition-opacity">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </button>

        {/* أيقونة الحساب */}
        <Link to="/signup" aria-label="Account" className="hover:opacity-75 transition-opacity">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
        </Link>

        {/* أيقونة المفضلة */}
        <Link to="/wishlist" aria-label="Wishlist" className="relative hover:opacity-75 transition-opacity flex items-center justify-center">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
          
          {wishlistCount > 0 && (
            <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white">
              {wishlistCount}
            </span>
          )}
        </Link>

        {/* أيقونة السلة */}
        <Link to="/cart" aria-label="Cart" className="relative hover:opacity-75 transition-opacity flex items-center justify-center">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.25 10.5a.75.75 0 100-1.5.75.75 0 000 1.5zm7.5 0a.75.75 0 100-1.5.75.75 0 000 1.5z" />
          </svg>
          
          {totalCartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white">
              {totalCartCount}
            </span>
          )}
        </Link>

        {/* زر تحويل اللغة */}
        <button className="text-[13px] text-[#666666] border border-[#E6E1D8] px-2.5 py-1 rounded-full hover:bg-[#F9F8F6] transition-colors">
          English
        </button>
      </div>

    </nav>
  );
}

export default Navbar;