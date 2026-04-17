// 2 - conexao do service com o backend uso de metodo do RestAPI 
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Produto } from "../models/produto.model";

@Injectable({ providedIn: 'root' })
export class ProdutoService {
    private readonly API = 'http://localhost:3001/produtos';

    constructor(private http: HttpClient) {}

    // requisição de dados do backend
    getProdutos(): Observable<Produto[]> {
        return this.http.get<Produto[]>(this.API);
    }

    // Método: Criar-Editar-Deletar
    // Uso do  Partial<Produto> é opcional
    create(prod: Produto | FormData): Observable<Produto> {
        return this.http.post<Produto>(this.API, prod);
    }

    update(codigo: string, prod: Produto | FormData): Observable<Produto> {
        return this.http.patch<Produto>(`${this.API}/${codigo}`, prod);
    }

    delete(codigo: string): Observable<void> {
        return this.http.delete<void>(`${this.API}/${codigo}`);
    }
}