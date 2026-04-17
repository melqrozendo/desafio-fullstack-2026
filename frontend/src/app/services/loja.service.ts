import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Loja } from "../models/loja.model";
import { MarcaLoja } from "../models/marca-loja.model";

@Injectable({ providedIn: 'root' })
export class LojaService {
    private readonly API = 'http://localhost:3001/lojas';
    private readonly API_1 = 'http://localhost:3001/marcas-lojas';

    constructor(private http: HttpClient) {}

    // requisicao de dados do backend
    getLojas(): Observable<Loja[]> {
        return this.http.get<Loja[]>(this.API);
    }

    getLojasPorMarca(marcaCodigo: string): Observable<MarcaLoja[]> {
        return this.http.get<MarcaLoja[]>(`${this.API_1}/${marcaCodigo}`);
    }

}