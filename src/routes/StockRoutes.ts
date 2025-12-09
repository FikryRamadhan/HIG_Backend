import express from "express";
import { updateStock } from "../controllers/ProductStockController";
import { authenticateToken, authorizeRole } from "../middleware/auth.middleware";
import { updateStockValidator } from "../validators/StockValidator";
const router = express.Router();

router.post(
  "/update",
  authenticateToken,
  authorizeRole(["owner"]),
  updateStockValidator,
  updateStock
);

export default router;
