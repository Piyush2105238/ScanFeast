import express from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createOrderController,
  findOrderByIdController,
  findOrdersByRestaurantIdController,
  updateOrderStatusController,
} from "../controllers/order.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", asyncHandler(createOrderController));

router.get(
  "/all",
  authMiddleware,
  asyncHandler(findOrdersByRestaurantIdController)
);
router.get("/:id", authMiddleware, asyncHandler(findOrderByIdController));
router.put(
  "/:id/status",
  authMiddleware,
  asyncHandler(updateOrderStatusController)
);

export default router;
