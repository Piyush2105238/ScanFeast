import {
  createOrderService,
  findOrderByIdService,
  findOrdersByRestaurantIdService,
  updateOrderStatusService,
} from "../services/order.service.js";

export const createOrderController = async (req, res) => {
  const orderData = req.body;
  // Allow order creation for payment initiation (pending status), but block if payment is failed
  const paymentStatus = orderData?.payment?.paymentStatus || orderData?.payment?.state;
  if (
    paymentStatus === "FAILED" ||
    paymentStatus === "FAILED_PAYMENT" ||
    paymentStatus === "failed" ||
    paymentStatus === "failed_payment"
  ) {
    return res.status(400).json({ message: "Cannot create order: payment not successful." });
  }
  try {
    const { order, payment } = await createOrderService(orderData);
    return res.status(201).json({ order, payment });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
export const findOrderByIdController = async (req, res) => {
  const { id } = req.params;
  try {
    const order = await findOrderByIdService(id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    return res.status(200).json(order);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
export const findOrdersByRestaurantIdController = async (req, res) => {
  let restaurantId = req.restaurant?.id;
  if (!restaurantId) {
    return res.status(400).json({ message: "Missing restaurantId" });
  }
  try {
    const orders = await findOrdersByRestaurantIdService(restaurantId);
    return res.status(200).json(orders);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const updateOrderStatusController = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updatedOrder = await updateOrderStatusService(id, status);
    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    return res.status(200).json(updatedOrder);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
