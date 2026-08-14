import { Link } from "react-router-dom";
import { useWishlist } from "../Context/WishListContext";
import { useCart } from "../Context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Wishlist() {
  const { wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F9F8F6]">
      <div>
        <Navbar />

        <main className="mx-auto max-w-[1100px] px-6 py-10">
          <h1 className="mb-8 text-2xl font-bold text-gray-900">Wishlist</h1>

          {!wishlistItems || wishlistItems.length === 0 ? (
            /* حالة السلة الفاضية */
            <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
              <div className="mb-2 text-3xl text-gray-400">♡</div>
              <h2 className="text-base font-semibold text-gray-900">
                Nothing saved yet.
              </h2>
              <p className="mb-4 text-xs text-gray-500">
                Explore the collection and save your favorites.
              </p>
              <Link
                to="/"
                className="rounded-full bg-black px-6 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            /* عرض المنتجات المحفوظة */
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {wishlistItems.map((product) => {
                const productId = product.id ?? product._id;
                return (
                  <div
                    key={productId}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#E6E1D8]/60 bg-white p-4 shadow-sm"
                  >
                    <div>
                      <div className="relative mb-3 h-48 w-full overflow-hidden rounded-xl bg-[#FAF9F7] p-4">
                        <img
                          src={product.thumbnail || product.images?.[0]}
                          alt={product.title}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                        <button
                          onClick={() => toggleWishlist(product)}
                          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-sm"
                        >
                          ♥
                        </button>
                      </div>
                      <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                        {product.category}
                      </p>
                      <h3 className="line-clamp-1 mt-1 text-xs font-semibold text-gray-900">
                        {product.title}
                      </h3>
                      <p className="mt-1 text-xs font-bold text-gray-900">
                        ${product.price}
                      </p>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="mt-4 w-full rounded-xl bg-black py-2.5 text-xs font-medium text-white transition hover:bg-gray-800"
                    >
                      Add to Cart
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default Wishlist;