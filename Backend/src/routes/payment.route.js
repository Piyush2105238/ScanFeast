import express from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getOrderStatus } from "../utils/phonePe.js";
import { updateOrderWithPayment } from "../dao/order.dao.js";

const router = express.Router();

// Payment gateway callback: update order with payment details and redirect to frontend
router.get(
  "/callback",
  asyncHandler(async (req, res) => {
    const { merchantOrderId, orderId } = req.query;
    if (!merchantOrderId || !orderId) {
      return res.status(400).send('Missing merchantOrderId or orderId');
    }
    try {
      const paymentStatus = await getOrderStatus(merchantOrderId);
      await updateOrderWithPayment(orderId, paymentStatus);
      // Redirect to frontend payment callback page
      return res.redirect(
        `http://localhost:3001/payment/callback?orderId=${orderId}&merchantOrderId=${merchantOrderId}`
      );
    } catch (err) {
      return res.status(500).send('Payment processing failed');
    }
  })
);

export default router;

// Get payment status by merchantOrderId
router.get(
  "/status/:merchantOrderId",
  asyncHandler(async (req, res) => {
    const { merchantOrderId } = req.params;
    if (!merchantOrderId) {
      return res.status(400).json({ message: "Merchant Order ID is required" });
    }
    try {
      const status = await getOrderStatus(merchantOrderId);
      return res.status(200).json(status);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  })
);
