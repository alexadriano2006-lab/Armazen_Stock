import { id } from 'zod/locales'
import prisma from '../../config/database.js'
import { criarProdutoInput, atualizarProdutoInput } from './produtos.schema.js' 

const publicUserSelect = {
  id: true,
  nome: true,
  sku: true,
  quantidadeAtual : true,
} as const 

export class ProdutosRepository {

 async criarProduto(data: criarProdutoInput) {
    return await prisma.produto.create({
        data,
        select : publicUserSelect,
    })
 }

 async listarTodosOsProdutos(){
    return await prisma.produto.findMany({
        orderBy : {
            id: 'asc',
        },
    })
 }

 async buscarPorId (id: number) {
    return await prisma.produto.findUnique({
        where : {id},
    })
 }

 async buscarPorSku(sku: string){
    return await prisma.produto.findMany({
        where : {
            sku
        },
        select: publicUserSelect,
    })
 }

 async atualizarProdutoPorId(id: number, data: atualizarProdutoInput) {
    return await prisma.produto.update({
        where: {id},
        data,
        select: publicUserSelect,
    })
 }



}
