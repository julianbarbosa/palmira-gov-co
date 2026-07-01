import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class DominioService {

    url: string = environment.base;

    constructor(private http: HttpClient) { }

    get(tipoDominio) {
        return this.http.get<any>(`${this.url}dominio/${tipoDominio}`).toPromise().then((data) => {
            return data;
        });
    }

    getByCodigo(codigo) {
        return this.http.get<any>(`${this.url}dominio/codigo/${codigo}`);
    }
}
