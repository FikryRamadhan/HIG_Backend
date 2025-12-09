import { Request, Response } from "express";
import Product from "../models/Products";
import ProductStock from "../models/ProductStocks";
import ProductPriceHistory from "../models/ProductPriceHistorys";
import sequelize from "../config/database";
import { Op } from "sequelize"; // Add this line
import { sendSuccess, sendError } from "../utils/response";

// Get all products
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 10;
    const search = (req.query.search as string) || "";

    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    let whereCondition: any = { is_active: true };

    if (search) {
      whereCondition = {
        ...whereCondition,
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { description: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const { count, rows } = await Product.findAndCountAll({
      where: whereCondition,
      offset,
      limit,
      include: [
        {
          model: ProductStock,
          attributes: ["stock"], // Only include the stock attribute
          required: false, // Use left join so products without stock are still returned
        },
      ],
    });

    const productsWithImageUrlAndStock = rows.map((product) => {
      const productJson = product.toJSON() as any; // Cast to any to add stock
      if (productJson.image) {
        // Construct full URL using stored filename
        productJson.image = `${req.protocol}://${req.get("host")}/public/${productJson.image}`;
      }
      productJson.stock = productJson.product_stock ? productJson.product_stock.stock : 0;
      delete productJson.product_stock; // Remove the nested product_stock object
      return productJson;
    });

    sendSuccess(res, "Products retrieved successfully", {
      products: productsWithImageUrlAndStock,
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

// Get product by ID
export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [
        {
          model: ProductStock,
          attributes: ["stock"],
          required: false,
        },
      ],
    });
    if (product && product.is_active) {
      const productJson = product.toJSON() as any; // Cast to any to add stock
      if (productJson.image) {
        // Construct full URL using stored filename
        productJson.image = `${req.protocol}://${req.get("host")}/public/${productJson.image}`;
      }
      productJson.stock = productJson.product_stock ? productJson.product_stock.stock : 0;
      delete productJson.product_stock; // Remove the nested product_stock object
      sendSuccess(res, "Product retrieved successfully", productJson);
    } else {
      sendError(res, "Product not found", null, 404);
    }
  } catch (error) {
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};

// Create a new product
export const createProduct = async (req: Request, res: Response) => {
  const t = await sequelize.transaction();
  try {
    const { name, price, description, stock } = req.body;
    const imageFilename = req.file ? req.file.filename : undefined; // Get image filename

    const product = await Product.create(
      { name, price, description, image: imageFilename }, // Use imageFilename
      { transaction: t }
    );

    await ProductStock.create(
      { product_id: product.id, stock: stock || 0 },
      { transaction: t }
    );

    await t.commit();
    sendSuccess(res, "Product created successfully", product, 201);
  } catch (error) {
    await t.rollback();
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};

// Update a product
export const updateProduct = async (req: Request, res: Response) => {
  const t = await sequelize.transaction();
  try {
    const { name, price, description } = req.body;
    const imageFilename = req.file ? req.file.filename : undefined; // Get image filename
    const product = await Product.findByPk(req.params.id, { transaction: t });

    if (!product || !product.is_active) {
      await t.rollback();
      return sendError(res, "Product not found", null, 404);
    }

    const oldPrice = product.price;

    const updateFields: {
      name?: string;
      price?: number;
      description?: string;
      image?: string;
    } = {};
    if (name !== undefined) updateFields.name = name;
    if (price !== undefined) updateFields.price = price;
    if (description !== undefined) updateFields.description = description;
    if (imageFilename !== undefined) updateFields.image = imageFilename; // Update image only if new file is uploaded

    await product.update(updateFields, { transaction: t });

    if (price !== undefined && price !== oldPrice) {
      await ProductPriceHistory.create(
        {
          product_id: product.id,
          old_price: oldPrice,
          new_price: price,
        },
        { transaction: t }
      );
    }

    await t.commit();
    sendSuccess(res, "Product updated successfully", product);
  } catch (error) {
    await t.rollback();
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};

// Soft delete a product
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product || !product.is_active) {
      return sendError(res, "Product not found", null, 404);
    }

    await product.update({ is_active: false });

    sendSuccess(res, "Product deleted successfully");
  } catch (error) {
    sendError(
      res,
      "An internal server error occurred.",
      (error as Error).message
    );
  }
};
