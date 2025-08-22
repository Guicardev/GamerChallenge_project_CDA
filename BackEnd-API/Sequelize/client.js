/* import { Sequelize } from 'sequelize';

const client = new Sequelize(
    'postgres://utilisateur:motdepasse@localhost:5432/nom_de_la_base',
    {
        dialect: 'postgres',
        logging: false,
    },
);

export { client };
 */
import { Sequelize } from "sequelize";

// On récupère les variables d'environnement
const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

// Connexion Sequelize
const client = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: "postgres",
  define: {
    createdAt: "created_at",
    updatedAt: "updated_at",
    underscored: true,
  },
});

export { client };
