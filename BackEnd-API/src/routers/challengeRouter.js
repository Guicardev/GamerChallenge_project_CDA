import { Router } from "express";
import { challengeController } from "../controllers/challengeControllers.js";
import { validatePositiveInt } from "../middlewares/validate/validateInt.js";
import { challengeLimiter } from "../middlewares/rateLimiting/rateLimiting.js";

const challengeRouter = Router();

// Applique le limiter à toutes les routes de ce router
challengeController.use(challengeLimiter);

// Routes pour tous les challenges
challengeRouter
  .route("/")
  .get(challengeController.getAllChallenge)
  .post(challengeController.createChallenge);

// Routes pour les challenges spécifique > par ID
challengeRouter
  .route("/:id")
  .all(validatePositiveInt("id"))
  .get(challengeController.getOneChallenge)
  // .patch(challengeController.updateChallenge) > à faire plus tard avec API
  .delete(challengeController.deleteChallenge);

export { challengeRouter };
