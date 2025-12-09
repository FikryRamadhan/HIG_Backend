import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
// import Product from "./Products"; // Remove this import
// import User from "./Users"; // Remove this import

class Purchase extends Model {
  quantity: number
  total_price: number
  customer_name: String
  status: "completed" | "canceled";
  price_at_purchase: number
  product_id!: string; // Updated from number | String
  user_id!: string; // Add this line
}

Purchase.init(
  {
    quantity: DataTypes.INTEGER,
    price_at_purchase: DataTypes.INTEGER,
    total_price: DataTypes.INTEGER,
    customer_name: DataTypes.STRING,
    status: {
      type: DataTypes.ENUM("completed", "canceled"),
      defaultValue: "completed"
    },
    product_id: { // Explicitly define product_id
      type: DataTypes.UUID,
      allowNull: false, // Assuming a purchase must be linked to a product
    },
    user_id: { // Explicitly define user_id
      type: DataTypes.UUID,
      allowNull: false, // Assuming a purchase must be linked to a user
    },
  },
  { sequelize, modelName: "purchases", timestamps: false }
);

// Remove association definitions
// Purchase.belongsTo(Product, { foreignKey: "product_id" });
// Purchase.belongsTo(User, { foreignKey: "user_id" });

export default Purchase;
