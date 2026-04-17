import { IsNotEmpty, IsString } from "class-validator";

export class CreateMarcaDto {

    @IsString()
    @IsNotEmpty({ message: 'O nome é obrigatório' })
    nome!: string;

} 
