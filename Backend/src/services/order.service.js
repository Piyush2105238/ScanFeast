import {
  createOrder,
  deleteOrder,
  findOrderById,
  findOrdersByRestaurantId,
  updateOrderStatus,
} from "../dao/order.dao.js";
import { findTableById } from "../dao/table.dao.js";
import { initiatePayment } from "../utils/phonePe.js";

export const createOrderService = async (orderData) => {
  try {
    const table = await findTableById(orderData.tableId);
    if (!table) {
      throw new Error("Table not found");
    }

    // Idempotency check: if merchantOrderId exists, return existing order
    const merchantOrderId = orderData?.payment?.merchantOrderId;
    if (merchantOrderId) {
      const existingOrder = await findOrderByMerchantOrderId(merchantOrderId);
      if (existingOrder) {
        return {
          order: existingOrder,
          payment: {},
          message: "Order already exists for this payment.",
        };
      }
    }

    const newOrderData = {
      ...orderData,
      restaurantId: table.restaurantId,
      status: "pending", // Set initial status to pending
    };
    const order = await createOrder(newOrderData);
    if(!order) {
      throw new Error("Error creating order");
    }

    const amountInPaise = Math.round(order.totalAmount * 100);
    const paymentInit = await initiatePayment(amountInPaise, order._id);

    return {
      order,
      payment: paymentInit,
      message: "Order created with pending status. Redirect user to payment page.",
    };
  } catch (error) {
    throw new Error("Error creating order and initiating payment: " + error.message);
  }
};

export const findOrderByIdService = async (orderId) => {
  try {
    const order = await findOrderById(orderId);
    return order;
  } catch (error) {
    throw new Error("Error finding order: " + error.message);
  }
};
export const findOrdersByRestaurantIdService = async (restaurantId) => {
  try {
    const orders = await findOrdersByRestaurantId(restaurantId);
    return orders;
  } catch (error) {
    throw new Error("Error finding orders: " + error.message);
  }
};

export const updateOrderStatusService = async (orderId, status) => {
  try {
    const updatedOrder = await updateOrderStatus(orderId, status);
    return updatedOrder;
  } catch (error) {
    throw new Error("Error updating order status: " + error.message);
  }
};
export const deleteOrderService = async (orderId) => {
  try {
    const deletedOrder = await deleteOrder(orderId);
    return deletedOrder;
  } catch (error) {
    throw new Error("Error deleting order: " + error.message);
  }
};
