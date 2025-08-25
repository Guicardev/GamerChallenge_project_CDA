import { Model, DataTypes } from "sequelize";
import { client } from "../client.js";

class Platform extends Model {}

Platform.init(
    {
        name: {
            type: DataTypes.TEXT,
            allowNull: false,
            unique: true,
        },
    },
    {
        sequelize : client,
        tableName: 'platform',
        timestamps: false,
    },
  },
  {
    sequelize: client,
    tableName: "platform",
  }
);

export { Platform };
