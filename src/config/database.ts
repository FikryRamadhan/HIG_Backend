import { Sequelize } from "sequelize";
import { env } from "./env";

const sequelize = new Sequelize(
  env.db.name,
  env.db.user,
  env.db.pass,
  {
    host: env.db.host,
    dialect: "mysql",
  }
);

export default sequelize;