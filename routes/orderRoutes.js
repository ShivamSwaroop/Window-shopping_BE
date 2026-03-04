import express from "express";
import { createOrder, getOrderById } from "../controllers/orderController.js";
import protect from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/" , protect, createOrder);
router.get("/myOrders", protect, getOrderById);

export default router;