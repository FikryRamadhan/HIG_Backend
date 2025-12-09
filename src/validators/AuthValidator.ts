import { body } from "express-validator";
import { handleValidationErrors } from "../middleware/validator.middleware";

export const loginValidator = [
  body("email").isEmail().withMessage("Email must be a valid email address"),
  body("password").notEmpty().withMessage("Password is required"),
  handleValidationErrors,
];
