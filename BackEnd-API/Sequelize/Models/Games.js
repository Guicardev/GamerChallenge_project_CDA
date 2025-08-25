import { Model, DataTypes } from "sequelize";
import { client } from "../client.js";

class Games extends Model {}

Games.init(
  {
    id_games: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    name: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    release_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isDate: {
          msg: "Le champ 'release_date' doit être une date valide.",
        },
      },
    },
    background_image: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    /*external_id: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true,
    },*/
  },
  {
    sequelize: client,
    tableName: "games",
    timestamps: false,
  }
);

export { Games };
