function Search({ search, setSearch }) {
  return (
    <section className="mt-4 w-full py-4">
      <div className="mx-auto flex w-[1166px] justify-center">
        <div className="flex w-[500px] items-center rounded-full border border-[#d9d5ce] bg-white px-5 py-3">

          <span className="mr-3 text-[18px] text-[#777]">
            🔍
          </span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-transparent text-[14px] text-[#333] outline-none placeholder:text-[#aaa]"
          />

        </div>
      </div>
    </section>
  );
}

export default Search;