import { MdErrorOutline } from "react-icons/md";
import { Link } from "react-router-dom";
const NoProductsInCard = () => {
  return (
    <div className="h-full lg:col-span-8 rounded-xl dark:bg-slate-800 bg-indigo-50 p-8 overflow-hidden flex flex-col justify-center items-center gap-8">
      <MdErrorOutline size={50} />
      <span className="text-2xl">The Cart is Empty</span>
      <button className="rounded-xl border-2 border-indigo-600 p-2 text-indigo-600 transition-colors duration-300 text-xl hover:bg-indigo-600 hover:text-slate-50 cursor-pointer">
        <Link to={"/products"}>return to products</Link>
      </button>
    </div>
  );
};

export default NoProductsInCard;
