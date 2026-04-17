import { IsNotEmpty, IsString } from "class-validator";

export class CreateLojaDto {

    @IsString()
    @IsNotEmpty({ message: 'O nome é obrigatório' })
    nome!: string;

}
