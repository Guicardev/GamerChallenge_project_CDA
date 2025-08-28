/*challengeRouter
    .route('/challenge')
    .get('/', challengeController.getAllChallenge) OK
    .get('/:id', challengeController.getOneChallenge) ok
    .post('/', challengeController.createChallenge) ok 
    .patch('/:id', challengeController.updateChallenge) ok
    .delete('/:id', challengeController.deleteChallenge); ok
    */

import {
  Challenge,
  Games,
  User,
  Status,
  Participation,
} from "../../Sequelize/Associations.js";
import { challengeSchemas } from "../schemas/challengeSchema.js";
import { getGameDetails } from "../services/rawg.js";

const challengeController = {
  // On vient récupérer tous les challenges
  async getAllChallenges(_req, res) {
    const challenges = await Challenge.findAll({
      include: [
        { model: User, as: "created_by", attributes: ["id_user", "pseudo"] },
        {
          model: Status,
          as: "status",
          attributes: ["id_status", "name", "color"],
        },
        { model: Games, as: "concerne", attributes: ["id_games", "name"] },
      ],
    });

    return res.json(challenges); // gère automatiquement par express
  },

  // On vient récupérer un challenge par son ID
  async getOneChallenge(req, res, next) {
    const { id } = req.params;

    const challenge = await Challenge.findByPk(id, {
      include: [
        { model: User, as: "created_by", attributes: ["id_user", "pseudo"] },
        {
          model: Status,
          as: "status",
          attributes: ["id_status", "name", "color"],
        },
        { model: Games, as: "concerne", attributes: ["id_games", "name"] },
      ],
    });

    if (!challenge) {
      return next(); // cela passe au middleware 404 si aucun challenge n'existe
    }

    return res.json(challenge);
  },

  // création d'un challenge
  async createChallenge(req, res) {
    const { error, value: challengeData } = challengeSchemas.validate(req.body, {
      abortEarly: false,
    }); // afin de venir récupérer tous les message d'erreur

    if (error) {
      return res.status(400).json({
        error: "Erreur de validation",
        details: error.details.map((error) => error.message),
      });
    }
    // utilisateur connecté et req.user contient sont id !! ne pas oublier le middleware d'authentification pour remplir le req.user

    // TODO const id_user = req.user.id; // a tester une fois l'authentification faite, j'ai retiré juste pour tester comme nous n'avons pas encore l'authentification

    // TODO: gérer l'enregistrement ou la récupération du Game avant la création du Challenge
    console.info(`Recherche du jeu RAWG ${challengeData.game}...`)
    let game = await Games.findOne({
      where: {
        rawg_id: challengeData.game
      }
    });

    if (!game) {
      console.info(`Le jeu RAWG #${challengeData.game} n'a pas été trouvé en BDD`)
      console.info(`Récupération du jeu RAWG #${challengeData.game} depuis l'API externe`)
      const gameData = await getGameDetails(challengeData.game);

      console.info(`Enregistrement du jeu RAWG #${challengeData.game} dans la BDD`)
      game = await Games.create({
        name: gameData.name,
        description: gameData.description_raw,
        release_date: gameData.released, // "1990-07-27" 
        background_image: gameData.background_image,
        rawg_id: gameData.id
      });
    }

    console.info(`Enregistrement du challenge dans la BDD`)
    const newChallenge = await Challenge.create({
      name: challengeData.name,
      description: challengeData.description,
      rules_games: challengeData.rules_games,
      date_open: challengeData.date_open,
      date_finish: challengeData.date_finish,
      id_user: req.user.id, // vient simuler le user middleware
      id_status: 7,
      id_games: game.id_games
    });

    return res.status(201).json(newChallenge);
  },

  // mise à jours d'un challenge par le créateur / un modérateur ou l'admin, seulement eux ont le droit

  async updateChallenge(req, res, next) {
    const { id } = req.params;

    const challenge = await Challenge.findByPk(id);
    if (!challenge) return next(); // return le middleware 404

    // Valider les données envoyées
    const { error, value } = challengeSchemas.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      return res.status(400).json({
        error: "Erreur de validation",
        details: error.details.map((error) => error.message),
      });
    }

    // vérifier les droits : créateur du challenge ou modérateur/admin
    const user = req.user;
    if (
      challenge.id_user !== user.id &&
      !["admin", "moderateur"].includes(user.role)
    ) {
      return res.status(403).json({
        error: "Vous n'avez pas les accès pour modifier ce challenge",
      });
    }

    const {
      name,
      description,
      rules_games,
      date_open,
      date_finish,
      id_games,
      id_status,
    } = value;

    // mise à jours des informations

    await challenge.update({
      name,
      description,
      rules_games,
      date_open,
      date_finish,
      id_games,
      id_status,
    });

    return res.json(challenge);
  },

  // suppression d'un challenge
  async deleteChallenge(req, res, next) {
    const { id } = req.params;
    const challenge = await Challenge.findByPk(id, {
      include: [{ model: Status, as: "status" }],
    });

    if (!challenge) {
      return next(); // retourne l'erreur s'il y a pas de challenge en 404
    }

    const user = req.user;
    if (!user)
      return res.status(401).json({ error: "Utilisateur non authentifié" });

    // Récupération des status
    const [statusDeleted, statusAsk, statusRejected] = await Promise.all([
      Status.findOne({ where: { name: "Supprimé" } }),
      Status.findOne({ where: { name: "Demande de suppression" } }),
      Status.findOne({ where: { name: "Demande rejetée" } }),
    ]);

    // Partie Admin / modérateur
    if (["admin", "moderateur"].includes(user.role)) {
      if (challenge.id_status === statusDeleted.id_status) {
        return res
          .status(409)
          .json({ message: "Le challenge a déjà été supprimé" });
      }

      challenge.id_status = statusDeleted.id_status;
      //challenge.date_finish = new Date(); retiré car cela change la date sur la mise à jours donc conflit
      await challenge.save();

      return res.status(200).json({
        message: " Le challenge est supprimé par l'équipe de modération",
      });
    }

    // Créateur du challenge
    if (challenge.id_user === user.id) {
      if (challenge.id_status === statusAsk.id_status) {
        return res.status(409).json({
          message: "Vous avez déjà une demande de suppression en attente",
        });
      }

      if (challenge.id_status === statusDeleted.id_status) {
        return res
          .status(409)
          .json({ message: "Le challenge est déjà supprimé" });
      }

      challenge.id_status = statusAsk.id_status;
      await challenge.save();

      return res.status(202).json({
        message:
          "Votre demande de suppression est bien envoyée à l'équipe de modération",
      });
    }

    // Utilisateur non autorisé
    return res.status(403).json({
      error: "Vous n'avez pas les droits pour supprimer ce challenge",
    });
  },
};

export { challengeController };
