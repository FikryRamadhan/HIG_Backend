import { Request, Response } from "express";
import User from "../models/Users";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { sendSuccess, sendError } from "../utils/response";

// Login a user
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, "Email and password are required.", null, 400);
    }

    const user = await User.findOne({ where: { email } });

    if (!user || !user.validPassword(password)) {
      return sendError(res, "Invalid credentials.", null, 401);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      env.jwt.secret as string,
      { expiresIn: Number(env.jwt.expiresIn) }
    );

    sendSuccess(res, "Login successful", { user, token });
  } catch (error) {
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};



