import { Router } from "express";
/* import { userRouter } from "./routers/userRouters.js";
import { gamesRouter } from "./routers/gamesRouter.js";
import { participationRouter } from "./routers/participationRouter.js"; */
import { challengeRouter } from "./routers/challengeRouter.js";

const router = Router();

// Branchement des routers
//router.use(userRouter);
//router.use(gamesRouter);
//router.use(participationRouter);
router.use("/api/challenge", challengeRouter);

router.get("/", (req, res) => {
  res.send("Hello people!!!!");
});

export { router };
