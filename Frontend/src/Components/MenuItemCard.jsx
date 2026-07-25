import { Edit, Trash2 } from "lucide-react";
import React, { useState } from "react";

import { deleteMenuItem, changeMenuItemAvailability } from "../api/menu.api";

const MenuItemCard = React.memo(({ item, onEdit, onDelete }) => {
  const [imgSrc, setImgSrc] = useState(item.image_url);
  const [available, setAvailable] = useState(item.isAvailable);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEdit = () => {
    if (onEdit) onEdit(item);
  };

  const handleDelete = async () => {
    setLoading(true);
    setError("");
    try {
      await deleteMenuItem(item._id);
      if (onDelete) onDelete(item._id);
    } catch (err) {
      setError("Failed to delete item");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAvailability = async () => {
    setAvailable((prev) => !prev);
    try {
      await changeMenuItemAvailability(item._id, !available);
    } catch (err) {
      setAvailable((prev) => !prev);
      setError("Failed to update availability");
    }
  };

  return (
    <div
      key={item._id}
      className="bg-white w-[37vw] flex-shrink-0 rounded-xl shadow-lg overflow-hidden items-center flex flex-row hover:scale-105 transition-transform duration-200 snap-start p-6 relative"
    >
      <div className="flex items-center justify-center w-40 h-40">
        <img
          src={imgSrc}
          alt={item.name}
          className="w-40 h-40 object-cover flex-shrink-0 rounded-lg"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />
      </div>
        {item.isVegetarian && (
          <span
            className="absolute right-6 top-6 px-2 py-1 rounded text-xs font-semibold z-10 bg-green-100 text-green-700"
          >
            Veg
          </span>
        )}
        <div className="p-4 flex flex-row flex-1 gap-8">
          <div className="flex-[2_2_0%] min-w-0">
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
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={handleToggleAvailability}
                type="button"
                className="ml-2 relative inline-flex items-center h-6 rounded-full w-12 focus:outline-none transition"
                aria-pressed={available}
              >
                <span
                  className={`${
                    available ? "bg-emerald-500" : "bg-rose-500"
                  } absolute h-6 w-12 rounded-full transition-colors duration-200`}
                />
                <span
                  className={`${
                    available ? "translate-x-6" : "translate-x-0"
                  } inline-block w-6 h-6 transform bg-white rounded-full shadow transition-transform duration-200`}
                />
                <span className="sr-only">Toggle availability</span>
              </button>
              <span
                className={`px-2 py-1 rounded text-xs ${
                  available
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {available ? "Available" : "Unavailable"}
              </span>
            </div>
            {error && <div className="text-xs text-red-500 mt-1">{error}</div>}
          </div>
          <div className="flex flex-col gap-2 justify-center items-end flex-[1_1_0%] min-w-[120px]">
            <button
              onClick={handleEdit}
              className="relative flex items-center px-3 py-1 h-8 min-w-[90px] text-blue-400  rounded-lg shadow hover:bg-blue-100 transition text-sm font-semibold focus:outline-none focus:ring-2  before:content-[''] before:absolute before:inset-0  before:opacity-20 before:rounded-lg before:-z-10"
              disabled={loading}

            >
              <Edit className="w-5 h-5 mr-2" /> Edit
            </button>
            <button
              onClick={handleDelete}
              className="relative flex items-center px-3 py-1 h-8 min-w-[90px] text-red-500  rounded-lg shadow hover:bg-red-300 transition text-sm font-semibold focus:outline-none focus:ring-2  before:content-[''] before:absolute before:inset-0  before:opacity-20 before:rounded-lg before:-z-10"
              disabled={loading}
            >
              <Trash2 className="w-5 h-5 mr-2" /> Delete
            </button>
          </div>
        </div>
    </div>
  );
});
export default MenuItemCard;
