import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
// import Product from "./Products"; // Remove this import

class ProductStock extends Model {
    stock: number;
    product_id!: string; // Change to string
}

ProductStock.init(
  {
    stock: DataTypes.INTEGER,
    product_id: { // Explicitly define product_id
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  { sequelize, modelName: "product_stock", timestamps: false }
);

// Remove the association definition from here
// ProductStock.belongsTo(Product, { foreignKey: "product_id" });

export default ProductStock;
