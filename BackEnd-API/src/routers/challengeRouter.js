import { Router } from "express";
import { challengeController } from "../controllers/challengeControllers.js";
import { validatePositiveInt } from "../middlewares/validate/validateInt.js";
import { challengeLimiter } from "../middlewares/rateLimiting/rateLimiting.js";
import { authenticateToken } from "../middlewares/authentication/authenticateToken.js";

const challengeRouter = Router();

// Applique le limiter à toutes les routes de ce router
challengeRouter.use(challengeLimiter);

// Routes pour tous les challenges
challengeRouter
  .route("/")
  .get(challengeController.getAllChallenges)
  .post(authenticateToken, challengeController.createChallenge);

// Routes pour les challenges spécifique > par ID
challengeRouter
  .route("/:id")
  .all(validatePositiveInt("id"))
  .get(challengeController.getOneChallenge)
  .patch(challengeController.updateChallenge)
  .delete(challengeController.deleteChallenge);

export { challengeRouter };
