/*challengeRouter
    .route('/challenge')
    .get('/', challengeController.getAllChallenge) OK
    .get('/:id', challengeController.getOneChallenge) ok
    .post('/', challengeController.createChallenge) ok 
    .patch('/:id', challengeController.updateChallenge)
    .delete('/:id', challengeController.deleteChallenge); ok
    .post("/:id/request-delete", challengeDeleteRequest.createRequest); > plus besoin on est passé par le status pour mettre à jours les informations de suppressions 
    */

import { date } from "joi";
import {
  Challenge,
  Games,
  User,
  Status,
  Participation,
} from "../../Sequelize/Associations.js";
import { challengeSchemas } from "../schemas/challengeSchema.js";

const challengeController = {
  // informations pas de try/catch car nous sommes en express5 qui gère automatiquement et qui bascule vers nos middleware d'erreurs
  // On vient récupérer tous les challenges
  async getAllChallenge(_req, res) {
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
    // res.status(200).json(challenges); forcing du code 200 ok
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
    // res.status(200).json(challenges);
  },

  // création d'un challenge
  async createChallenge(req, res) {
    const { error, value } = challengeSchemas.validate(req.body, {
      abortEarly: false, // afin de venir récupérer tous les message d'erreur
    });

    if (error) {
      return res.status(400).json({
        error: "Erreur de validation",
        details: error.details.map((error) => error.message),
      });
    }
    // utilisateur connecté et req.user contient sont id !! ne pas oublier le middleware d'authentification pour remplir le req.user

    // TODO const id_user = req.user.id; // a tester une fois l'authentification faite, j'ai retiré juste pour tester comme nous n'avons pas encore l'authentification

    // TODO: gérer l'enregistrement ou la récupération du Game avant la création du Challenge
    const {
      name,
      description,
      rules_games,
      date_open,
      date_finish,
      id_games,
      id_status,
    } = value;

    const newChallenge = await Challenge.create({
      name,
      description,
      rules_games,
      date_open,
      date_finish,
      id_user: req.user.id, // vient simuler le user middleware
      id_games,
      id_status,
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

  async deleteChallenge(req, res, next) {
    const { id } = req.params;
    const challenge = await Challenge.findByPk(id, {
      include: [{ model: Status, as: "status" }],
    });

    if (!challenge) {
      return next(); // retourne l'erreur s'il y a pas de challenge en 404
    }

    const user = req.user;
    if (!user) {
      return res.status(401).json({ error: "Utilisateur non authentifié" });
    }

    /*if (user.role === "admin" || user.role === "moderateur") {
    await challenge.destroy();
    return res.status(204).end();
  }*/

    // Récupération des status
    const [statusDeleted, statusAsk, statusRejected] = await Promise.all([
      Status.findOne({ where: { name: "Supprimé" } }),
      Status.findOne({ where: { name: "Demande de suppresion" } }),
      Status.findOne({ where: { name: "Demande rejetée" } }),
    ]);

    // Partie Admin / modérateur
    if (["admin", "moderateur"].includes(user.role)) {
      if (challenge.id_status === statusDeleted.id_status) {
        return res
          .status(409)
          .json({ message: "Le challenge a déjç été supprimé" });
      }

      challenge.id_status = statusDeleted.id_status;
      challenge.date_finish = new Date();
      await challenge.save();

      return res.status(200).json({
        message:
          challenge.id_status === statusAsk.id_status
            ? "La demande de suppression a été acceptée et le challenge a été supprimé"
            : " Le challenge a été supprimé par l'équipe de modération",
      });
    }

    // Cas du créateur de challenge
    if (challenge.id_user === user.id) {
      if (challenge.id_status === statusAsk.id_status) {
        return res.status(409).json({
          message:
            "Vous avez déjà une demande de suppression pour ce challenge en attente",
        });
      }

      if (challenge.id_status === statusDeleted.id_status) {
        return res.status(409).json({
          message: "Le challenge est déjà supprimé",
        });
      }

      // Une créatop, de deùa,de de suppression
      challenge.id_status = statusAsk.id_status;
      await challenge.save();

      return res.status(202).json({
        message:
          "Votre demande de suppression est bien envoyé à l'équipe de modération",
      });

      // Pour un utilisateur non autorisé
      return res.status(403).json({
        error: "Vous n'avez pas les accès de supprimer ce challenge",
      });
    }
  }

    export { challengeController };
  /*  // Les différents status pour la suppressions
    const statusDeleted = await Status.findOne({
      where: { name: "Supprimé" },
    });

    const statusAsk = await Status.findOne({
      where: { name: "Demande de suppression" },
    });

    const statusRejected = await Status.findOne({
      where: { name: "Demande rejetée" },
    });

    // Les droits de la modération avec le status supprimé - version simplifié
    /*if (["admin", "moderateur"].includes(user.role)) {
    challenge.id_status = statusDeleted.id_status;
    challenge.date_finish = new Date();
    await challenge.save(); // pour garder la trace dans la BDD

    return res.status(200).json({
      message: "Le challenge a été supprimé par l'équipe modératrice",
    });
  }

    // Admin / modération version complète et changement de status automatique
    if (["admin", "moderateur"].includes(user.role)) {
      switch (challenge.id_status) {
        case statusAsk.id_status: // demande en attente
          // Un exemple : accepter la suppression
          challenge.id_status = statusDeleted.id_status;

          challenge.date_finish = new Date();

          return res.status(200).json({
            message:
              "La demande de suppression a été acceptée et le challenge a été supprimé.",
          });

        case statusDeleted.id_status: //déjà supprimé
          return res.status(409).json({
            message: "Le challenge a déjà été supprimé.",
          });

        case statusRejected.id_status: // demande rejetée
        default: // autre statut
          challenge.id_status = statusDeleted.id_status;
          challenge.date_finish = new Date();
          await challenge.save();
          return res.status(200).json({
            message: "Le challenge a été supprimé par l'équipe modératrice.",
          });
      }
    }

  // L'utilisateur (le créateur) fait la demande de suppression version simplifié
  if (challenge.id_user === user.id) {
    if (challenge.status.name_status === statusAsk.id_status) {
      // status 409 pour indiquer qu'il y a un conflit
      return res.status(409).json({
        message:
          "Désolé vous avez déjà une demande de suppression en attente, veuillez patienter",
      });
    }

    challenge.id_status = statusAsk.id_status;
    await challenge.save(); // pour garder la trace dans la BDD

    return res.status(202).json({
      message:
        "Votre demande de suppression est envoyé à l'équipe de modération, un retour sera fait sous 72heures",
    });
  }

    // Créateur du challenge, version plus complète et automatique
    if (challenge.id_user === user.id) {
      switch (challenge.id_status) {
        case statusAsk.id_status:
          return res.status(409).json({
            message: "Vous avez déjà une demande de suppression en attente.",
          });

        case statusDeleted.id_status:
          return res.status(409).json({
            message: "Le challenge a déjà été supprimé.",
          });

        case statusRejected.id_status:
        default:
          challenge.id_status = statusAsk.id_status;
          await challenge.save();
          return res.status(202).json({
            message:
              "Votre demande de suppression a été envoyée à l'équipe de modération.",
          });
      }
    }

    // pour les utilisateurs qui n'ont pas les accès (exemple utilisateur non connecté)
    return res
      .status(403)
      .json({ error: "Vous n'avez pas le droit de supprimer ce challenge" });
  },
};*/


