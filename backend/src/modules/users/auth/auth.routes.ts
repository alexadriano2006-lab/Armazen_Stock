import { Router } from "express";
import { loginAccount, getCurrentUser } from "./auth.controller.js";
import { authMiddleware } from "../../../shared/midllewares/auth.middleware.js";

const authRoute = Router();

authRoute.post("/", loginAccount);
authRoute.get("/me", authMiddleware, getCurrentUser);


export default authRoute;
