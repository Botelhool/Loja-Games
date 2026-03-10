import { Transform, Type } from "class-transformer";
import {IsNotEmpty, IsOptional, IsUrl, Length, Min, MinDate } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { NumericTransformer } from "../../util/NumericTransformer";

@Entity({name:'tb_produtos'})
export class Produto{

    @PrimaryGeneratedColumn()
    id:number;

    @Column({length:60,nullable:false})
    @IsNotEmpty({message:'O nome do produto é obrigatório!'})
    @Length(4,60,{message:'O tamanho deve ter no mínimo 4 caracteres'})
    @Transform((param)=>param.value.trim())
    nome:string;


    @Column('decimal',{precision:6,nullable:false,scale:2,transformer:new NumericTransformer()})
    @IsNotEmpty({message:'O preço do produto é obrigatório!'})
    @Min(0,{message:'O preço não pode ser negativo'})
    @Type(()=>Number)
    preco:number;   


    @Column('date',{nullable:false})
     @Type(()=>Date)
    dataLancamento:Date;

    @Column('int',{nullable:true,default:0})
    @Min(0,{message:'A quantidade não pode ser negativa'})
    @Transform(({ value }) => parseInt(value, 10))
    quantidade:number;

    @ManyToOne(()=>Categoria,(categoria)=>categoria.produtos,{onDelete:'CASCADE'})
    categoria:Categoria

    @Column('varchar',{length:255,nullable:true})
    @IsOptional()
    imgUrl:string
}