const ProductsFilter = () => {
  return (
    <div className="bg-indigo-50 dark:bg-slate-950 my-8 p-4 rounded-xl">
      <div className="flex justify-between max-md:flex-col gap-3">
        <div className="flex gap-3 items-center flex-wrap">
          <select
            name="categories"
            className="bg-white dark:bg-slate-900 py-2 rounded-lg"
          >
            <option value="all" onSelect={() => }>All</option>
            <option value="apparel">Apparel</option>
            <option value="accessories">Accessories</option>
            <option value="footwear">Footwear</option>
            <option value="perfumes">Perfumes</option>
          </select>
          <select
            name="price"
            className="bg-white dark:bg-slate-900 px-4 py-2 rounded-lg"
          >
            <option value="all prices">All prices</option>
            <option value="under 500$">under 500$</option>
            <option value="between 500$ and 1500$">
              between 500$ and 1500$
            </option>
            <option value="over 1500$">over 1500$</option>
          </select>
          <select
            name="rating"
            className="bg-white dark:bg-slate-900 px-4 py-2 rounded-lg"
          >
            <option value="all">All</option>
            <option value="above 4">Above 4</option>
            <option value="above 3">Above 3</option>
          </select>
        </div>
        <div className="flex gap-3 items-center justify-end">
          <span>Sort by:</span>
          <select
            name="sort"
            className="bg-white dark:bg-slate-900 px-4 py-2 rounded-lg"
          >
            <option value="featured">Featured</option>
            <option value="price: low to high">price: low to high</option>
            <option value="price: high to low">price: high to low</option>
            <option value="highest rating">highest rating</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ProductsFilter;
