import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { env } from "./config/env";
import sequelize from "./config/database";

import authRoutes from "./routes/AuthRoutes";
import purchaseRoutes from "./routes/PurchaseRoutes";
import stockRoutes from "./routes/StockRoutes";
import productRoutes from "./routes/ProductRoutes";
import userRoutes from "./routes/UserRoutes";

// Import All Models for Associations
import Product from "./models/Products";
import ProductStock from "./models/ProductStocks";
import User from "./models/Users";
import Purchase from "./models/Purchases";
import ProductPriceHistory from "./models/ProductPriceHistorys";
import PurchaseCancelLog from "./models/PurchaseCancelLogs";
import StockLogs from "./models/StockLogs";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/public", express.static("src/public")); // Add this line
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/purchases", purchaseRoutes);
app.use("/api/stock", stockRoutes);
app.get('/', (req, res) => {
  res.send('Hello World');  
});

// Define All Associations Centrally
Product.hasOne(ProductStock, { foreignKey: "product_id" });
ProductStock.belongsTo(Product, { foreignKey: "product_id" });

ProductPriceHistory.belongsTo(Product, { foreignKey: "product_id" });

Purchase.belongsTo(Product, { foreignKey: "product_id" });
Purchase.belongsTo(User, { foreignKey: "user_id" });
Purchase.hasMany(PurchaseCancelLog, { foreignKey: "purchase_id" }); // Add this line

PurchaseCancelLog.belongsTo(Purchase, { foreignKey: "purchase_id" });
PurchaseCancelLog.belongsTo(User, { foreignKey: "canceled_by", as: "CanceledByUser" }); // Add this line and alias

StockLogs.belongsTo(Product, { foreignKey: "product_id" });


const PORT = env.port;

sequelize
  .sync({ alter: true }) // atau { force: false }
  .then(() => {
    console.log("Database synced");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to sync database:", err);
  });