import { Model, DataTypes } from "sequelize";
import { client } from "../client.js";

class Role extends Model {}

Role.init(
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
    },
    {
        sequelize : client,
        tableName: 'role',
        timestamps: false,
    },
  },
  {
    sequelize: client,
    tableName: "role",
  }
);

export { Role };
