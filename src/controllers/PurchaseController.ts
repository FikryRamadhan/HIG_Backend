import { Request, Response } from "express";
import Purchase from "../models/Purchases";
import Product from "../models/Products";
import ProductStock from "../models/ProductStocks";
import PurchaseCancelLog from "../models/PurchaseCancelLogs";
import StockLogs from "../models/StockLogs";
import User from "../models/Users"; // Import User model
import { sendSuccess, sendError } from "../utils/response";
import { Op } from "sequelize"; // Import Op for search operations

/**
 *
 * @param req
 * @param res
 * @returns
 * @description Get all purchase orders with pagination and search
 */
export const getAllPurchases = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 10;
    const search = (req.query.search as string) || "";

    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    let whereCondition: any = {};

    if (search) {
      whereCondition = {
        customer_name: { [Op.like]: `%${search}%` },
      };
    }

    const { count, rows } = await Purchase.findAndCountAll({
      where: whereCondition,
      offset,
      limit,
      include: [
        {
          model: Product,
          attributes: ["id", "name", "price", "image"], // Include relevant product attributes
          required: false,
        },
        {
          model: User,
          attributes: ["id", "name", "email"], // Include relevant user attributes
          required: false,
        },
        {
          model: PurchaseCancelLog,
          attributes: ["reason"], // Only include reason for cancel log
          required: false, // Use left join, a purchase might not be canceled
          include: [
            {
              model: User,
              as: "CanceledByUser", // Use the alias defined in the association
              attributes: ["id", "name"], // Include id and name of the canceller
              required: false,
            },
          ],
        },
      ],
    });

    // Format image URL for products within purchases and add product_name and canceled_by
    const purchasesWithFormattedData = rows.map((purchase) => {
      const purchaseJson = purchase.toJSON() as any;

      // Add product_name
      purchaseJson.product_name = purchaseJson.Product ? purchaseJson.Product.name : null;

      // Format image URL for product
      if (purchaseJson.Product && purchaseJson.Product.image) {
        const imagePath = purchaseJson.Product.image;
        purchaseJson.Product.image = `${req.protocol}://${req.get("host")}/public/${imagePath}`;
      }

      // Add canceled_by information
      if (purchaseJson.PurchaseCancelLogs && purchaseJson.PurchaseCancelLogs.length > 0) {
        // Assuming we only care about the latest or first canceller's name
        const lastCancelLog = purchaseJson.PurchaseCancelLogs[0];
        if (lastCancelLog.CanceledByUser) {
          purchaseJson.canceled_by = lastCancelLog.CanceledByUser.name;
        }
      } else {
        purchaseJson.canceled_by = null;
      }
      delete purchaseJson.PurchaseCancelLogs; // Remove the nested cancel logs

      return purchaseJson;
    });

    sendSuccess(res, "Purchases retrieved successfully", {
      purchases: purchasesWithFormattedData,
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

/**
 *
 * @param req
 * @param res
 * @returns
 * @description for create purchase order
 */
export const createPurchase = async (req: Request, res: Response) => {
  try {
    const { product_id, quantity, customer_name, user_id } = req.body;

    const product = await Product.findByPk(product_id);
    const stock = await ProductStock.findOne({ where: { product_id } });

    if (!product || !stock) {
      return sendError(res, "Product not found", null, 404);
    }

    if (stock.stock < quantity) {
      return sendError(res, "Stock is not enough", null, 400);
    }

    const purchase = await Purchase.create({
      product_id,
      quantity,
      price_at_purchase: product.price,
      total_price: (product.price as number) * quantity,
      customer_name,
      user_id,
    });

    await stock.update({ stock: stock.stock - quantity });

    await StockLogs.create({
      product_id,
      quantity_change: -quantity,
      type: "outbound",
      remarks: `Purchase by ${customer_name}`,
    });

    sendSuccess(res, "Purchase created successfully", purchase, 201);
  } catch (err) {
    sendError(res, "An internal server error occurred.", (err as Error).message);
  }
};

/**
 *
 * @param req
 * @param res
 * @returns
 * @description Cancel a purchase, return stock, and log the cancellation
 */
export const cancelPurchase = async (req: Request, res: Response) => {
  try {
    const { reason, canceled_by } = req.body;
    const purchase_id = req.params.id;

    const purchase = await Purchase.findByPk(purchase_id);

    if (!purchase) {
      return sendError(res, "Purchase not found", null, 404);
    }

    if (purchase.status === "canceled") {
      return sendError(res, "Purchase has already been canceled", null, 400);
    }

    // Return stock
    const stock = await ProductStock.findOne({
      where: { product_id: purchase.product_id },
    });

    if (stock) {
      await stock.update({ stock: stock.stock + purchase.quantity });
    }

    // Update purchase status
    await purchase.update({ status: "canceled" });

    // Create cancel log
    await PurchaseCancelLog.create({
      purchase_id,
      canceled_by,
      reason,
    });

    // Log stock inbound
    await StockLogs.create({
      product_id: purchase.product_id,
      quantity_change: purchase.quantity,
      type: "inbound",
      remarks: "Return stock from canceled purchase",
    });

    sendSuccess(res, "Purchase canceled successfully");
  } catch (err) {
    sendError(res, "An internal server error occurred.", (err as Error).message);
  }
};


