import { User } from "../../Sequelize/Associations.js";

import argon2 from "argon2";
import { loginSchema, userSchema } from "../schemas/userSchema.js";

import { Op } from "sequelize";
import jwt from "jsonwebtoken";
import sanitizeHtml from "sanitize-html";

const authController = {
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
      } else if (existingUser.mail === mail) {
        message = "Cet utilisateur existe déjà.";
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

    res.status(201).json({
      pseudo: newUser.pseudo,
      mail: newUser.mail,
      avatar: newUser.avatar,
      biography: newUser.biography,
      profil_public: newUser.profil_public,
      id_role: newUser.id_role
    });
  },

  async login(req, res) {
    const { error, value } = loginSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        error: "Validation error",
        details: error.details.map((e) => e.message),
      });
    }

    const { mail, password } = value;

    const user = await User.findOne({ where: { mail } });

    if (!user) {
      return res.status(401).json({ error: "Information incorrect" });
    }

    const validPassword = await argon2.verify(user.password, password);

    if (!validPassword) {
      return res.status(401).json({ error: "Information incorrect" });
    }

    const tokenData = {
      id: user.id_user,
      mail: user.mail,
      role: user.id_role,
      pseudo: user.pseudo
    };

    const token = jwt.sign(
      tokenData,
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ token });
  },
};

export { authController };
