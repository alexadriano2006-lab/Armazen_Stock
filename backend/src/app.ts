import express from "express";
import { errorMiddleware } from "./shared/midllewares/error.middleware.js";
import { authMiddleware } from "./shared/midllewares/auth.middleware.js";
import userRoute from "./modules/users/users.routes.js";
import authRoute from "./modules/users/auth/auth.routes.js";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  return res.status(200).json({
    status: "ok",
    message: "API ON",
  });
});

app.use("/auth", authRoute); // Público: login e emissão do JWT
app.use("/users", authMiddleware, userRoute); // Protegido: exige Bearer token

app.use(errorMiddleware);

export default app;