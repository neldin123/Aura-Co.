import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ProductCardSkeleton = () => {
  return (
    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl flex flex-col justify-center">
      {/* الصورة */}
      <div className="relative m-auto rounded-xl w-full aspect-3/4 max-md:aspect-square overflow-hidden">
        <Skeleton
          containerClassName="absolute inset-0 block"
          className="!h-full !w-full !rounded-none"
        />
      </div>

      {/* النجوم */}
      <div className="flex items-center mt-4 gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} circle width={16} height={16} />
        ))}
      </div>

      {/* الاسم (leading-6 = 24px) */}
      <div className="mt-1 h-6">
        <Skeleton width="80%" height={18} />
      </div>

      {/* الكاتيجوري (14px text) */}
      <div className="mb-4">
        <Skeleton width="45%" height={14} />
      </div>

      {/* السعر والزرار */}
      <div className="flex justify-between items-center pt-4 border-t border-[#e9edff] dark:border-[#122131]">
        <Skeleton width={70} height={28} />
        <Skeleton width={85} height={40} borderRadius={12} />
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
