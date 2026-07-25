
import OrderModel from "../models/order.model.js";

export const updateOrderWithPayment = async (orderId, paymentStatus) => {
  let newStatus = 'pending';
  if (paymentStatus.state === 'COMPLETED') {
    newStatus = 'placed';
  } else if (
    paymentStatus.state === 'FAILED' ||
    paymentStatus.state === 'FAILED_PAYMENT' ||
    paymentStatus.state === 'failed' ||
    paymentStatus.state === 'failed_payment'
  ) {
    newStatus = 'cancelled';
  }
  const payment = {
    merchantOrderId: paymentStatus.merchantOrderId || '',
    phonePeOrderId: paymentStatus.orderId || '',
    paymentStatus: paymentStatus.state || '',
    transactionId: paymentStatus.transactionId || '',
    paymentMode: paymentStatus.paymentMode || '',
  };
  return OrderModel.findByIdAndUpdate(
    orderId,
    { payment, status: newStatus },
    { new: true }
  );
};

export const createOrder = async (orderData) => {
  try {
    const order = await OrderModel.create(orderData);
    return order;
  } catch (error) {
    throw new Error("Error creating order: " + error.message);
  }
};
export const findOrderById = async (orderId) => {
  try {
    const order = await OrderModel.findById(orderId)
      .populate({
        path: "items.menuItemId",
        select: "name price",
      })
      .populate({
        path: "tableId",
        select: "tableNumber",
      });
    return order;
  } catch (error) {
    throw new Error("Error finding order: " + error.message);
  }
};
export const findOrdersByRestaurantId = async (restaurantId) => {
  try {
    const orders = await OrderModel.find({ restaurantId })
      .populate({
        path: "items.menuItemId",
        select: "name price",
      })
      .populate({
        path: "tableId",
        select: "tableNumber",
      });
    return orders;
  } catch (error) {
    throw new Error("Error finding orders: " + error.message);
  }
};
export const updateOrderStatus = async (orderId, status) => {
  try {
    const updatedOrder = await OrderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    return updatedOrder;
  } catch (error) {
    throw new Error("Error updating order status: " + error.message);
  }
};
export const deleteOrder = async (orderId) => {
  try {
    const deletedOrder = await OrderModel.findByIdAndDelete(orderId);
    return deletedOrder;
  } catch (error) {
    throw new Error("Error deleting order: " + error.message);
  }
};
