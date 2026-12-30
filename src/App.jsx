import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./layout/Header";
import Home from "./pages/Home";
import { useEffect, useState } from "react";
import Footer from "./layout/Footer";
import ScrolltoHash from "./components/logic/ScrolltoHash";
import Products from "./pages/Products";
import CheckoutPage from "./pages/CheckoutPage";
import CartPage from "./pages/CartPage";

const App = () => {
  const [isDark, setIsDark] = useState(() => {
    const theme = localStorage.getItem("isDark");
    return theme !== null ? JSON.parse(theme) : false;
  });
  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("isDark", JSON.stringify(isDark));
  }, [isDark]);
  return (
    <>
      <Header isDark={isDark} toggleTheme={toggleTheme} />
      <ScrolltoHash />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
