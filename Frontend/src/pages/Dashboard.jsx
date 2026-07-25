import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { motion } from "motion/react";
import RecentOders from "../Components/RecentOders";
import Menu from "../Components/Menu";
import Tables from "../Components/Tables";
import TopBar from "../Components/TopBar";
import SideBar from "../Components/SideBar";
import OrderHistory from "../Components/OrderHistory";

const Dashboard = () => {

  const [activeSection, setActiveSection] = useState("orders");
  const { restaurant } = useSelector((state) => state.auth);
  const [restaurantData, setRestaurantData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = useCallback(() => {
    // TODO: Implement logout logic (clear auth, redirect, etc.)
    console.log("Logout clicked");
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");
    try {
      setRestaurantData(restaurant);
    } catch (err) {
      setError("Failed to load restaurant data.");
    } finally {
      setLoading(false);
    }
  }, [restaurant]);

  return (
    <motion.div
      className="flex min-h-screen bg-gradient-to-br from-blue-50 to-blue-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <SideBar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content */}
      <motion.main
        className="flex-1 p-8 space-y-6 bg-gray-50 font-sans"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {/* Top Bar */}
        <TopBar restaurantData={restaurantData} handleLogout={handleLogout} />

        {/* Loading/Error State for Restaurant */}
        {loading && (
          <div className="text-center text-gray-500">Loading dashboard...</div>
        )}
        {error && (
          <div className="text-center text-red-500">{error}</div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" aria-label="Dashboard Stats">
          {[
            "Total Sales",
            "Active Tables",
            "Orders Today",
            "Pending Orders",
          ].map((label, index) => (
            <motion.div
              key={label}
              className="bg-white rounded-lg shadow p-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index + 0.4 }}
              tabIndex={0}
              aria-label={label}
            >
              <div className="text-sm text-gray-500">{label}</div>
              <div className="text-2xl font-bold text-gray-800">
                {label === "Total Sales"
                  ? "₹12,345"
                  : label === "Active Tables"
                  ? "5"
                  : label === "Orders Today"
                  ? "32"
                  : "3"}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sections: Orders, Tables, Menu */}
        {activeSection === "orders" && <RecentOders />}
        {activeSection === "tables" && <Tables />}
        {activeSection === "menu" && <Menu />}
        {activeSection === "history" && <OrderHistory />}
      </motion.main>
    </motion.div>
  );
};

export default Dashboard;
