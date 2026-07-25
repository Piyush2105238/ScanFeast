import React from "react";

const OrderDetailsModal = ({ order, onClose }) => {
  if (!order) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg relative">
        <button
          className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-gray-700 focus:outline-none"
          onClick={onClose}
          aria-label="Close order details"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-4 text-blue-800">Order Details</h2>
        <div className="mb-2">
          <b>Order ID: </b> ORD{order._id}
        </div>
        <div className="mb-2 ">
          <b>Table No: </b> {order.tableId?.tableNumber || "-"}
        </div>
        <div className="mb-2 font-medium capitalize">
          <b>Status: </b> {order.status}
        </div>
        <div className="mb-2">
          <b>Created At: </b>{" "}
          {order.createdAt ? new Date(order.createdAt).toLocaleString() : "-"}
        </div>

        {/* Payment Details Section (like PaymentStatus) */}
        {order.payment && (
          <div className="mb-4">
            <div className="mt-2 space-y-1">
              <div>
                <b>Merchant Order ID:</b> {order.payment.merchantOrderId || "-"}
              </div>
              <div>
                <b>PhonePe Order ID:</b> {order.payment.phonePeOrderId || "-"}
              </div>
              <div>
                <b>Payment Status:</b> {order.payment.paymentStatus || "-"}
              </div>
              <div>
                <b>Transaction ID:</b> {order.payment.transactionId || "-"}
              </div>
              <div>
                <b>Payment Mode:</b> {order.payment.paymentMode || "-"}
              </div>
            </div>
          </div>
        )}
        <div className="mb-4">
          <b>Items:</b>
          <div className="overflow-x-auto mt-2">
            <table className="min-w-full text-sm border border-gray-200">
              <thead>
                <tr className="bg-gray-100 text-blue-800">
                  <th className="px-3 py-2 text-left font-semibold">Name</th>
                  <th className="px-3 py-2 text-center font-semibold">
                    Quantity
                  </th>
                  <th className="px-3 py-2 text-right font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {order.items?.map((item, idx) => (
                  <tr key={idx} className="border-t border-gray-100">
                    <td className="px-3 py-2 capitalize font-medium">
                      {item.menuItemId?.name || "Item"}
                    </td>
                    <td className="px-3 py-2 text-center">{item.quantity}</td>
                    <td className="px-3 py-2 text-right">
                      ₹
                      {item.menuItemId?.price != null
                        ? item.menuItemId.price
                        : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td
                    colSpan="2"
                    className="px-3 py-2 text-blue-700 text-lg text-right font-bold"
                  >
                    Total:
                  </td>
                  <td className="px-3 py-2 text-right text-blue-700 text-lg font-bold">
                    ₹{order.totalAmount != null ? order.totalAmount : "-"}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
