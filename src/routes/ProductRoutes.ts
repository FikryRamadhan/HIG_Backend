import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from "../controllers/ProductController";
import { authenticateToken, authorizeRole } from "../middleware/auth.middleware";
import {
  createProductValidator,
  getAllProductsValidator,
  productIdValidator,
  updateProductValidator,
} from "../validators/ProductValidator";
import { upload } from "../middleware/upload.middleware"; // Import upload middleware

const router = express.Router();

router.get("/", authenticateToken, getAllProductsValidator, getAllProducts);
router.get("/public", getAllProducts);
router.get("/:id", authenticateToken, productIdValidator, getProductById);
router.post(
  "/",
  authenticateToken,
  authorizeRole(["owner"]),
  upload.single("image"), // Add multer middleware
  createProductValidator,
  createProduct
);
router.put(
  "/:id",
  authenticateToken,
  authorizeRole(["owner"]),
  upload.single("image"), // Add multer middleware
  updateProductValidator,
  updateProduct
);
router.delete(
  "/:id",
  authenticateToken,
  authorizeRole(["owner"]),
  productIdValidator,
  deleteProduct
);

export default router;
