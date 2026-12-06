import { Router } from "express";
import { loginAccount } from "./auth.controller.js";

const authRoute = Router();

authRoute.post("/", loginAccount);

export default authRoute;
