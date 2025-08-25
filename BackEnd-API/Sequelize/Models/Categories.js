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
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize: client,
    tableName: "categories",
    timestamps: false,
  }
);

export { Categories };
