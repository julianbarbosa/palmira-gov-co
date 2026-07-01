import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class UsoSueloService {

    constructor(private http: HttpClient) { }

    get(predio) {
        return this.http.get<any>(`${environment.base}consulta-uso-suelo/${predio}`).toPromise().then((data) => {
            return data;
        });
    }
}
