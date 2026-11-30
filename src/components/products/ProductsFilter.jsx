const ProductsFilter = () => {
  return (
    <div className="bg-indigo-50 dark:bg-slate-950 my-8">
      <div>
        <div>
          <select name="categories">
            <option value="all">All</option>
            <option value="apparel">Apparel</option>
            <option value="accessories">Accessories</option>
            <option value="footwear">Footwear</option>
            <option value="perfumes">Perfumes</option>
          </select>
          <select name="price">
            <option value="all prices">All prices</option>
            <option value="under 500$">under 500$</option>
            <option value="between 500$ and 1500$">
              between 500$ and 1500$
            </option>
            <option value="over 1500$">over 1500$</option>
          </select>
          <select name="rating">
            <option value="all">All</option>
            <option value="above 4">Above 4</option>
            <option value="above 3">Above 3</option>
          </select>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default ProductsFilter;
