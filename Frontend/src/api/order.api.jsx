import axiosInstance from "../utils/axios";

// Create a new order (customer)
export const createOrder = async (orderData) => {
  const res = await axiosInstance.post("/order/create", orderData);
  return res.data;
};

// Get order by ID
export const getOrderById = async (orderId) => {
  const res = await axiosInstance.get(`/order/${orderId}`);
  return res.data;
};

// Get all orders for a restaurant (dashboard/admin)
export const getOrdersByRestaurant = async () => {
  const res = await axiosInstance.get(`/order/all`);
  return res.data;
};

// Update order status (dashboard/admin)
export const updateOrderStatus = async (orderId, status) => {
  const res = await axiosInstance.put(`/order/${orderId}/status`, { status });
  return res.data;
};
