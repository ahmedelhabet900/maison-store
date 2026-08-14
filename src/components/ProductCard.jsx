
// export default ProductCard;

function ProductCard({ product }) {
  // دعم قراءة الصورة سواء من FakeStore API (image) أو DummyJSON (thumbnail)
  const imageUrl = product?.image || product?.thumbnail;

  return (
    <div className="group">
      <div className="h-[300px] overflow-hidden rounded-sm bg-[#f3f1ed] flex items-center justify-center p-4">
        <img
          src={imageUrl}
          alt={product?.title}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="pt-4">
        <p className="text-[11px] uppercase tracking-[1.5px] text-[#999]">
          {product?.category}
        </p>

        <h3 className="mt-1 text-[15px] font-medium text-[#222] line-clamp-1">
          {product?.title}
        </h3>

        <p className="mt-2 text-[14px] text-[#555]">
          ${product?.price}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;