import { Router } from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../controllers/UserController";
import { authorizeRole } from "../middleware/auth.middleware";
import {
  createUserValidator,
  getAllUsersValidator,
  updateUserValidator,
  userIdValidator,
} from "../validators/UserValidator";
const router = Router();

router.post("/", createUserValidator, createUser);
router.get("/", authorizeRole(["owner", "staff"]), getAllUsersValidator, getAllUsers);
router.get(
  "/:id",
  authorizeRole(["owner", "staff"]),
  userIdValidator,
  getUserById
);
router.put(
  "/:id",
  authorizeRole(["owner", "staff"]),
  updateUserValidator,
  updateUser
);
router.delete(
  "/:id",
  authorizeRole(["owner", "staff"]),
  userIdValidator,
  deleteUser
);

export default router;
