import {
  User,
  Challenge,
  Games,
  Participation,
} from "../../Sequelize/Associations.js";

import argon2 from "argon2";
import { userSchema } from "../schemas/userSchema.js";

import { Sequelize } from "sequelize";

const userController = {
  async register(req, res) {
    const { value } = userSchema.validate(req.body);

    const { pseudo, mail, password, avatar, biography, profil_public } = value;

    const existingUser = await User.findOne({ where: { mail } });
    if (existingUser) {
      return res.status(409).json({ error: "Cet email est déjà utilisé." });
    }

    const hashedPassword = await argon2.hash(password);

    const newUser = await User.create({
      pseudo,
      mail,
      password: hashedPassword,
      avatar,
      biography,
      profil_public,
      id_role: 3,
    });

    res.status(201).json(newUser);
  },

  async getMyInfo(req, res) {
    const userId = req.params.id;

    const user = await User.findByPk(userId, {
      include: [
        {
          model: Challenge,
          as: "created",
          include: [
            {
              model: Games,
              as: "concerne",
            },
          ],
        },
        {
          model: Participation,
          as: "submit",
          include: [
            {
              model: Challenge,
              as: "proofs_to",
            },
          ],
        },
      ],
    });
    console.log(userId);

    return res.json(user);
  },

  async EditUserInfo(req, res) {
    const userId = req.params.id;

    const { value } = userSchema.validate(req.body);

    const { pseudo, avatar, biography, profil_public, password } = value;

    const userToUpdate = await User.findByPk(userId);

    const updateData = {
      pseudo,
      avatar,
      biography,
      profil_public,
    };

    if (password) {
      updateData.password = await argon2.hash(password);
    }

    const updatedUser = await userToUpdate.update(updateData);

    res.json(updatedUser);
  },

  async deleteUserInfo(req, res) {
    const userId = req.params.id;

    const user = await User.findByPk(userId);

    await user.destroy();

    res.status(204).end();
  },

  async getBestsUser(req, res) {
    const leaderboard = await Challenge.findAll({
      attributes: ["id_challenge", "name", "description"],
      include: [
        {
          model: Participation,
          as: "proofs",
          attributes: {
            include: [
              [
                Sequelize.fn(
                  "COUNT",
                  Sequelize.col("proofs->voted_by.id_user")
                ),
                "voteCount",
              ],
            ],
          },
          include: [
            {
              model: User,
              as: "submitted_by",
              attributes: ["id_user", "pseudo"],
            },
            {
              model: User,
              as: "voted_users",
              attributes: [],
              through: { attributes: [] },
            },
          ],
        },
      ],
      group: [
        "Challenge.id_challenge",
        "proofs.id_participation",
        "proofs->submitted_by.id_user",
      ],
      order: [[Sequelize.literal("voteCount"), "DESC"]],
    });

    res.json(leaderboard);
  },
};

export { userController };
