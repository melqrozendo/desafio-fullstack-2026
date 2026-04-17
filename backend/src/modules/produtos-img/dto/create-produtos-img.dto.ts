import { IsNotEmpty, IsString } from "class-validator";

export class CreateProdutosImgDto {

    @IsNotEmpty()
    fk_produto!: number;

    @IsString()
    @IsNotEmpty({ message: 'O path é obrigatório'}) 
    path!: string;
}
