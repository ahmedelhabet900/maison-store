

const categoriesList = ["All", "Electronics", "Fashion", "Home", "Beauty"];

function Categories({ category, categories = categoriesList, setCategory }) {
  return (
    <section className="w-full py-6">
      {/* Container بيخلي المحتوى محاذي للـ Container بتاع بقية الصفحة ومسافة من الشمال */}
      <div className="container mx-auto px-8 flex items-center justify-start gap-4">
        {categories.map((item) => {
          const isActive = category === item;

          return (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`flex h-[40px] items-center justify-center rounded-full px-6 text-sm font-medium transition-all ${
                isActive
                  ? "bg-black text-white"
                  : "text-gray-500 hover:text-black"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;