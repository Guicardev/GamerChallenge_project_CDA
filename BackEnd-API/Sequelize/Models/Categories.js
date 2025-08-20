import { Model, DataTypes } from "sequelize";
import { client } from "../client.js";

class Categories extends Model {}

Categories.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    decription: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    client,
    tableName: "categories",
  }
);

export { Categories };
