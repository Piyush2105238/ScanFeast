import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import paymentStatusRoute from "../../routes/paymentStatus.route.jsx";
import { getOrderById, createOrder } from "../../api/order.api.jsx";
import { getPaymentStatus } from "../../api/payment.api.jsx";
import OrderProgressBar from "../../Components/customer/OrderProgress.jsx";

const PaymentStatus = () => {
  const navigate = useNavigate();
  const search = useSearch({ from: paymentStatusRoute.id });
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [orderId, setOrderId] = useState(search.orderId);
  const merchantOrderId = search.merchantOrderId;
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState(null);

  // --- Modular async functions ---
  const fetchPaymentStatus = async (merchantOrderId) => {
    if (!merchantOrderId) return null;
    try {
      const paymentData = await getPaymentStatus(merchantOrderId);
      setPaymentStatus(
        paymentData.state || paymentData.status || paymentData.paymentStatus || "Unknown"
      );
      setPaymentDetails(paymentData);
      return paymentData;
    } catch (err) {
      setError("Failed to fetch payment status.");
      setPaymentStatus("Unknown");
      setPaymentDetails(null);
      return null;
    }
  };

  const fetchOrder = async (orderId) => {
    if (!orderId) return null;
    try {
      const orderData = await getOrderById(orderId);
      setOrder(orderData.order || orderData);
      return orderData.order || orderData;
    } catch (err) {
      setError("Failed to fetch order details.");
      return null;
    }
  };

  const createOrderIfNeeded = async (cart, tableId, menu, paymentData) => {
    if (!cart || !tableId || !menu || !paymentData) return null;
    const cartItems = Object.entries(cart)
      .map(([itemId, count]) => {
        const item = menu.find((m) => m._id === itemId);
        if (!item) return null;
        return { ...item, count, subtotal: item.price * count };
      })
      .filter(Boolean);
    if (cartItems.length === 0) return null;
    const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
    let transactionId = null;
    let paymentMode = null;
    if (Array.isArray(paymentData.paymentDetails) && paymentData.paymentDetails.length > 0) {
      transactionId = paymentData.paymentDetails[0].transactionId || null;
      paymentMode = paymentData.paymentDetails[0].paymentMode || null;
    }
    const orderPayload = {
      tableId,
      totalAmount: total,
      items: cartItems.map((item) => ({
        menuItemId: item._id,
        quantity: item.count,
      })),
      payment: {
        merchantOrderId,
        paymentStatus:
          paymentData.state || paymentData.status || paymentData.paymentStatus,
        transactionId,
        paymentMode,
        phonePeOrderId: merchantOrderId,
        paymentDetails: paymentData.paymentDetails || [],
      },
    };
    try {
      const createdOrder = await createOrder(orderPayload);
      setOrder(createdOrder.order || createdOrder);
      sessionStorage.removeItem("cart");
      sessionStorage.removeItem("tableId");
      sessionStorage.removeItem("menu");
      const newOrderId = createdOrder.order?._id || createdOrder._id;
      setOrderId(newOrderId);
      // Refetch order details after creation
      const latestOrder = await fetchOrder(newOrderId);
      return latestOrder;
    } catch (err) {
      setError("Failed to create order.");
      return null;
    }
  };

  // --- Main effect ---
  useEffect(() => {
    let isMounted = true;
    const run = async (
      attempt = 1,
      maxAttempts = 10,
      delayMs = 2000
    ) => {
      try {
        // Edge: missing merchantOrderId
        if (!merchantOrderId) {
          setError("Missing payment reference. Please retry from menu.");
          return;
        }
        const paymentData = await fetchPaymentStatus(merchantOrderId);
        if (!paymentData) return;

        // Edge: payment failed
        if (["FAILED", "FAILED_PAYMENT"].includes(paymentData.state) || ["FAILED", "FAILED_PAYMENT"].includes(paymentData.status)) {
          sessionStorage.setItem("showCartModal", "true");
          setError("Payment failed. Please review your cart and try again.");
          const tableId = sessionStorage.getItem("tableId") || "";
          navigate({ to: "/menu/" + tableId });
          return;
        }

        // Edge: payment details missing, retry
        if (!Array.isArray(paymentData.paymentDetails) || paymentData.paymentDetails.length === 0) {
          if (attempt < maxAttempts) {
            setTimeout(() => run(attempt + 1, maxAttempts, delayMs), delayMs);
            return;
          }
          setError("Payment details not available. Please contact support.");
          setLoading(false);
          return;
        }

        // Edge: orderId present, just fetch order
        if (orderId) {
          await fetchOrder(orderId);
          return;
        }

        // Edge: create order if needed
        const cart = JSON.parse(sessionStorage.getItem("cart"));
        const tableId = sessionStorage.getItem("tableId");
        const menu = JSON.parse(sessionStorage.getItem("menu"));
        if (!cart || !tableId || !menu) {
          setError("Session expired or missing cart/table/menu info. Please start your order again.");
          const tableId = sessionStorage.getItem("tableId") || "";
          navigate({ to: "/menu/" + tableId });
          return;
        }
        await createOrderIfNeeded(cart, tableId, menu, paymentData);
      } catch (err) {
        setError("Failed to fetch or create order/payment details.");
        const tableId = sessionStorage.getItem("tableId") || "";
        navigate({ to: "/menu/" + tableId });
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    run();
    return () => { isMounted = false; };
  }, [orderId, merchantOrderId]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4 text-blue-800">
          Payment Status
        </h2>
        {/* Modular Order Progress UI */}
        {order?.status && <OrderProgressBar status={order.status} />}
        {loading ? (
          <div className="text-gray-500">Loading payment details...</div>
        ) : error ? (
          <div className="text-red-500">{error}</div>
        ) : (
          <>
            <div className="mb-2">
              <b>Order ID:</b> ORD{order?._id || orderId}
            </div>
            <div className="mb-2">
              <b>Merchant Order ID:</b> {merchantOrderId || "-"}
            </div>

            <div className="mb-2">
              <b>Table No:</b> {order?.tableId?.tableNumber || "-"}
            </div>

            {paymentDetails && (
              <>
                <div className="mb-2 ">
                  <b>Payment State:</b> {paymentDetails.state || "-"}
                </div>

                <div className="list-disc mt-2">
                  {Array.isArray(paymentDetails.paymentDetails) &&
                  paymentDetails.paymentDetails.length > 0 ? (
                    paymentDetails.paymentDetails.map((pd, idx) => (
                      <div key={idx} className="mb-1">
                        <div>
                          <b>Mode:</b> {pd.paymentMode || "-"}
                        </div>
                        <div>
                          <b>Transaction ID:</b> {pd.transactionId || "-"}
                        </div>

                        <div>
                          <b>Timestamp:</b>{" "}
                          {pd.timestamp
                            ? new Date(pd.timestamp).toLocaleString()
                            : "-"}
                        </div>
                        {pd.errorCode && (
                          <div>
                            <b>Error Code:</b> {pd.errorCode}
                          </div>
                        )}
                        {pd.detailedErrorCode && (
                          <div>
                            <b>Detailed Error:</b> {pd.detailedErrorCode}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <li>No payment attempts found.</li>
                  )}
                </div>
              </>
            )}
            <div className="mb-4">
              <b>Items:</b>
              <div className="overflow-x-auto mt-2">
                <table className="min-w-full text-sm border border-gray-200">
                  <thead>
                    <tr className="bg-gray-100 text-blue-800">
                      <th className="px-3 py-2 text-left font-semibold">
                        Name
                      </th>
                      <th className="px-3 py-2 text-center font-semibold">
                        Quantity
                      </th>
                      <th className="px-3 py-2 text-right font-semibold">
                        Price
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items?.map((item, idx) => (
                      <tr key={idx} className="border-t border-gray-100">
                        <td className="px-3 py-2 capitalize font-medium">
                          {item.menuItemId?.name || "Item"}
                        </td>
                        <td className="px-3 py-2 text-center">
                          {item.quantity}
                        </td>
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
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentStatus;
