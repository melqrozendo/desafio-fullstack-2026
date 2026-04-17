import { Loja } from "./loja.model";
import { Marca } from "./marca.model";

export interface MarcaLoja {
    codigo: string;
    marca: Marca;
    loja: Loja;
}