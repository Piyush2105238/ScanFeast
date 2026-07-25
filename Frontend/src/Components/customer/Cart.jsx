import React, { useState } from "react";
import { createOrder } from "../../api/order.api";

// Props: cart (object: { [itemId]: count }), menu (array of menu items)
const Cart = ({ cart = {},  setCart, menu = [], setShowCart, tableId }) => {
  // Build cart items with details

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const cartItems = Object.entries(cart)
    .map(([itemId, count]) => {
      const item = menu.find((m) => m._id === itemId);
      if (!item) return null;
      return { ...item, count, subtotal: item.price * count };
    })
    .filter(Boolean);

  const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

  const handlePay = async () => {
    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      // Prepare order payload
      const orderData = {
        tableId,
        totalAmount: total,
        items: cartItems.map((item) => ({
          menuItemId: item._id,
          quantity: item.count,
        })),
      };
      const response = await createOrder(orderData);
      // Redirect to payment gateway if payment URL is present
      if (response?.payment?.checkoutPageUrl) {
        window.location.href = response.payment.checkoutPageUrl;
        return;
      }
      setSuccess(true);
      setCart({});
      setShowCart(false);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-white rounded-lg shadow p-10 w-xl h-[70vh] mx-auto mt-8 flex flex-col justify-between overflow-y-auto relative scrollbar-none"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      <button
        className="absolute top-4 right-4 text-3xl text-gray-400 hover:text-gray-700 focus:outline-none"
        onClick={() => setShowCart(false)}
        aria-label="Close cart"
        type="button"
      >
        &times;
      </button>
      <h2 className="text-3xl font-bold mb-6 text-blue-800">Cart</h2>
      {cartItems.length === 0 ? (
        <div className="text-gray-500">No items in cart.</div>
      ) : (
        <>
          <table className="w-full mb-4">
            <thead>
              <tr className="border-b text-xl text-blue-700">
                <th className="text-left py-2">Item</th>
                <th className="text-center py-2">Count</th>
                <th className="text-right py-2">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item._id} className="border-b ">
                  <td className="py-2 font-medium capitalize">{item.name}</td>
                  <td className="text-center py-2 pr-6">{item.count}</td>
                  <td className="text-right py-2 pl-6 font-medium">
                    ₹{item.subtotal.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-right font-bold text-xl mb-6 text-blue-700">
            Total: ₹{total.toFixed(2)}
          </div>
        </>
      )}
      {error && <div className="text-red-500 text-center mb-2">{error}</div>}
      {success && (
        <div className="text-green-600 text-center mb-2">
          Order placed successfully!
        </div>
      )}
      <button
        className="w-full px-8 py-2 bg-green-600 text-white rounded-lg text-xl font-semibold shadow hover:bg-green-700 transition disabled:opacity-50 mt-auto"
        disabled={cartItems.length === 0 || loading}
        onClick={handlePay}
      >
        {loading ? "Placing Order..." : "Pay"}
      </button>
    </div>
  );
};

export default Cart;
