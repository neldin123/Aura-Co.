import { useReducer } from "react";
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
  const [cart, dispatch] = useReducer(cartReducer, []);
  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
