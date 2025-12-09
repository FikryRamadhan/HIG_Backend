import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
// import ProductStock from "./ProductStocks"; // Remove this import

class Product extends Model {
  public id!: string; // Explicitly define id in class
  name: string;
  price: number;
  description: string;
  is_active: boolean;
  image?: string;
}

Product.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: DataTypes.STRING,
    price: DataTypes.INTEGER,
    description: DataTypes.STRING,
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  { sequelize, modelName: "products", timestamps: false }
);

// Remove the association definition from here
// Product.hasOne(ProductStock, { foreignKey: "product_id" });

export default Product;
