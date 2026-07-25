import express from "express";
import {
  registerRestaurant,
  loginRestaurant,
  restaurantDetails,
} from "../controllers/restaurant.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

router.post("/register", asyncHandler(registerRestaurant));
router.post("/login", asyncHandler(loginRestaurant));
router.get("/me", authMiddleware, asyncHandler(restaurantDetails));

export default router;
