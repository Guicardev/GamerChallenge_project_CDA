/*challengeRouter
    .route('/challenge')
    .get('/', challengeController.getAllChallenge) OK
    .get('/:id', challengeController.getOneChallenge) ok
    .post('/', challengeController.createChallenge)
    .patch('/:id', challengeController.updateChallenge)
    .delete('/:id', challengeController.deleteChallenge);
    */

import {
  Challenge,
  Games,
  User,
  Status,
  Participation,
} from "../../Sequelize/Associations.js";

// informations pas de try/catch car nous sommes en express5 qui gère automatiquement et qui bascule vers nos middleware d'erreurs
// On vient récupérer tous les challenges
export async function getAllChallenge(_req, res) {
  const challenges = await Challenge.findAll({
    include: [
      { model: User, as: "created_by", attributes: ["id", "pseudo"] },
      { model: Status, as: "status", attributes: ["id", "name", "color"] },
      { model: Games, as: "concerne", attributes: ["id", "name"] },
    ],
  });

  return res.json(challenges); // gère automatiquement par express
  // res.status(200).json(challenges); forcing du code 200 ok
}

// On vient récupérer un challenge par son ID
export async function getOneChallenge(_req, res, next) {
  const { id } = req.params;

  const challenge = await Challenge.findByPk(id, {
    include: [
      { model: User, as: "created_by", attributes: ["id", "pseudo"] },
      { model: Status, as: "status", attributes: ["id", "name", "color"] },
      { model: Games, as: "concerne", attributes: ["id", "name"] },
    ],
  });

  if (!challenge) {
    return next(); // cela passe au middleware 404 si aucun challenge n'existe
  }

  return res.json(challenge);
  // res.status(200).json(challenges);
}

// création d'un challenge
export async function createChallenge(req, res) {
  const { name, description, rules_games, date_open, date_finish, id_game } =
    req.body;

  // utilisateur connecté et req.user contient sont id !! ne pas oublier le middleware d'authentification pour remplir le req.user
  const id_user = req.user.id;

  const newChallenge = await Challenge.create({
    name,
    description,
    rules_games,
    date_open,
    date_finish,
    date_create: new Date(), // vient prendre la date actuelle de création
    id_user,
    id_game,
  });

  return res.json(newChallenge);
}
