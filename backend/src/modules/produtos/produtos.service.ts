import { id } from "zod/locales";
import { AppError } from "../../shared/errors/app-error.js";
import { ProdutosRepository } from "./produtos.repository.js";
import { criarProdutoInput, atualizarProdutoInput } from "./produtos.schema.js";

import { number, string } from "zod";
import app from "../../app.js";
import { throwDeprecation } from "node:process";

export class ProdutosService {

    private produtosRespository = new ProdutosRepository();
    
    // 1 - criar
    async registrarProduto(data: criarProdutoInput) {

     return await this.produtosRespository.criarProduto(data)

   }

    // 2 - atualizar
    async atualizarProduto(id: number, data: atualizarProdutoInput){

    const produto = await this.produtosRespository.atualizarProdutoPorId(id, data)

    if(!produto || null){
        throw new AppError('Não foi possivel atualizar este produto', 401);
    }
     return produto;
  }

  // 3 - deletar produto
  async deletarProduto(id: number){
    
    const produtoId = await this.produtosRespository.buscarPorId(id)

    if (!produtoId) {
        throw new AppError('nao foi possivel deletar, produto inexistent4e', 404)
    }

    return await this.produtosRespository.deletarPorId(id);
  }
   
   // 4 - consultar por ID 
   async consultarPorId(id: number){

    const produtoId = await this.produtosRespository.buscarPorId(id)

    if(!produtoId){
        throw new AppError('Produto não encontrado', 404)
    }
    return produtoId;
   }


   // 5 - listar todos os produtos
   async listarTodosProdutosPorOrdemId(){

    const produtos = await this.produtosRespository.listarTodosOsProdutos();

    if(produtos.length === 0) {
        throw new AppError('Nao ha produtos cadastrados', 500)
    }

    return produtos;
     
   }

   // 6 - consultar por SKU
   async consultarPorSku(sku: string) {
    
    const produtoSku = await this.produtosRespository.buscarPorSku(sku)

    if(!produtoSku || null) {
        throw new AppError('Produto não encontrado', 404)
    }
    return produtoSku;
  }



}