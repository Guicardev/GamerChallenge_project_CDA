import { Router } from "express";
import { userController } from "../controllers/userController.js";

const userRouter = Router();

userRouter.route("/register").post(userController.register);

//Routes standard User
userRouter
  .route("/profile/:id")
  .get(userController.getMyInfo)
  .patch(userController.EditUserInfo)
  .delete(userController.deleteUserInfo);

//Route Leaderboard
userRouter.get("/leaderboard", userController.getBestsUser);

// Route de creation de compte
// userRouter.post("/register", userController.createUser);

export { userRouter };
