import React, { useEffect, useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import { addMenuItems, getAllMenuItems } from "../api/menu.api";
import AddMenuItemModal from "./AddMenuItemModal";
import MenuItemCard from "./MenuItemCard";
import EditMenuItemsModal from "./EditMenuItemsModal";

// Fallback image for broken/missing images
const FALLBACK_IMAGE = "https://via.placeholder.com/160?text=No+Image";

const Menu = () => {
  const [menu, setMenu] = useState([]);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllMenuItems();
      setMenu(data.menuItems);
    } catch (err) {
      setError("Failed to fetch menu items.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData, showAddItemModal]);

  const handleAddItem = useCallback(async (formData) => {
    try {
      await addMenuItems(formData);
      setShowAddItemModal(false);
    } catch (err) {
      setError("Failed to add menu item.");
    }
  }, []);

  const handleEdit = useCallback((item) => {
    setEditItem(item);
    setShowEditModal(true);
  }, []);
  const handleDelete = useCallback((itemId) => {
    setMenu((prev) => prev.filter((m) => m._id !== itemId));
  }, []);

  const filteredMenu = useMemo(
    () =>
      menu.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.description?.toLowerCase().includes(search.toLowerCase())
      ),
    [menu, search]
  );

  const groupedMenu = useMemo(
    () =>
      filteredMenu.reduce((acc, item) => {
        const catId =
          item.categoryId?._id || item.categoryId || "uncategorized";
        if (!acc[catId]) acc[catId] = { category: item.categoryId, items: [] };
        acc[catId].items.push(item);
        return acc;
      }, {}),
    [filteredMenu]
  );

  return (
    <motion.div
      className="bg-white shadow rounded-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
    >
      <div className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b">
        <h2 className="text-xl font-semibold">Menu Items</h2>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Search items..."
            className="border px-3 py-2 rounded w-full md:w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search menu items"
          />
          <button
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded flex items-center"
            tabIndex={-1}
            aria-hidden="true"
            disabled
          >
            <Search className="w-4 h-4 mr-2" /> Search
          </button>
          <button
            onClick={() => setShowAddItemModal(true)}
            className="bg-blue-600 text-white hover:bg-blue-700 flex items-center px-4 py-2 rounded"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Item
          </button>
        </div>
      </div>
      <div className="p-4">
        {loading ? (
          <div className="text-center text-gray-500">Loading menu items...</div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : Object.entries(groupedMenu).length > 0 ? (
          Object.entries(groupedMenu).map(([catId, { category, items }]) => (
            <div key={catId} className="mb-10">
              <h3 className="text-2xl font-bold mb-4 text-blue-700">
                {category.name.toUpperCase() || "Uncategorized"}
              </h3>
              <div className="flex flex-wrap justify-normal items-stretch gap-4 pb-2 w-full snap-x snap-mandatory">
                {items.map((item, idx) => (
                  <div
                    style={{
                      marginRight: idx === items.length - 1 ? 0 : "1rem",
                    }}
                    key={item._id}
                  >
                    <MenuItemCard
                      item={item}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">
            No menu items found.
          </div>
        )}
      </div>
      <AddMenuItemModal
        isOpen={showAddItemModal}
        onClose={() => setShowAddItemModal(false)}
        onSubmit={handleAddItem}
      />
      <EditMenuItemsModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={async (formData) => {
          if (!editItem) return;
          try {
            // Use editMenuItem API
            const { editMenuItem } = await import("../api/menu.api");
            const updated = await editMenuItem(editItem._id, formData);
            setMenu((prev) =>
              prev.map((m) => (m._id === updated._id ? updated : m))
            );
            setShowEditModal(false);
          } catch (err) {
            setError("Failed to update item.");
          }
        }}
        initialData={editItem}
      />
    </motion.div>
  );
};

export default Menu;
