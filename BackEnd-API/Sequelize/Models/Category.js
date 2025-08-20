import { Model, DataTypes } from 'sequelize';
import { client } from '../client.js';

class Category extends Model {}

Category.init(
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        decription: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
    },
    {
        client,
        tableName: 'category',
    },
);

export { Category };
