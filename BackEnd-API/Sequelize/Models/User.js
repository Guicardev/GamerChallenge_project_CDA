import { Model, DataTypes } from "sequelize";
import { client } from "../client.js";

class User extends Model {}

User.init(
  {
    id_user: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    pseudo: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    id_role: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "role", key: "id_role" },
    },

    mail: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: {
          msg: "L'adresse email doit être valide.",
        },
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        len: {
          args: [8, 100],
          msg: "Le mot de passe doit contenir entre 8 et 100 caractères.",
        },
      },
    },

    biography: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    profil_public: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },

    avatar: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },

  {
    sequelize: client,
    tableName: "users",
    timestamps: false,
  }
);

export { User };
