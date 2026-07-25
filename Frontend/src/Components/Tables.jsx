import { Plus, QrCode } from "lucide-react";
import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { addTable, getAllTable } from "../api/table.api";
import { QRCodeSVG } from "qrcode.react";

const Tables = () => {
  const [tables, setTables] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTableNumber, setNewTableNumber] = useState("");
  const [addError, setAddError] = useState("");

  const handleAddTable = async () => {
    setAddError("");
    try {
      await addTable(newTableNumber);
      setShowAddModal(false);
      setNewTableNumber("");
    } catch (error) {
      setAddError(
        error?.response?.data.message ||
          "Failed to add table. Please try again."
      );
    }
  };

  const fetchdata = async () => {
    const data = await getAllTable();
    setTables(data.tables);
  };
  useEffect(() => {
    fetchdata();
  }, [tables]);

  return (
    <motion.div
      className="bg-white shadow rounded-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
    >
      <div className="p-4 flex justify-between items-center border-b">
        <h2 className="text-xl font-semibold">Manage Tables</h2>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded flex items-center hover:bg-blue-700"
          onClick={() => setShowAddModal(true)}
        >
          <Plus className="w-4 h-4 mr-2" /> Add Table
        </button>
      </div>
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-4">Add Table</h3>
            {addError && (
              <div className="mb-2 text-red-600 text-sm font-medium">
                {addError}
              </div>
            )}
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Table Number
            </label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={newTableNumber}
              onChange={(e) => setNewTableNumber(e.target.value)}
              placeholder="Enter table number"
              min={1}
            />
            <div className="flex justify-end space-x-2">
              <button
                className="px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
                onClick={() => {
                  setShowAddModal(false);
                  setNewTableNumber("");
                }}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                onClick={handleAddTable}
                disabled={!newTableNumber}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...tables]
          .sort((a, b) => a.tableNumber - b.tableNumber)
          .map((table) => (
            <div
              key={table.tableNumber}
              className="border p-4 rounded shadow-sm"
            >
              <div className="flex justify-between items-center">
                <span className="font-semibold">Table {table.tableNumber}</span>
                <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                  QR Linked
                </span>
              </div>
              <button className="mt-3 w-full bg-gray-100 hover:bg-gray-200 text-sm py-2 rounded flex items-center justify-center">
                <QrCode className="w-4 h-4 mr-2" /> Regenerate QR
              </button>
              <a
                href={`/menu/${table._id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex mt-2 w-full items-center justify-center"
                title="Open table link"
              >
                <QRCodeSVG
                  value={`${import.meta.env.VITE_API_BASE_URL}/menu/${
                    table._id
                  }`}
                />
              </a>
            </div>
          ))}
      </div>
    </motion.div>
  );
};
export default Tables;
