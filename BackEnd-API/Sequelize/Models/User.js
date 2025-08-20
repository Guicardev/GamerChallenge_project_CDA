import { Model, DataTypes } from 'sequelize';
import { client } from '../client.js';

class User extends Model {}

User.init(
    {
        pseudo: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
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
                    msg: 'Le mot de passe doit contenir entre 8 et 100 caractères.',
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
        client,
        tablename: 'users',
    },
);

export { User };
