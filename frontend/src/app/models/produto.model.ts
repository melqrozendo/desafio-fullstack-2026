// 1 - Inicializa descrevendo a Entity do backend para o Frontend
import { Loja } from "./loja.model";
import { Marca } from "./marca.model";

export interface Produto {
    codigo: string;
    marca: Marca;
    loja: Loja;
    modelo: string;
    versao: string;
    ano: string;
    quilometragem: number;
    valor: number;
    descricao: string;
    data_cadastro: string;
    data_update: string;
    imagens: { path: string, url?: string }[];
}