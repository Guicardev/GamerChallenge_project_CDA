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
    },
  },

  {
    sequelize: client,
    tableName: "challenge",
    /*     hooks: {
      beforeValidate: (challenge) => {
        // Vérifie seulement si c'est une création ou une modif classique
        if (
          challenge.changed("date_open") ||
          challenge.changed("date_finish")
        ) {
          if (challenge.date_finish < challenge.date_open) {
            throw new Error(
              "La date de fin doit être après la date d'ouverture"
            );
          }
        }
      },
    },
  } */
    beforeValidate: (challenge) => {
      const open = new Date(challenge.date_open);
      const finish = new Date(challenge.date_finish);

      if (finish <= open) {
        throw new Error("La date de fin doit être après la date d'ouverture");
      }
    },
  }
);

export { Challenge };
