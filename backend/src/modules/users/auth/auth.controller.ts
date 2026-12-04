import type { Request, Response } from "express";
import {loginUserSchema} from './auth.schema.js'
import {z} from 'zod'
import {authLogin} from './auth.service.js'


export async function loginAccount(req: Request, res: Response) {

    const validation = loginUserSchema.safeParse(req.body)

    if(!validation.success) {
       res.status(400).json(
        { message: 'Credencias invalidas',
          errors: z.flattenError(validation.error),
        })

        return;
    }

    const result = await authLogin(validation.data);
    
    return res.status(200).json(result);
}
