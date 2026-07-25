import { History, LayoutDashboard, Table, UtensilsCrossed } from "lucide-react";
import React from "react";
import { motion } from "motion/react";

const SideBar = ({ activeSection, setActiveSection }) => {
  return (
    <motion.aside
      className="w-64 bg-white shadow-md p-6 space-y-4"
      initial={{ x: -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
    >
      <div className="text-xl font-bold text-blue-800 mb-6">Dashboard</div>
      <nav className="space-y-2">
        {["orders", "tables", "menu", "history"].map((section) => {
          const icons = {
            orders: LayoutDashboard,
            tables: Table,
            menu: UtensilsCrossed,
            history: History,
          };
          const Icon = icons[section];
          return (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`flex items-center w-full px-3 py-2 rounded hover:bg-blue-100 ${
                activeSection === section ? "bg-blue-200" : ""
              }`}
            >
              <Icon className="w-5 h-5 mr-2" />{" "}
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          );
        })}
      </nav>
    </motion.aside>
  );
};

export default SideBar;
