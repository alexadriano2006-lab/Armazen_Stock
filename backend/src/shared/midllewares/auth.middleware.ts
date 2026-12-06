import type { Request, Response, NextFunction } from "express";
import * as Jwt from "jsonwebtoken";
import { AppError } from "../errors/app-error.js";

interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
  };
}

export async function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const auth = req.get("authorization");

  if (!auth) {
    throw new AppError("Token não informado", 401);
  }

  const [tipo, token] = auth.split(" ");

  if (!tipo || tipo.toLowerCase() !== "bearer" || !token) {
    throw new AppError("Token inválido", 401);
  }

  const JWT_SECRET = process.env.JWT_SECRET;

  if (!JWT_SECRET) {
    throw new AppError("JWT_SECRET não configurado", 500);
  }

  const decoded = Jwt.verify(token, JWT_SECRET);

  if (typeof decoded === "string" || !decoded.sub) {
    throw new AppError("Token inválido", 401);
  }

  const userId = Number(decoded.sub);

  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError("Token inválido", 401);
  }

  req.user = {
    id: userId,
  };

  next();
}
