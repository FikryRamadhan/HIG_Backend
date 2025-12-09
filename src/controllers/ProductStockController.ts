import StockLogs from "../models/StockLogs";
import ProductStock from "../models/ProductStocks";
import { Request, Response } from "express";
import { sendSuccess, sendError } from "../utils/response";

export const updateStock = async (req: Request, res: Response) => {
  try {
    const { product_id, quantity, type, remarks } = req.body;

    const stock = await ProductStock.findOne({ where: { product_id } });

    if (!stock) {
      return sendError(res, "Stock not found", null, 404);
    }

    const newStock =
      type === "inbound" ? stock.stock + quantity : stock.stock - quantity;

    if (newStock < 0) {
      return sendError(res, "Stock cannot go negative", null, 400);
    }

    await stock.update({ stock: newStock });

    await StockLogs.create({
      product_id,
      quantity_change: quantity * (type === "outbound" ? -1 : 1),
      type,
      remarks,
    });

    sendSuccess(res, "Stock updated successfully", stock);
  } catch (error) {
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};
