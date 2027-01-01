import { useCart } from "../../hooks/useCart";

const CartCard = ({ name, id, image, category, quantity, price }) => {
  const { increase, decrease } = useCart();
  return (
    <div className="flex h-32 w-full gap-8 border-b-2 border-white dark:border-[#122131] pb-8 last:border-0">
      <div className="flex justify-between flex-1 items-center">
        <div className="flex gap-4 items-center">
          <div className="h-24 w-24">
            <img
              className="h-full w-full object-cover rounded-lg"
              src={image}
              alt={name}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl">{name}</span>
            <p className="text-gray-400">{category}</p>
            <span className="text-lg font-bold leading-8">
              ${price.toFixed(2)}
            </span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 w-fit px-4 flex gap-4 items-center border border-[#4645544d] text-xl rounded-xl">
          <button className="p-2 text-xl" onClick={() => decrease(id)}>
            -
          </button>
          <span className="p-2">{quantity}</span>
          <button className="p-2 text-xl" onClick={() => increase(id)}>
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartCard;
