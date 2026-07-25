import React, { useEffect, useState } from "react";
import { getAllCategory } from "../api/category.api";

const EditMenuItemsModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: initialData?.price || "",
    isVegetarian: initialData?.isVegetarian || false,
    categoryId: initialData?.categoryId?._id || initialData?.categoryId || "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      getAllCategory()
        .then((data) => setCategories(data.categories || []))
        .catch(() => setCategories([]))
        .finally(() => setLoading(false));
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && initialData) {
      setForm({
        name: initialData.name || "",
        description: initialData.description || "",
        price: initialData.price || "",
        isVegetarian: initialData.isVegetarian || false,
        categoryId: initialData.categoryId?._id || initialData.categoryId || "",
      });
      setImage(null);
      setError("");
    }
  }, [isOpen, initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === "categoryId") {
          // If value is empty, use initialData's categoryId
          let catId = value;
          if (!catId) {
            catId = initialData?.categoryId?._id || initialData?.categoryId || "";
          }
          formData.append(key, typeof catId === "object" && catId?._id ? catId._id : catId);
        } else {
          formData.append(key, value);
        }
      });
      if (image) formData.append("image", image);
      await onSubmit(formData);
    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to update item. Please try again."
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-60 w-screen h-screen left-0 top-0">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
        <button
          className="absolute text-2xl cursor-pointer top-2 right-2 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-4">Edit Menu Item</h2>
        {error && (
          <div className="mb-4 text-red-600 bg-red-100 border border-red-300 rounded px-3 py-2">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-sm font-medium mb-1">Price</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
              />
            </div>
            <div className="flex items-center justify-center pr-6 pt-4 text-3xl">
              <input
                type="checkbox"
                name="isVegetarian"
                checked={form.isVegetarian}
                onChange={handleChange}
                className="mr-2"
              />
              <label className="text-sm font-medium">Vegetarian</label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
            >
              <option value="">Select a category</option>
              {loading ? (
                <option>Loading...</option>
              ) : (
                categories.map((cat) => (
                  <option key={cat._id} value={cat._id} className="capitalize">
                    {cat.name}
                  </option>
                ))
              )}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
            />
          </div>
          <div className="flex justify-end mt-2">
            <button
              type="button"
              onClick={onClose}
              className="mr-2 px-4 py-2 bg-gray-200 rounded cursor-pointer hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white cursor-pointer rounded hover:bg-blue-700"
            >
              Update Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditMenuItemsModal;
