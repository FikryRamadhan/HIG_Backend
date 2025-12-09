import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
// import Product from "./Products"; // Remove this import

class StockLogs extends Model {
  product_id!: string; // Add this line
}

StockLogs.init(
  {
    quantity_change: DataTypes.INTEGER,
    type: DataTypes.ENUM("inbound", "outbound"),
    remarks: DataTypes.STRING,
    product_id: { // Explicitly define product_id
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  { sequelize, modelName: "stock_logs", timestamps: false }
);

// Remove association definition
// StockLogs.belongsTo(Product, { foreignKey: "product_id" });

export default StockLogs;
