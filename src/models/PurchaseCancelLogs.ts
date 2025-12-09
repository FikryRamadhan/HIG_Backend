import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
// import Purchase from "./Purchases"; // Remove this import
// import User from "./Users"; // Remove this import

class PurchaseCancelLog extends Model {
    reason: string;
    purchase_id!: string; // Change to string
    canceled_by!: string; // Change to string
}

PurchaseCancelLog.init(
  {
    reason: DataTypes.STRING,
    purchase_id: { // Explicitly define purchase_id
      type: DataTypes.UUID,
      allowNull: false,
    },
    canceled_by: { // Explicitly define canceled_by
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  { sequelize, modelName: "purchase_cancel_logs", timestamps: false }
);

// Remove association definitions
// PurchaseCancelLog.belongsTo(Purchase, { foreignKey: "purchase_id" });
// PurchaseCancelLog.belongsTo(User, { foreignKey: "canceled_by" });

export default PurchaseCancelLog;
