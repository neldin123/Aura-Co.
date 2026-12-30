import { useEffect, useReducer } from "react";
import { CartContext } from "./CartContext";

function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const isExist = state.find((product) => product.id === action.payload.id);
      if (isExist) {
        return state.map((product) => {
          return product.id === action.payload.id
            ? { ...product, quantity: product.quantity + 1 }
            : product;
        });
      } else return [...state, { ...action.payload, quantity: 1 }];
    }
    case "increase": {
      return state.map((product) => {
        return product.id === action.payload
          ? {
              ...product,
              quantity: product.quantity + 1,
            }
          : product;
      });
    }
    case "decrease": {
      return state
        .map((product) => {
          return product.id === action.payload
            ? {
                ...product,
                quantity: product.quantity - 1,
              }
            : product;
        })
        .filter((product) => {
          return product.quantity > 0;
        });
    }
    case "remove": {
      return state.filter((product) => {
        return product.id !== action.payload;
      });
    }
    default:
      return state;
  }
}
export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, [], () => {
    try {
      const localCart = localStorage.getItem("cart");
      return localCart !== null ? JSON.parse(localCart) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    console.log(cart);
  }, [cart]);
  const addToCart = (product) => {
    dispatch({ type: "add", payload: product });
  };
  const increase = (id) => {
    dispatch({ type: "increase", payload: id });
  };
  const decrease = (id) => {
    dispatch({ type: "decrease", payload: id });
  };
  const removeFromCart = (id) => {
    dispatch({ type: "remove", payload: id });
  };
  const totalPrice = cart.reduce(
    (sum, curr) => sum + curr.price * curr.quantity,
    0,
  );

  const totalItems = cart.reduce((sum, curr) => sum + curr.quantity, 0);
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increase,
        decrease,
        removeFromCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
