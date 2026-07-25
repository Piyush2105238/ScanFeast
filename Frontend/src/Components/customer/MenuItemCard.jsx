import { Edit, Minus, Plus, Trash2 } from "lucide-react";
import React, { useState } from "react";

const MenuItemCard = React.memo(({ item, count = 0, onAdd, onRemove }) => {
  const [imgSrc, setImgSrc] = useState(item.image_url);

  return (
    <div
      key={item._id}
      className="bg-white w-[29.7vw] min-w-[460px] flex-shrink-0 rounded-xl shadow-lg overflow-hidden items-center flex flex-row hover:scale-105 transition-transform duration-200 snap-start p-6 relative"
    >
      {item.isVegetarian ? (
        <span className="absolute right-6 top-6 z-10 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">
          Veg
        </span>
      ) : (
        <span className="absolute right-6 top-6 z-10 bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-semibold">
          Non-Veg
        </span>
      )}
      <div className="flex items-center justify-center w-40 h-40">
        <img
          src={imgSrc}
          alt={item.name}
          className="w-40 h-40 object-cover flex-shrink-0 rounded-lg"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-bold mb-1 capitalize" title={item.name}>
          {item.name.length > 30 ? item.name.slice(0, 30) + "…" : item.name}
        </h3>
        <p
          className="text-gray-600 mb-2 text-sm flex-1 capitalize"
          title={item.description}
        >
          {item.description?.length > 60
            ? item.description.slice(0, 60) + "…"
            : item.description}
        </p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-blue-700 font-bold text-lg">₹{item.price}</span>
        </div>

        <div className="flex gap-2 mt-4 items-center">
          {item.isAvailable ? (
            <button
              onClick={onAdd}
              className="relative flex items-center px-3 py-1 h-8 text-blue-400  rounded-lg shadow hover:bg-blue-100 transition text-sm font-semibold focus:outline-none focus:ring-2  before:content-[''] before:absolute before:inset-0  before:opacity-20 before:rounded-lg before:-z-10"
            >
              <Plus className="w-5 h-5 mr-2" /> Add
            </button>
          ) : (
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm font-semibold">
              Unavailable
            </span>
          )}
          {count > 0 && (
            <>
              <span className="px-3 py-1 bg-gray-100 rounded text-sm font-semibold">
                {count}
              </span>
              <button
                onClick={onRemove}
                className="relative flex items-center px-3 py-1 h-8 text-red-500  rounded-lg shadow hover:bg-red-300 transition text-sm font-semibold focus:outline-none focus:ring-2  before:content-[''] before:absolute before:inset-0  before:opacity-20 before:rounded-lg before:-z-10"
              >
                <Minus className="w-5 h-5 mr-2" /> Remove
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
});
export default MenuItemCard;
