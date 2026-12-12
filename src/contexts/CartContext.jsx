import { useReducer } from "react";
import { CartContext } from "./CartContext";

function cartReducer(state, action) {
  switch (action.type) {
    case "add":
      if (action.payload.key >= 1);
  }
}
export const CartProvider = () => {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return;
};
