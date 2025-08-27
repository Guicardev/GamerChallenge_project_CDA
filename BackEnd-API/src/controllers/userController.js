import {
  User,
  Challenge,
  Games,
  Participation,
} from "../../Sequelize/Associations.js";

import argon2 from "argon2";
import { loginSchema, userSchema } from "../schemas/userSchema.js";

import { Op } from "sequelize";
import jwt from "jsonwebtoken";
import sanitizeHtml from "sanitize-html";
import { client } from "../../Sequelize/client.js";

const userController = {
  async register(req, res) {
    const { error, value } = userSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        error: "Validation error",
        details: error.details.map((e) => e.message),
      });
    }

    const { pseudo, mail, password, avatar, biography, profil_public } = value;

    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ mail }, { pseudo }],
      },
    });

    if (existingUser) {
      let message = "Cet utilisateur existe déjà.";

      if (existingUser.mail === mail) {
        message = "Cet utilisateur existe déjà.";
      } else if (existingUser.pseudo === pseudo) {
        message = "Ce pseudo est déjà utilisé.";
      }

      return res.status(409).json({ error: message });
    }

    const hashedPassword = await argon2.hash(password);

    const newUser = await User.create({
      pseudo: sanitizeHtml(pseudo),
      mail: sanitizeHtml(mail),
      password: hashedPassword,
      avatar,
      biography: sanitizeHtml(biography),
      profil_public,
      id_role: 3,
    });

    res.status(201).json(newUser);
  },

  async login(req, res) {
    const { error, value } = loginSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        error: "Validation error",
        details: error.details.map((e) => e.message),
      });
    }

    const { pseudo, password } = value;

    const user = await User.findOne({ where: { pseudo } });

    if (!user) {
      return res
        .status(401)
        .json({ error: "Pseudo ou mot de passe incorrect" });
    }

    const validPassword = await argon2.verify(user.password, password);

    if (!validPassword) {
      return res
        .status(401)
        .json({ error: "Pseudo ou mot de passe incorrect" });
    }

    const token = jwt.sign(
      { id: user.id_user, pseudo: user.pseudo, role: user.id_role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ token });
  },

  async getMyInfo(req, res, next) {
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

  async EditUserInfo(req, res) {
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

  async deleteUserInfo(req, res) {
    const userId = req.params.id;

    const user = await User.findByPk(userId);

    await user.destroy();

    res.status(204).end();
  },

  async getBestsUser(req, res) {
    const leaderboard = await User.findAll();

    res.json(leaderboard);
  },

  //   async getBestsUser(req, res) {
  //     const leaderboard = await Challenge.findAll({
  //       attributes: ["id_challenge", "name", "description"],
  //       include: [
  //         {
  //           model: Participation,
  //           as: "proofs",
  //           required: true,
  //           attributes: ["id_participation", "score"],
  //           include: [
  //             {
  //               model: User,
  //               as: "submitted_by",
  //               attributes: ["id_user", "pseudo"],
  //             },
  //           ],
  //         },
  //       ],
  //       group: [
  //         "Challenge.id_challenge",
  //         "proofs.id_participation",
  //         "proofs->submitted_by.id_user",
  //       ],
  //       order: [["proofs", "score", "DESC"]],
  //     });

  //     res.json(leaderboard);
  //   },
};

export { userController };
