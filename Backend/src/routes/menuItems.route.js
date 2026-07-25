import { asyncHandler } from "../utils/asyncHandler.js";
import express from "express";
import {
  addMenuItem,
  getAllMenuItem,
  editMenuItem,
  deleteMenuItem,
} from "../controllers/menuItem.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post(
  "/add",
  authMiddleware,
  upload.single("image"),
  asyncHandler(addMenuItem)
);
router.get("/all", authMiddleware, asyncHandler(getAllMenuItem));
router.put(
  "/edit/:id",
  authMiddleware,
  upload.single("image"),
  asyncHandler(editMenuItem)
);
router.delete("/delete/:id", authMiddleware, asyncHandler(deleteMenuItem));

import { changeAvailability } from "../controllers/menuItem.controller.js";
import { upload } from "../utils/multer.config.js";
router.patch(
  "/availability/:id",
  authMiddleware,
  asyncHandler(changeAvailability)
);

export default router;
