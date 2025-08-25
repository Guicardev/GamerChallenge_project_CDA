import { Model, DataTypes } from "sequelize";
import { client } from "../client.js";

class Challenge extends Model {}

Challenge.init(
  {
    id_challenge: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    rules_games: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    date_open: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    date_finish: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        isAfterDateOpen(value) {
          if (value < this.date_open) {
            throw new Error(
              "La date de fin doit être après la date d'ouverture"
            );
          }
        },
      },
    },
  },

  {
    sequelize: client,
    tableName: "challenge",
  }
);

export { Challenge };
