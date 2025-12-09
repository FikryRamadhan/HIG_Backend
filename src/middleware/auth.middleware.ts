import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { sendError } from "../utils/response";

// Extend Express's Request interface to include the user payload
interface AuthRequest extends Request {
  user?: string | jwt.JwtPayload;
}

export const authenticateToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return sendError(res, "Access token not found.", null, 401);
  }

  try {
    const decoded = jwt.verify(token, env.jwt.secret);
    req.user = decoded;
    next();
  } catch (err) {
    return sendError(res, "Invalid token.", null, 403);
  }
};

export const authorizeRole = (roles: Array<string>) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const user = req.user as { role: string } | undefined;

    if (!user || !roles.includes(user.role)) {
      return sendError(res, "Forbidden: Insufficient permissions.", null, 403);
    }

    next();
  };
};
