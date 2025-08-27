import { Router } from "express";
import { authController } from "../controllers/authControllers.js";

const authRouter = Router();

authRouter.route("/register").post(authController.register);
authRouter.route("/login").post(authController.login);

export { authRouter };
