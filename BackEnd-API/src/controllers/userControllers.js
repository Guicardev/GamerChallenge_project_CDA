import {
  User,
  Challenge,
  Games,
  Participation,
} from "../../Sequelize/Associations.js";

import argon2 from "argon2";
import { userSchema } from "../schemas/userSchema.js";

import sanitizeHtml from "sanitize-html";
import { fn, col, literal } from "sequelize";

const userController = {
  async getUserInfo(req, res, next) {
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

    if (!user) {
      return next();
    }

    return res.json(user);
  },

  async EditUserInfo(req, res, next) {
    const userId = req.params.id;

    const { error, value } = userSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        error: "Validation error",
        details: error.details.map((e) => e.message),
      });
    }

    const { pseudo, avatar, biography, profil_public, password } = value;

    const existingUser = await User.findOne({
      where: { pseudo },
    });

    if (existingUser) {
      return res.status(409).json({ error: "Ce pseudo est déjà utilisé." });
    }

    const userToUpdate = await User.findByPk(userId);

    if (!userToUpdate) {
      return next();
    }

    const hashedPassword = await argon2.hash(password);

    const updateData = {
      pseudo: sanitizeHtml(pseudo),
      avatar,
      biography: sanitizeHtml(biography),
      profil_public,
      password: hashedPassword,
    };

    const updatedUser = await userToUpdate.update(updateData);

    res.json(updatedUser);
  },

  async deleteUserInfo(req, res, next) {
    const userId = req.params.id;

    const user = await User.findByPk(userId);

    if (!user) {
      return next();
    }

    await user.destroy();

    res.status(204).end();
  },

  async getBestsUser(req, res) {
    const leaderboard = await Participation.findAll({
      attributes: [
        "id_user",
        [fn("SUM", col("score")), "total_score"],
        [fn("COUNT", col("id_challenge")), "challenge_count"],
      ],
      include: [
        {
          model: User,
          as: "submitted_by",
          attributes: ["id_user", "pseudo", "avatar"],
        },
      ],
      group: ["Participation.id_user", "submitted_by.id_user"],
      order: [[literal("total_score"), "DESC"]],
      limit: 10,
    });

    res.json(leaderboard);
  },

  async getMyInfo(req, res) {
    return res.json(req.user);
  }
};

export { userController };
