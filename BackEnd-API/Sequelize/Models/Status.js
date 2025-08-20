import { Model, DataTypes } from 'sequelize';
import { client } from '../client.js';

class Status extends Model {}

Status.init(
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        color: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isHexadecimal(value) {
                    const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
                    if (!hexRegex.test(value)) {
                        throw new Error(
                            "Le champ 'couleur' doit être un code hexadécimal valide (ex: #FF5733 ou #F53).",
                        );
                    }
                },
            },
        },
    },
    {
        client,
        tableName: 'status',
    },
);

export { Status };
