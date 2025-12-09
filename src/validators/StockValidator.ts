import { body } from "express-validator";
import { handleValidationErrors } from "../middleware/validator.middleware";

export const updateStockValidator = [
  body("product_id")
    .isInt({ gt: 0 })
    .withMessage("Product ID must be a positive integer"),
  body("quantity")
    .isInt({ gt: 0 })
    .withMessage("Quantity must be a positive integer"),
  body("type")
    .isIn(["inbound", "outbound"])
    .withMessage("Type must be either inbound or outbound"),
  body("remarks").optional().isString(),
  handleValidationErrors,
];
