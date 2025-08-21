import { Model, DataTypes } from "sequelize";
import { client } from "../client.js";

class Category extends Model {}

Category.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize: client,
    tableName: "category",
  }
);

export { Category };
