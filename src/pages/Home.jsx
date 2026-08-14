

// export default Home;

import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Search from "../components/Search";
import Filters from "../components/Filters";
import Products from "../components/Products";
import Footer from "../components/Footer";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(4000);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get(
          "https://dummyjson.com/products?limit=0"
        );

        const data = response.data.products;

        const selectedProducts = data
          .filter((product) => {
            return (
              product.category === "beauty" ||
              product.category === "fragrances" ||
              product.category === "furniture" ||
              product.category === "smartphones" ||
              product.category === "laptops" ||
              product.category === "mens-shirts" ||
              product.category === "womens-dresses" ||
              product.category === "mens-shoes" ||
              product.category === "womens-shoes"
            );
          })
          .slice(0, 20);

        setProducts(selectedProducts);
      } catch (error) {
        console.log("Error fetching home products:", error);
      }
    };

    getProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const searchMatch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const priceMatch =
      maxPrice === "" || product.price <= Number(maxPrice);

    return searchMatch && priceMatch;
  });

  return (
    <div className="min-h-screen bg-[#fbf9f5] flex flex-col justify-between">
      <div>
        <Navbar />

        <Hero />

        {/* حقل البحث العلوي */}
        <div className="max-w-7xl mx-auto px-6 pt-6">
          <Search search={search} setSearch={setSearch} />
        </div>

        {/* الحاوية الرئيسية للتنسيق الجانبي (Filters on Left, Products on Right) */}
        <main className="max-w-7xl mx-auto px-6 py-10 w-full">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            
            {/* الفلتر الجانبي */}
            <Filters
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              totalItems={filteredProducts.length}
            />

            {/* شبكة المنتجات */}
            <section className="flex-1 w-full">
              <Products products={filteredProducts} />
            </section>

          </div>
        </main>
      </div>

      {/* الـ Footer */}
      <Footer />
    </div>
  );
}

export default Home;