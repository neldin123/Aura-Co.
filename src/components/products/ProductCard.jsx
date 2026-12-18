import { IoIosStar } from "react-icons/io";
import { IoIosStarOutline } from "react-icons/io";
import { useCart } from "../../hooks/useCart";
import toast from "react-hot-toast";

const ProductCard = ({ id, name, price, image_url, category, rating }) => {
  const showRating = () => {
    return Array.from({ length: 5 }).map((_, i) =>
      i < rating ? (
        <IoIosStar key={i} color="gold" />
      ) : (
        <IoIosStarOutline key={i} color="gold" />
      ),
    );
  };
  const { addToCart } = useCart();
  function handleAddToCart() {
    addToCart({ id, name, price, image_url, category, rating });
    toast.success("Added Successfully");
  }
  return (
    <div className="p-4 h-full bg-slate-50 dark:bg-slate-800 rounded-xl flex flex-col group transition-all duration-300">
      <div className="relative overflow-hidden rounded-xl w-full shrink-0 aspect-3/4 max-md:aspect-square">
        <div
          style={{ backgroundImage: `url(${image_url})` }}
          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-all duration-300"
        ></div>
      </div>

      <span className="flex items-center mt-4 gap-1">{showRating()}</span>
      <h3 className="font-semibold text-[18px] leading-6 mt-1 line-clamp-2">
        {name}
      </h3>
      <p className="text-[14px] text-[#464555] capitalize dark:text-[#c7c4d7] mb-4">
        {category}
      </p>
      <div className="flex justify-between items-center pt-4 border-t mt-auto border-[#e9edff] dark:border-[#122131]">
        <p className="text-indigo-700 dark:text-indigo-400 font-bold text-[20px]">
          ${price}.00
        </p>
        <button
          aria-label="add to cart"
          className="px-4 py-2 bg-indigo-100 rounded-xl flex items-center gap-2 capitalize hover:text-white hover:bg-indigo-700 dark:text-slate-800 transition-all duration-300 cursor-pointer"
          onClick={handleAddToCart}
        >
          add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
