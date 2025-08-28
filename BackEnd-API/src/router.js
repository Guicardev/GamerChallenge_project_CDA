import { Router } from "express";
import { userRouter } from "./routers/userRouter.js";
import { gamesRouter } from "./routers/gamesRouter.js";
import { participationRouter } from "./routers/participationRouter.js";
import { challengeRouter } from "./routers/challengeRouter.js";
import { authRouter } from "./routers/authRouteur.js";

const router = Router();

// Branchement des routers
router.use("/api", authRouter);
router.use("/api", userRouter);
router.use("/api/game", gamesRouter);
//router.use(participationRouter);
router.use("/api/challenge", challengeRouter);

router.get("/", (req, res) => {
  res.send("hello World!");
});

export { router };
