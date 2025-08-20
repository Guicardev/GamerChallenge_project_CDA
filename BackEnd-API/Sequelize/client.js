import { Sequelize } from 'sequelize';

const client = new Sequelize(
    'postgres://utilisateur:motdepasse@localhost:5432/nom_de_la_base',
    {
        dialect: 'postgres',
        logging: false,
    },
);

export { client };
