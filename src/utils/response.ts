import { Response } from "express";

/**
 * Sends a standardized success response.
 * @param res Express response object.
 * @param message A descriptive message for the response.
 * @param data The payload to be sent.
 * @param statusCode The HTTP status code.
 */
export const sendSuccess = (
  res: Response,
  message: string,
  data: any = null,
  statusCode = 200
) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Sends a standardized error response.
 * @param res Express response object.
 * @param message A descriptive message for the error.
 * @param error The error details.
 * @param statusCode The HTTP status code.
 */
export const sendError = (
  res: Response,
  message: string,
  error: any = null,
  statusCode = 500
) => {
  res.status(statusCode).json({
    success: false,
    message,
    error,
  });
};
