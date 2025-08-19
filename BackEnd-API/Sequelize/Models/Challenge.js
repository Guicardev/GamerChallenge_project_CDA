import { Model, DataTypes } from 'sequelize';
import { client } from '../client.js';

class Challenge extends Model {}

Challenge.init(
    {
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
        date_open: {
            type: DataTypes.DATE,
            allowNull: false,
        },
    },
    {
        client,
        tablename: 'challenge',
    },
);

export { Challenge };
