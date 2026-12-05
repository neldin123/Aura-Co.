import { GrPowerReset } from "react-icons/gr";
const ProductsFilter = ({ handleFilter, filter }) => {
  return (
    <div className="bg-indigo-50 dark:bg-slate-950 my-8 p-4 rounded-xl">
      <div className="flex justify-between max-md:flex-col gap-3">
        <div className="flex gap-3 items-center flex-wrap">
          <select
            name="category"
            className="bg-white dark:bg-slate-900 px-4 py-2 rounded-lg cursor-pointer"
            value={filter.category}
            onChange={(e) =>
              handleFilter({
                type: "filter",
                payload: { key: e.target.name, value: e.target.value },
              })
            }
          >
            <option value="all">All</option>
            <option value="apparel">Apparel</option>
            <option value="accessories">Accessories</option>
            <option value="footwear">Footwear</option>
            <option value="perfumes">Perfumes</option>
          </select>
          <select
            name="price"
            className="bg-white dark:bg-slate-900 px-4 py-2 rounded-lg cursor-pointer"
            value={filter.price}
            onChange={(e) =>
              handleFilter({
                type: "filter",
                payload: { key: e.target.name, value: e.target.value },
              })
            }
          >
            <option value="all">All prices</option>
            <option value="0-500">under 500$</option>
            <option value="500-1500">between 500$ and 1500$</option>
            <option value="1500-Infinity">over 1500$</option>
          </select>
          <select
            name="rating"
            className="bg-white dark:bg-slate-900 px-4 py-2 rounded-lg cursor-pointer"
            value={filter.rating}
            onChange={(e) =>
              handleFilter({
                type: "filter",
                payload: { key: e.target.name, value: e.target.value },
              })
            }
          >
            <option value="all">All</option>
            <option value="4">Above 4</option>
            <option value="3">Above 3</option>
          </select>
        </div>
        <div className="flex gap-3 items-center justify-end">
          <span>Sort by:</span>
          <select
            name="sort"
            className="bg-white dark:bg-slate-900 px-4 py-2 rounded-lg cursor-pointer"
            value={filter.sort}
            onChange={(e) =>
              handleFilter({
                type: "filter",
                payload: { key: e.target.name, value: e.target.value },
              })
            }
          >
            <option value="featured">Featured</option>
            <option value="price-asc">price: low to high</option>
            <option value="price-desc">price: high to low</option>
            <option value="rating">highest rating</option>
          </select>
          <button
            className="bg-white dark:bg-slate-900 px-3 py-2.5 rounded-lg cursor-pointer"
            onClick={() => handleFilter({ type: "reset" })}
            type="button"
            aria-label="Reset filters"
            title="Reset filters"
          >
            <GrPowerReset />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsFilter;
