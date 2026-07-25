import axiosInstance from "../utils/axios";

// ...existing code...

export const getPaymentStatus = async (merchantOrderId) => {
  const res = await axiosInstance.get(`/payment/status/${merchantOrderId}`);
  return res.data;
};
