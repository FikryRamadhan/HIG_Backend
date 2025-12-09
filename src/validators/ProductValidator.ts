import { body, param, query } from "express-validator";
import { handleValidationErrors } from "../middleware/validator.middleware";

export const createProductValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("price")
    .isFloat({ gt: 0 })
    .withMessage("Price must be a positive number"),
  body("description").optional().isString(),
  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer"),
  handleValidationErrors,
];

export const updateProductValidator = [
  param("id").isInt().withMessage("Product ID must be an integer"),
  body("name").optional().notEmpty().withMessage("Name cannot be empty"),
  body("price")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Price must be a positive number"),
  body("description").optional().isString(),
  handleValidationErrors,
];

export const productIdValidator = [
  param("id").isInt().withMessage("Product ID must be an integer"),
  handleValidationErrors,
];

export const getAllProductsValidator = [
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
