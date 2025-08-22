import {
  User,
  Challenge,
  Games,
  Participation,
} from "../../Sequelize/Associations.js";

const userController = {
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

    const { pseudo } = req.body;

    const userToUpdate = await User.findByPk(userId);

    const updateUser = await userToUpdate.update({
      pseudo,
      avatar,
      biography,
      profil_public,
    });

    res.json(updateUser);
  },

  async deleteUserInfo(req, res) {
    const userId = req.params.id;

    const user = await User.findByPk(userId);

    await user.destroy();

    res.status(204).end();
  },

  async getBestsUser(req, res) {
    const leaderboard = await Challenge.findAll({
      attributes: ["id", "name", "description"],
      include: [
        {
          model: Participation,
          as: "proofs",
          include: [
            {
              model: User,
              as: "submitted_by",
              attributes: ["id", "pseudo"],
            },
            {
              model: User,
              as: "voted_by",
              attributes: [],
              through: { attributes: [] },
            },
          ],
          attributes: {
            include: [
              [
                Sequelize.fn("COUNT", Sequelize.col("proofs->voted_by.id")),
                "voteCount",
              ],
            ],
          },
          group: ["proofs.id", "proofs->submitted_by.id"],
          order: [[Sequelize.literal("voteCount"), "DESC"]],
          limit: 10,
        },
      ],
    });
    res.json(leaderboard);
  },
};

export { userController };
