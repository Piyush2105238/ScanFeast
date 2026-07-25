import express from "express";
import { getMenuController } from "../controllers/customer.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

router.get("/:tableId", asyncHandler(getMenuController));

export default router;
