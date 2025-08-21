import { Router } from "express";
import { challengeController } from "../controllers/challengeControllers.js";

const challengeRouter = Router();

// Routes pour tous les challenges
challengeRouter
  .route("/")
  .get(challengeController.getAllChallenge)
  .post(challengeController.createChallenge);

// Routes pour les challenges spécifique > par ID
challengeRouter
  .route("/:id")
  .get(challengeController.getOneChallenge)
  .patch(challengeController.updateChallenge)
  .delete(challengeController.deleteChallenge);

export { challengeRouter };
