import express from "express";

import authMiddleware from "../middleware/auth.middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  addCategory,
  getAllCategory,
} from "../controllers/category.controller.js";

const router = express.Router();

router.post("/add", authMiddleware, asyncHandler(addCategory));
router.get("/all", authMiddleware, asyncHandler(getAllCategory));

export default router;
