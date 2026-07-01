import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class TipoIdentificacionService {

    constructor(private http: HttpClient) { }

    getAll() {
        return this.http.get<any>(environment.base + 'tipoidentificacion').toPromise().then((data)=> {
            return data;
        });
    }
}
