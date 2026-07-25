import { LogOut } from "lucide-react";
import React from "react";

const TopBar = ({ restaurantData, handleLogout }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-5xl text-blue-800 font-bold capitalize">
          {restaurantData?.name}
        </h1>
        <p className="text-normal mt-2 text-gray-500">
          Manage your orders, tables, and menu with ease.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="text-red-600 hover:text-red-800 flex items-center"
        >
          <LogOut className="w-5 h-5 mr-2" /> Logout
        </button>
      </div>
    </div>
  );
};

export default TopBar;
