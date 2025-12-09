import { body, param, query } from "express-validator";
import { handleValidationErrors } from "../middleware/validator.middleware";

export const createUserValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Email must be a valid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  body("role")
    .optional()
    .isIn(["owner", "staff"])
    .withMessage("Invalid role"),
  handleValidationErrors,
];

export const updateUserValidator = [
  param("id").isInt().withMessage("User ID must be an integer"),
  body("name").optional().notEmpty().withMessage("Name cannot be empty"),
  body("email").optional().isEmail().withMessage("Email must be a valid email address"),
  body("role")
    .optional()
    .isIn(["owner", "staff"])
    .withMessage("Invalid role"),
  handleValidationErrors,
];

export const userIdValidator = [
  param("id").isInt().withMessage("User ID must be an integer"),
  handleValidationErrors,
];

export const getAllUsersValidator = [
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
