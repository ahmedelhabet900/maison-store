

import { Link } from "react-router-dom";

function Products({ products = [] }) {
  if (!products || products.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-gray-400">
        No products found.
      </div>
    );
  }

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          
          // 2. استخدمنا الـ Link هنا مكان الـ div عشان ينقلك لصفحة تفاصيل المنتج
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="group flex flex-col transition-all duration-200"
          >
            {/* صورة المنتج */}
            <div className="relative mb-3 flex h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#eeece7] p-4 transition-all group-hover:bg-[#e6e3dc]">
              <img
                src={product.thumbnail || product.images?.[0]}
                alt={product.title}
                className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* تفاصيل المنتج */}
            <div className="flex flex-col gap-1 px-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {product.category}
              </span>
              <h3 className="line-clamp-1 text-sm font-semibold text-gray-900 group-hover:text-black">
                {product.title}
              </h3>
              <p className="text-sm font-medium text-gray-600">
                ${product.price}
              </p>
            </div>
          </Link>

        ))}
      </div>
    </section>
  );
}

export default Products;