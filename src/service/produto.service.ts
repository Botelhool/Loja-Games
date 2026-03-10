import { Body, HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { Produto } from "../produto/entities/produto.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { DeleteResult } from "typeorm";
import { CategoriaService } from "../categoria/service/categoria.service";


@Injectable()
export class ProdutoService {

    constructor(@InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,
    private categoriaService: CategoriaService) { }




    async findById(id: number): Promise<Produto> {
        const resultado = await this.produtoRepository.findOne({ where: { id }, relations: { categoria: true } });

        if (resultado === null)
            throw new HttpException('Produto não encontrado!', HttpStatus.BAD_REQUEST);

        return resultado;
    }

    findAll(): Promise<Produto[]> {
        return this.produtoRepository.find({ relations: { categoria: true } });
    }

    async create(produto: Produto): Promise<Produto> {
        
        //Verifica se a categoria existe
        await this.categoriaService.findById(produto.categoria.id);

        return this.produtoRepository.save(produto);
    }

    async update(produto: Produto): Promise<Produto> {
        console.log(produto)
        await this.findById(produto.id)
        return this.produtoRepository.save(produto);

    }


    async delete(id: number): Promise<DeleteResult> {

    await this.findById(id);

    return this.produtoRepository.delete(id);
}

}




