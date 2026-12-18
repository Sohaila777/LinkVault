import {
  LuGlobe,
  LuStar,
  LuPencil,
  LuTrash2,
  LuBookmark,
} from "react-icons/lu";
export default function BookmarkCard({
  image,
  domain,
  collection,
  title,
  description,
  isFavorite,
}) {
  return (
    <div className="border border-border dark:bg-[#0F172B] dark:border-[#1D293D] rounded-xl mt-5.25 overflow-hidden flex flex-col h-full">
      <div className="aspect-[2.15/1] bg-[#F1F5F9] w-full shrink-0 overflow-hidden flex items-center justify-center ">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover rounded-t-xl"
          />
        ) : (
          <button className="p-3.75 bg-border rounded-xl">
            <LuBookmark className="w-8 h-8 text-[#64748B]" />
          </button>
        )}
      </div>
      <div className="flex flex-col gap-3 p-4 flex-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-text text-card">
            <LuGlobe />
            {domain}
          </div>
          <span className="text-[11px] text-text bg-[#F1F5F9] dark:bg-[#1D293D] px-2 pt-[1.02px] pb-[2.45px] rounded-[25px]">
            {collection}
          </span>
        </div>
        <h3 className="text-[14px] font-semibold text-[#0F172B] dark:text-[#F1F5F9]">
          {title}
        </h3>
        <p className="text-text text-card">{description}</p>
        <div className="flex items-center justify-end gap-1 pt-2.5 mt-auto pb-4 border-t border-[#F1F5F9] dark:border-[#1D293D]">
          <button
            className="w-7 h-7 bg-[#FFFBEB] dark:bg-[#FE9A0026] flex items-center justify-center rounded-md"
            type="button"
          >
            <LuStar
              className={`${
                isFavorite ? "text-[#FE9A00] fill-[#FFB900]" : "text-[#90A1B9]"
              }`}
            />
          </button>
          <button
            className="w-7 h-7 flex items-center justify-center rounded-md"
            type="button"
          >
            <LuPencil className="text-text" />
          </button>
          <button className="w-7 h-7 flex items-center justify-center rounded-md">
            <LuTrash2 className="text-text" />
          </button>
        </div>
      </div>
    </div>
  );
}
