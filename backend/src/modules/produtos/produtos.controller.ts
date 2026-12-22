import { ProdutosService } from "./produtos.service.js";
import { Request, Response } from "express";
import {CriarProdutoSchema, AtualizarProdutoSchema} from './produtos.schema.js'
import {number, z} from 'zod'
import { safeParse } from "zod";
import { error } from "node:console";


export class ProdutoController {

    private ProdutosService = new ProdutosService();

    async postarProduto(req : Request, res: Response){

        const validation = CriarProdutoSchema.safeParse(req.body)

        if(!validation.success) {
            res.status(400).json({
                message: 'Parametros invalidos',
                errors: z.flattenError(validation.error),
            })
            return;
        }

        const produto = await this.ProdutosService.registrarProduto(validation.data)

        res.status(201).json({
            produto : {
                id : produto.id,
                nome : produto.nome,
                sku: produto.sku,
                quantidadeAtual: produto.quantidadeAtual
            } 
        })
    }


    async atualizarProduto(req: Request, res: Response){

        const validation = AtualizarProdutoSchema.safeParse(req.body)
        const produtoId = Number(req.params.id);


        if(!validation.success) {
            res.status(400).json({
                message: 'nao foi posssivel atualizar este produto',
                errors: z.flattenError(validation.error),
            })
            return;
        }

        const produtoAtualizado = await this.ProdutosService.atualizarProduto(produtoId, validation.data)

        res.status(201).json({
            produtoAtualizado: {
                id: produtoAtualizado.id,
                nome : produtoAtualizado.nome,
                sku: produtoAtualizado.sku,
                quantidadeAtual: produtoAtualizado.quantidadeAtual
            }
        })
    }
}