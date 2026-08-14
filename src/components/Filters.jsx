

// export default Filters;
import { useNavigate, useParams } from "react-router-dom";

function Filters({ maxPrice, setMaxPrice, totalItems = 12 }) {
  const navigate = useNavigate();
  const { categoryName } = useParams();

  const categories = [
    { name: "All", path: "/" },
    { name: "Electronics", path: "/category/electronics" },
    { name: "Fashion", path: "/category/fashion" },
    { name: "Home", path: "/category/home" },
    { name: "Beauty", path: "/category/beauty" },
  ];

  const currentCat = categoryName ? categoryName.toLowerCase() : "all";

  const handleClearAll = () => {
    setMaxPrice(4000);
    navigate("/");
  };

  return (
    <aside className="w-full md:w-64 flex-shrink-0 pr-6 space-y-8 text-[#1A1A1A]">
      {/* Header Section */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <span className="text-xs font-bold uppercase tracking-widest text-gray-800">
          Filters
        </span>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleClearAll}
            className="text-xs text-gray-400 hover:text-black underline transition"
          >
            Clear All
          </button>
          <span className="text-xs text-gray-400">({totalItems} items)</span>
        </div>
      </div>

      {/* Categories Navigation */}
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">
          Categories
        </h3>
        <ul className="space-y-1">
          {categories.map((cat) => {
            const isActive =
              (cat.name === "All" && !categoryName) ||
              currentCat === cat.name.toLowerCase();

            return (
              <li key={cat.name}>
                <button
                  onClick={() => navigate(cat.path)}
                  className={`w-full text-left px-4 py-2 rounded-full text-xs font-medium transition ${
                    isActive
                      ? "bg-black text-white"
                      : "text-gray-600 hover:bg-gray-100 hover:text-black"
                  }`}
                >
                  {cat.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Range Slider */}
      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
            Price Range
          </h3>
          <span className="text-xs font-semibold text-gray-800">
            $0 – ${maxPrice}
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="4000"
          step="10"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
        />

        <div className="flex justify-between text-[10px] text-gray-400 mt-2">
          <span>$0</span>
          <span>$4,000+</span>
        </div>
      </div>
    </aside>
  );
}

export default Filters;