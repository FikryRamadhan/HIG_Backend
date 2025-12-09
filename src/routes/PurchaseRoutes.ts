import express from "express";
import { cancelPurchase, createPurchase, getAllPurchases } from "../controllers/PurchaseController";
import { authenticateToken } from "../middleware/auth.middleware";
import {
  cancelPurchaseValidator,
  createPurchaseValidator,
  getAllPurchasesValidator, // Import the new validator
} from "../validators/PurchaseValidator";

const router = express.Router();

router.get("/", authenticateToken, getAllPurchasesValidator, getAllPurchases); // Add this line
router.post("/", authenticateToken, createPurchaseValidator, createPurchase);
router.put(
  "/cancel/:id",
  authenticateToken,
  cancelPurchaseValidator,
  cancelPurchase
);

export default router;
