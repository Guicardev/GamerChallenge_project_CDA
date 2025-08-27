import { Router } from "express";
import { userController } from "../controllers/userControllers.js";
import { authenticateToken } from "../middlewares/authentication/authenticateToken.js";

const userRouter = Router();

//Routes standard User
userRouter
  .route("/profile/:id")
  .get(userController.getUserInfo)
  .patch(userController.EditUserInfo)
  .delete(userController.deleteUserInfo);

// Route pour l'utilisateur actuel (authentifié)
userRouter
  .route("/me")
  .get(authenticateToken, userController.getMyInfo)

//Route Leaderboard
userRouter.route("/leaderboard").get(userController.getBestsUser);

// Route de creation de compte
// userRouter.post("/register", userController.createUser);

export { userRouter };
