import { Type } from "class-transformer";
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class CreateProdutoDto {

    @IsNotEmpty()
    fk_marca!: number | string;

    @IsNotEmpty()
    fk_loja!: number | string;

    @IsString()
    @IsNotEmpty({ message: 'O modelo é obrigatório' })
    modelo!: string;

    @IsString()
    @IsNotEmpty({ message: 'A versão é obrigatório'})
    versao!: string;

    @IsString()
    @IsNotEmpty({ message: 'O ano é obrigatório'})
    ano!: string;

    @IsNumber()
    @Min(0)
    @Type(() => Number)
    valor!: number;

    @IsInt()
    @Min(0)
    @IsOptional()
    @Type(() => Number)
    quilometragem!: number;

    @IsString()
    @IsOptional()
    descricao?: string;

} 
