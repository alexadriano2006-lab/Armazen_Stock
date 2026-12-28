import { ProdutosService } from "./produtos.service.js";
import { Request, Response } from "express";
import {CriarProdutoSchema, AtualizarProdutoSchema} from './produtos.schema.js'
import {number, z} from 'zod'
import { safeParse } from "zod";
import { error } from "node:console";
import { throwDeprecation } from "node:process";
import { id } from "zod/locales";


export class ProdutoController {

    private ProdutosService = new ProdutosService();

    // 1 - criar produto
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

        return res.status(201).json({
            produto : {
                id : produto.id,
                nome : produto.nome,
                sku: produto.sku,
                quantidadeAtual: produto.quantidadeAtual
            } 
        })
    }


    // 2 - atualizar produto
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

        return res.status(201).json({
            produtoAtualizado: {
                id: produtoAtualizado.id,
                nome : produtoAtualizado.nome,
                sku: produtoAtualizado.sku,
                quantidadeAtual: produtoAtualizado.quantidadeAtual
            }
        })
    }

    // 3 - deletar usuario
    async deletarProduto(req: Request, res: Response) {

        const userId = Number(req.params.id)

        if(!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                message : 'ID invalido'
            });
        }

        const produtoExistente = await this.ProdutosService.consultarPorId(userId)

        if (!produtoExistente) {
            return res.status(400).json({
                message: 'Produto inexistente'
            })
        }

        await this.ProdutosService.deletarProduto(userId)

        return res.status(200).json({
            message : 'produto deletado com sucesso',
            produto: produtoExistente
        });
    }


    // 4 -  buscar produto por ID
    async buscarProdutosPorId(req: Request, res: Response) {
        
        const produtoId = Number(req.params.id)

        if(!produtoId) {
            return res.status(400).json({
                error: 'Produto inexistente'
            })
        }

        const produto = await this.ProdutosService.consultarPorId(produtoId)

        return res.status(200).json(produto)
    }

    
    // 5 - listar todos os produtos
    async buscarTodosOsProdutos(_req: Request, res: Response){

        const produtos = await 
        this.ProdutosService.listarTodosProdutosPorOrdemId()

        if(produtos.length === 0) {
            return res.status(400).json({
                message : 'nao ha produtos cadastrados',
            })
        }

        return res.status(200).json(produtos)
    }


    // 6 - buscar por SKU
    async consultarPorSku(req: Request, res: Response) {
    if (!req.params.sku) {
        return res.status(400).json({ message: "SKU obrigatório" });
    }

    const consulta = await this.ProdutosService.consultarPorSku(String(req.params.sku));

    if (!consulta) {
        return res.status(404).json({ message: "Produto não encontrado" });
    }

    return res.status(200).json(consulta);
    }
}