import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { addTable, getAllTable, getTable } from "../controllers/table.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = express.Router();

router.post("/add", authMiddleware, asyncHandler(addTable));
router.get("/all", authMiddleware, asyncHandler(getAllTable));
router.get("/table/:id", asyncHandler(getTable));

export default router;
