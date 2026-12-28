import express from "express";
import { errorMiddleware } from "./shared/midllewares/error.middleware.js";
import { authMiddleware } from "./shared/midllewares/auth.middleware.js";
import userRoute from "./modules/users/users.routes.js";
import authRoute from "./modules/users/auth/auth.routes.js";
import profileRoute from "./modules/profile/routes.js";
import produtoRoute from "./modules/produtos/produtos.routes.js";
import permissionRoute from "./modules/permissoes/routes.js";

const app = express();

app.use(express.json());

const allowedOrigins = new Set(
  (
    process.env.CORS_ORIGINS ??
    "http://localhost:8081,http://127.0.0.1:8081"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

app.use((req, res, next) => {
  const origin = req.get("origin");

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
    res.setHeader("Vary", "Origin");
  }

  if (req.method === "OPTIONS") {
    res.sendStatus(origin && !allowedOrigins.has(origin) ? 403 : 204);
    return;
  }

  next();
});

app.get("/health", (_req, res) => {
  return res.status(200).json({
    status: "ok",
    message: "API ON",
  });
});

app.use("/auth", authRoute); // Público: login e emissão do JWT
app.use("/users", authMiddleware, userRoute); // Protegido: exige Bearer token
app.use("/profiles", authMiddleware, profileRoute);
app.use("/produtos", authMiddleware, produtoRoute);
app.use("/permissions", authMiddleware, permissionRoute);

app.use(errorMiddleware);

export default app;