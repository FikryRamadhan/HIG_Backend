import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
// import Product from "./Products"; // Remove this import

class ProductPriceHistory extends Model {
    old_price: number;
    new_price: number;
    product_id!: string; // Change to string
}

ProductPriceHistory.init(
  {
    old_price: DataTypes.INTEGER,
    new_price: DataTypes.INTEGER,
    product_id: { // Explicitly define product_id
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  { sequelize, modelName: "product_price_history", timestamps: false }
);

// Remove association definition
// ProductPriceHistory.belongsTo(Product, { foreignKey: "product_id" });

export default ProductPriceHistory;
