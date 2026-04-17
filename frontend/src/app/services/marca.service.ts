import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Marca } from "../models/marca.model";


@Injectable({ providedIn: 'root' })
export class MarcaService {
    private readonly API = 'http://localhost:3001/marcas';

    constructor(private http: HttpClient) {}

    // requisição de dados do backend
    getMarcas(): Observable<Marca[]> {
        return this.http.get<Marca[]>(this.API);
    }
}