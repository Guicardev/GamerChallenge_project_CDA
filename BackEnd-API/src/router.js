import { Router } from "express";
import { userRouter } from "./routers/userRouters.js";
import { gamesRouter } from "./routers/gamesRouter.js";
import { participationRouter } from "./routers/participationRouter.js";
import { challengeRouter } from "./routers/challengeRouter.js";

const router = Router();

// Branchement des routers
router.use("/api/userRouter", userRouter);
//router.use("/api/games", gamesRouter);
//router.use("/api/participationRouter, participationRouter);
router.use("/api/challenges", challengeRouter);

router.get("/", (req, res) => {
  res.send("hello World!");
});

export { router };
