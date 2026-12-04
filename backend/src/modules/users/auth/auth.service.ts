import { findUserByEmailForAuth, updateLastLogin } from './auth.repository.js';
import type { LoginUserInput } from './auth.schema.js';
import { AppError } from '../../../shared/errors/app-error.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


export async function authLogin(data: LoginUserInput) {
  const user = await findUserByEmailForAuth(data.email);

  if (!user) {
    throw new AppError('Credenciais inválidas', 401);
  }

  const senhaValida = await bcrypt.compare(data.password, user.password);

  if (!senhaValida) {
    throw new AppError('Credenciais inválidas', 401);
  }

  if (user.status != true) {
    throw new AppError('Acesso negado', 403);
  }

  await updateLastLogin(user.id);

  const token = await generateToken(user.id);

  console.log('TOKEN:', token);
  console.log('TIPO:', typeof token);
  console.log('É STRING:', typeof token === 'string');

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}

export async function generateToken(userId: number) {
  // geração do JWT
  const JWT_SECRET = process.env.JWT_SECRET;

  if (!JWT_SECRET) {
    throw new AppError('JWT_SECRET não configurado', 500);
  }

  return jwt.sign({ sub: String(userId) }, JWT_SECRET, { expiresIn: '1h' });
}
