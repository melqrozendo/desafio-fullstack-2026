import { IsNotEmpty } from "class-validator";

export class CreateMarcasLojaDto {
    @IsNotEmpty()
    fk_marca!: string;

    @IsNotEmpty()
    fk_loja!: string;
}
