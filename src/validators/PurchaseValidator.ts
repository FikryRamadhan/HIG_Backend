import { body, param, query } from "express-validator";
import { handleValidationErrors } from "../middleware/validator.middleware";

export const createPurchaseValidator = [
  body("product_id")
    .isInt({ gt: 0 })
    .withMessage("Product ID must be a positive integer"),
  body("quantity")
    .isInt({ gt: 0 })
    .withMessage("Quantity must be a positive integer"),
  body("customer_name").notEmpty().withMessage("Customer name is required"),
  handleValidationErrors,
];

export const cancelPurchaseValidator = [
  param("id").isInt().withMessage("Purchase ID must be an integer"),
  body("reason").notEmpty().withMessage("Reason for cancellation is required"),
  body("canceled_by")
    .isInt({ gt: 0 })
    .withMessage("Canceled by user ID must be a positive integer"),
  handleValidationErrors,
];

export const getAllPurchasesValidator = [
  query("page")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("Page must be a positive integer"),
  query("pageSize")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("PageSize must be a positive integer"),
  query("search").optional().isString().withMessage("Search must be a string"),
  handleValidationErrors,
];
