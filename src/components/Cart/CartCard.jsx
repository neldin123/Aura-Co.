import { useCart } from "../../hooks/useCart";

const CartCard = ({ name, id, image, category, quantity }) => {
  const { increase, decrease } = useCart();
  return (
    <div className="rounded-xl">
      <div>
        <img src={image} alt={name} />
      </div>
      <div>
        <div>
          <span>{name}</span>
          <p>{category}</p>
        </div>
        <div>
          <button onClick={() => decrease(id)}>-</button>
          <span>{quantity}</span>
          <button onClick={() => increase(id)}>+</button>
        </div>
      </div>
    </div>
  );
};

export default CartCard;
