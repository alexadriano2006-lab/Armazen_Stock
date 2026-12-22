import { id } from "zod/locales";
import { AppError } from "../../shared/errors/app-error.js";
import { ProdutosRepository } from "./produtos.repository.js";
import { criarProdutoInput, atualizarProdutoInput } from "./produtos.schema.js";

import { number, string } from "zod";
import app from "../../app.js";

export class ProdutosService {

    private produtosRespository = new ProdutosRepository();
    
    async registrarProduto(data: criarProdutoInput) {

    const produtoexistente = await this.produtosRespository.buscarPorSku(data.sku)

    if(produtoexistente) {
         throw new AppError('Já existe um produto utilizando este código', 404)
    }
     return await this.produtosRespository.criarProduto(data)

   }

   async listarTodosProdutosPorOrdemId(){

    const produtos = await this.produtosRespository.listarTodosOsProdutos();

    if(produtos !== null) {
        throw new AppError('Nao foi possivel carregar lista', 500)
    }

    return produtos
     
   }

   async consultarPorId(id: number){

    const produtoId = await this.produtosRespository.buscarPorId(id)

    if(!produtoId){
        throw new AppError('Produto não encontrado', 404)
    }
    return produtoId;
   }

   async consultarPorSku(sku: string) {
    
    const produtoSku = await this.produtosRespository.buscarPorSku(sku)

    if(!produtoSku || null) {
        throw new AppError('Produto não encontrado', 404)
    }
    return produtoSku;
  }

  async atualizarProduto(id: number, data: atualizarProdutoInput){

    const produto = await this.produtosRespository.atualizarProdutoPorId(id, data)

    if(!produto || null){
        throw new AppError('Não foi possivel atualizar este produto', 401);
    }
     return produto;
  }

}