

// export default CategoryProduct;

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";

function CategoryProduct() {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [maxPrice, setMaxPrice] = useState(4000);

  useEffect(() => {
    let isMounted = true;

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted) return;

        const currentCategory = categoryName?.toLowerCase().trim();

        // فلترة المنتجات حسب القسم المطلوب
        const filtered = data.filter((item) => {
          const itemCat = item.category?.toLowerCase() || "";

          if (currentCategory === "electronics") {
            return itemCat === "electronics";
          }
          if (currentCategory === "fashion") {
            return itemCat === "men's clothing" || itemCat === "women's clothing";
          }
          if (currentCategory === "home") {
            return itemCat === "jewelery";
          }
          if (currentCategory === "beauty") {
            return itemCat === "women's clothing" || itemCat === "jewelery";
          }

          return true;
        });

        setProducts(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [categoryName]);

  // تطبيق فلترة السعر إضافياً على المنتجات المعروضة
  const filteredProducts = products.filter((p) => p.price <= maxPrice);

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F9F8F6]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10 w-full flex-grow">
        {/* الحاوية الرئيسية المرنة لتوزيع الفلتر الجانبي والمنتجات */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* الفلتر الجانبي جهة الشمال */}
          <Filters
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            totalItems={filteredProducts.length}
          />

          {/* شبكة المنتجات جهة اليمين */}
          <section className="flex-1 w-full">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-gray-900 capitalize mb-1">
              {categoryName}
            </h1>
            <p className="text-xs text-gray-500 mb-6">
              Explore our exclusive collection of {categoryName} items.
            </p>

            {loading ? (
              <div className="text-center py-20 text-gray-500 font-medium">
                Loading {categoryName} products...
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-gray-500">
                No products found in this category under ${maxPrice}.
              </div>
            )}
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default CategoryProduct;