import ProductsHeader from "../components/products/ProductsHeader";
import ProductsFilter from "../components/products/ProductsFilter";
import ProductsShow from "../components/products/ProductShow";
import ProductsFooter from "../components/products/ProductsFooter";
import { useEffect, useReducer, useState } from "react";

const itemsPerPage = 12;
const initialState = {
  category: "all",
  price: "all",
  rating: "all",
  sort: "featured",
};

function reducer(state, action) {
  switch (action.type) {
    case "apparel":
      return { ...initialState, category: action.payload };
    case "accessories":
      return { ...initialState, category: action.payload };
    case "footwear":
      return { ...initialState, category: action.payload };
    case "perfumes":
      return { ...initialState, category: action.payload };
    case "under 500$":
      return { ...initialState, price: action.payload };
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
  // const [filter, setFilter] = useState(() => {
  //   return localStorage.getItem("filter") !== null
  //     ? JSON.parse(localStorage.getItem("filter"))
  //     : { category: "all", price: "all", rating: "all", sort: "featured" };
  // });
  const [state, dispatch] = useReducer(reducer, initialState);
  const numOfPages = Math.ceil(products.length / itemsPerPage);
  const start = (pageNumber - 1) * itemsPerPage + 1;
  const end = Math.min(itemsPerPage * pageNumber, products.length);
  const currentProducts = products.slice(start - 1, end);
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
  return (
    <>
      <main className="w-full bg-white dark:bg-slate-900 dark:text-slate-50 text-slate-900 transition-all duration-300">
        <div className="max-w-7xl mx-auto container px-15 py-16 max-md:px-6">
          <ProductsHeader
            start={start}
            end={end}
            total={products.length}
            isLoading={isLoading}
          />
          <ProductsFilter dispatch={dispatch} />
          <ProductsShow
            isLoading={isLoading}
            currentProducts={currentProducts}
          />
          <ProductsFooter
            pageNumber={pageNumber}
            handleProductsPages={handleProductsPages}
            numOfPages={numOfPages}
          />
        </div>
      </main>
    </>
  );
};

export default Products;
