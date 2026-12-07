import ProductsHeader from "../components/products/ProductsHeader";
import ProductsFilter from "../components/products/ProductsFilter";
import ProductsShow from "../components/products/ProductShow";
import ProductsFooter from "../components/products/ProductsFooter";
import { useEffect, useReducer, useState } from "react";
import NoProductsFound from "../components/products/NoProductsFound";

const itemsPerPage = 12;
const initialState = {
  category: "all",
  price: "all",
  rating: "all",
  sort: "featured",
};

function reducer(state, action) {
  switch (action.type) {
    case "filter":
      return { ...state, [action.payload.key]: action.payload.value };
    case "reset":
      return initialState;
    default:
      return state;
  }
}

function defaultFilter(initialState) {
  try {
    const saved = localStorage.getItem("filter");
    return saved ? { ...initialState, ...JSON.parse(saved) } : initialState;
  } catch {
    return initialState;
  }
}

const Products = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [pageNumber, setPageNumber] = useState(1);
  const [products, setProducts] = useState(() => {
    return localStorage.getItem("products") !== null
      ? JSON.parse(localStorage.getItem("products"))
      : [];
  });

  const [state, dispatch] = useReducer(reducer, initialState, defaultFilter);

  const [minPrice, maxPrice] =
    state.price === "all" ? [0, Infinity] : state.price.split("-").map(Number);

  const filteredProducts = products.filter((product) => {
    return (
      (state.category === "all" || product.category === state.category) &&
      (state.rating === "all" || product.rating >= Number(state.rating)) &&
      product.price >= minPrice &&
      product.price <= maxPrice
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (state.sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const numOfPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (pageNumber - 1) * itemsPerPage;
  const start = sortedProducts.length ? startIndex + 1 : 0;
  const end = Math.min(itemsPerPage * pageNumber, sortedProducts.length);
  const currentProducts = sortedProducts.slice(startIndex, end);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/products.json");
        const data = await response.json();
        await new Promise((resolve) => setTimeout(resolve, 3000));
        setProducts(data);
        localStorage.setItem("products", JSON.stringify(data));
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  console.log(products);

  const handleProductsPages = (value) => {
    setIsLoading(true);
    if (value === 1) {
      setPageNumber((prev) => (prev < numOfPages ? prev + 1 : prev));
    } else if (value === -1) {
      setPageNumber((prev) => (prev > 1 ? prev - 1 : prev));
    }
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };
  const handleFilter = (action) => {
    dispatch(action);
    setPageNumber(1);
  };
  const isEmpty = !isLoading && currentProducts.length === 0;

  useEffect(() => {
    localStorage.setItem("filter", JSON.stringify(state));
  }, [state]);
  return (
    <>
      <main className="w-full bg-white dark:bg-slate-900 dark:text-slate-50 text-slate-900 transition-all duration-300">
        <div className="max-w-7xl mx-auto container px-15 py-16 max-md:px-6">
          <ProductsHeader
            start={start}
            end={end}
            total={sortedProducts.length}
            isLoading={isLoading}
          />
          <ProductsFilter handleFilter={handleFilter} filter={state} />
          {isEmpty ? (
            <NoProductsFound reset={() => dispatch({ type: "reset" })} />
          ) : (
            <ProductsShow
              isLoading={isLoading}
              currentProducts={currentProducts}
            />
          )}
          {!isEmpty && (
            <ProductsFooter
              pageNumber={pageNumber}
              handleProductsPages={handleProductsPages}
              numOfPages={numOfPages}
            />
          )}
        </div>
      </main>
    </>
  );
};

export default Products;
