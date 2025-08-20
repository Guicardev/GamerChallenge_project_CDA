import { Router } from "express";

const challengeRouter = Router();

challengeRouter
  .route("/challenge")
  .get("/", challengeController.getAllChallenge)
  .get("/:id", challengeController.getOneChallenge)
  .post("/", challengeController.createChallenge)
  .patch("/:id", challengeController.updateChallenge)
  .delete("/:id", challengeController.deleteChallenge);

export { challengeRouter };
