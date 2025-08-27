import { Router } from "express";
import { userController } from "../controllers/userController.js";
// import { authenticateToken } from "../middlewares/authentication/authenticateToken.js";

const userRouter = Router();

userRouter.route("/register").post(userController.register);
userRouter.route("/login").post(userController.login);

//Routes standard User
userRouter
  .route("/profile/:id")
  .get(userController.getMyInfo)
  .patch(userController.EditUserInfo)
  .delete(userController.deleteUserInfo);

//Route Leaderboard
userRouter.route("/leaderboard").get(userController.getBestsUser);

// Route de creation de compte
// userRouter.post("/register", userController.createUser);

export { userRouter };
