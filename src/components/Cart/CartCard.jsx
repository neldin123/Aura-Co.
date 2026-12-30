import { useCart } from "../../hooks/useCart";

const CartCard = ({ name, id, image, category, quantity }) => {
  const { increase, decrease } = useCart();
  return (
    <div className="flex h-32 w-full gap-8 border-b-2 border-white dark:border-[#122131] pb-8 last:border-0">
      <img className="bg-cover rounded-lg" src={image} alt={name} />
      <div className="flex justify-between">
        <div className="flex gap flex-col">
          <span className="text-2xl">{name}</span>
          <p className="text-gray-400">{category}</p>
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
