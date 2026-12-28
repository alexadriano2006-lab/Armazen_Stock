import type { Request, Response } from "express";
import { loginUserSchema } from "./auth.schema.js";
import { z } from "zod";
import { authLogin, getAuthenticatedUser  } from "./auth.service.js";
import type { AuthenticatedRequest } from "../../../shared/midllewares/auth.middleware.js";

export async function loginAccount(req: Request, res: Response) {
  const validation = loginUserSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: "Credencias invalidas",
      errors: z.flattenError(validation.error),
    });

    return;
  }

  const result = await authLogin(validation.data);

  return res.status(200).json(result);
}

export async function getCurrentUser(
  req: AuthenticatedRequest,
  res: Response,
) {
  const user = await getAuthenticatedUser(req.user!.id);

  return res.status(200).json({ user });
}