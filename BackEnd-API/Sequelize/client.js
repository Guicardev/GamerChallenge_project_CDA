import { Sequelize } from "sequelize";
import "dotenv/config";

const client = new Sequelize(
  process.env.DATABASE_URL,

  {
    dialect: "postgres",
    logging: false,
  }
);

export { client };
