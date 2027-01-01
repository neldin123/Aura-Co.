import { Link } from "react-router-dom";
import CartCard from "../components/Cart/CartCard";
import NoProductsInCard from "../components/Cart/NoProductsInCard";
import { useCart } from "../hooks/useCart";

const tax = 0.15;
const isCartEmpty = (cart) => {
  if (cart.length !== 0) {
    return (
      <div className="lg:col-span-8 rounded-xl dark:bg-slate-800 bg-indigo-50 p-8 pb-0 overflow-hidden flex flex-col gap-8">
        {cart.map((product) => {
          return (
            <CartCard
              key={product.id}
              id={product.id}
              name={product.name}
              category={product.category}
              image={product.image_url}
              quantity={product.quantity}
              price={product.price}
            />
          );
        })}
      </div>
    );
  } else {
    return <NoProductsInCard />;
  }
};
const CartPage = () => {
  const { cart, totalItems, totalPrice } = useCart();
  return (
    <main className="w-full bg-white dark:bg-slate-900 dark:text-slate-50 text-slate-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-15 py-16 max-md:px-6">
        <div className="flex gap-2 items-end">
          <h1 className="text-4xl mt-4 font-bold">Your Shopping Cart</h1>
          <p className="text-2xl">({totalItems} items)</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8 items-start">
          {isCartEmpty(cart)}
          <div className="lg:col-span-4 rounded-xl dark:bg-slate-800 bg-indigo-50 p-8 overflow-hidden flex flex-col">
            <h2 className="text-2xl border-b-2 border-white dark:border-[#122131] pb-6">
              Order Summary
            </h2>
            <div className="border-b-2 border-white dark:border-[#122131]">
              <div className="flex justify-between items-center my-4 font-bold">
                <span>Subtotal</span>
                <span>${totalPrice}.00</span>
              </div>
              <div className="flex justify-between items-center my-4 font-bold">
                <span>Taxes</span>
                <span>15%</span>
              </div>
              <div className="flex justify-between items-center my-4 font-bold">
                <span>Shipping</span>
                <span>free</span>
              </div>
            </div>
            <div className="flex justify-between items-center mt-6 mb-10 font-bold text-2xl">
              <span>Total</span>
              <span>${totalPrice + totalPrice * tax}.00</span>
            </div>
            <button className="rounded-xl border-2 border-indigo-600 p-2 text-indigo-600 transition-colors duration-300 text-xl hover:bg-indigo-600 hover:text-slate-50 cursor-pointer">
              <Link to={"/checkout"}>Go to Checkout</Link>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
