import { Model, DataTypes } from 'sequelize';
import { client } from '../client.js';

class Games extends Model {}

Games.init(
    {
        name: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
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
    },
    {
        client,
        tablename: 'games',
    },
);

export { Games };
