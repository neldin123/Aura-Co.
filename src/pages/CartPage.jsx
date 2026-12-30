import CartCard from "../components/Cart/CartCard";
import { useCart } from "../hooks/useCart";

const CartPage = () => {
  const { cart } = useCart();
  return (
    <main className="w-full bg-white dark:bg-slate-900 dark:text-slate-50 text-slate-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-15 py-16 max-md:px-6">
        <div>
          <div>
            {cart.map((product) => {
              return (
                <CartCard
                  key={product.id}
                  name={product.name}
                  category={product.category}
                  image={product.image_url}
                  quantity={product.quantity}
                />
              );
            })}
          </div>
          <div></div>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
