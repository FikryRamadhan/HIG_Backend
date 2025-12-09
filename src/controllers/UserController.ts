import { Request, Response } from "express";
import User from "../models/Users";
import { sendSuccess, sendError } from "../utils/response";
import { Op } from "sequelize"; // Add this line

// Create a new user (registration)
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return sendError(
        res,
        "Name, email, and password are required.",
        null,
        400
      );
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return sendError(res, "Email already in use.", null, 400);
    }

    const user = await User.create({ name, email, password, role });

    sendSuccess(
      res,
      "User created successfully",
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      201
    );
  } catch (error) {
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};

// Get all users
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 10;
    const search = (req.query.search as string) || "";

    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    let whereCondition: any = {};

    if (search) {
      whereCondition = {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const { count, rows } = await User.findAndCountAll({
      where: whereCondition,
      attributes: ["id", "name", "email", "role"],
      offset,
      limit,
    });

    sendSuccess(res, "Users retrieved successfully", {
      users: rows,
      totalData: count,
      page,
      pageSize,
    });
  } catch (error) {
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};

// Get a single user by ID
export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: ["id", "name", "email", "role"],
    });
    if (user) {
      sendSuccess(res, "User retrieved successfully", user);
    } else {
      sendError(res, "User not found", null, 404);
    }
  } catch (error) {
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};

// Update a user
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { name, email, role } = req.body;
    const user = await User.findByPk(req.params.id);

    if (user) {
      user.name = name || user.name;
      user.email = email || user.email;
      user.role = role || user.role;
      await user.save();
      sendSuccess(res, "User updated successfully", {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      sendError(res, "User not found", null, 404);
    }
  } catch (error) {
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};

// Delete a user
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (user) {
      await user.destroy();
      sendSuccess(res, "User deleted successfully");
    } else {
      sendError(res, "User not found", null, 404);
    }
  } catch (error) {
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};
