import { MdErrorOutline } from "react-icons/md";

const NoProductsFound = ({ reset }) => {
  return (
    <div className="flex items-center flex-col gap-4 h-[50dvh] justify-center">
      <MdErrorOutline size={60} />
      <p className="text-2xl">No Products Match</p>
      <span>Try Changing or Reseting Filters</span>
      <button
        className="bg-indigo-500 text-white py-2 px-4 cursor-pointer rounded-xl hover:bg-indigo-700 transition-colors duration-300"
        type="button"
        aria-label="Reset filters"
        title="Reset filters"
        onClick={reset}
      >
        Reset
      </button>
    </div>
  );
};

export default NoProductsFound;
