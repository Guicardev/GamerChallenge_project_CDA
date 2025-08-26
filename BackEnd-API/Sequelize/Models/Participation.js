import { Model, DataTypes } from "sequelize";
import { client } from "../client.js";

class Participation extends Model {}

Participation.init(
  {
    id_participation: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    time_realise: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    video: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isUrl: {
          msg: "Le champ doit être une URL valide .",
        },
      },
    },
    score: {
      type: DataTypes.INTEGER,
      defaultValue: 0, // Valeur par défaut
      allowNull: true,
      validate: {
        min: {
          args: [0], // Valeur minimale autorisée
          msg: "Le nombre de votes ne peut pas être négatif.",
        },
        isInt: {
          msg: "Le nombre de votes doit être un entier.",
        },
      },
    },
  },
  {
    sequelize: client,
    tableName: "participation",
  }
);

export { Participation };
