

// export default App;
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./Context/CartContext";
import { WishlistProvider } from "./Context/WishListContext";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import WishList from "./pages/WishList";
import CategoryProducts from "./pages/CategoryProduct";

// استيراد صفحات الـ Auth
import Signup from "./pages/Signup";
import Login from "./pages/Login";

// Component فرعي لتمرير الـ key بحسب المسار لضمان إعادة التحميل اللحظية
function CategoryProductsWrapper() {
  const location = useLocation();
  return <CategoryProducts key={location.pathname} />;
}

function App() {
  return (
    <Router>
      <WishlistProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<WishList />} />
            
            {/* الـ Routes الخاصة بالـ Signup والـ Login */}
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />

            {/* تم توحيد الاسم إلى :categoryName واضافة الـ key لعرض الفلترة فوراً */}
            <Route path="/category/:categoryName" element={<CategoryProductsWrapper />} />
          </Routes>
        </CartProvider>
      </WishlistProvider>
    </Router>
  );
}

export default App;