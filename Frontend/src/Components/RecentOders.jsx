import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { useSelector } from "react-redux";
import { getOrdersByRestaurant, getOrderById } from "../api/order.api";
import OrderDetailsModal from "./customer/OrderDetailsModal";

const RecentOders = () => {
  const { restaurant } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getOrdersByRestaurant();
        setOrders(data);
      } catch (err) {
        setError("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [restaurant]);

  return (
    <motion.div
      className="bg-white shadow rounded-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
    >
      <div className="p-4 border-b text-xl font-semibold">Recent Orders</div>
      <div className="overflow-x-auto">
        {loading ? (
          <div className="p-4 text-gray-500">Loading orders...</div>
        ) : error ? (
          <div className="p-4 text-red-500">{error}</div>
        ) : (
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Table No.</th>
                <th className="p-4">Status</th>
                <th className="p-4">Amount</th>

                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-gray-400">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders
                  .filter((order) => order.status !== "served")
                  .reverse()
                  .map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="p-4">ORD{order._id}</td>
                      <td className="p-4">
                        {order.tableId?.tableNumber || "-"}
                      </td>
                      <td className="p-4 capitalize">
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            order.status === "pending"
                              ? "bg-gray-100 text-gray-800"
                              : order.status === "placed"
                              ? "bg-blue-100 text-blue-800"
                              : order.status === "cooking"
                              ? "bg-yellow-100 text-yellow-800"
                              : order.status === "ready"
                              ? "bg-purple-100 text-purple-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4">
                        {order.totalAmount != null
                          ? `₹${order.totalAmount.toFixed(2)}`
                          : "-"}
                      </td>
                      <td className="p-4">
                        <button
                          className="text-blue-600 hover:underline text-sm flex items-center"
                          onClick={async () => {
                            setModalLoading(true);
                            setModalError("");
                            try {
                              const orderDetails = await getOrderById(
                                order._id
                              );
                              setSelectedOrder(orderDetails);
                            } catch (err) {
                              setModalError("Failed to fetch order details");
                            } finally {
                              setModalLoading(false);
                            }
                          }}
                        >
                          <Eye className="w-4 h-4 mr-1" /> View
                        </button>
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        )}
      </div>
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
      {modalLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center text-blue-700 font-semibold">
            Loading order details...
          </div>
        </div>
      )}
      {modalError && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center text-red-600 font-semibold">
            {modalError}
          </div>
        </div>
      )}
    </motion.div>
  );
};
export default RecentOders;
