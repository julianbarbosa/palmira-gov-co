import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class InstanciaProcesoService {

    url:string =  environment.base;

    constructor(private http: HttpClient) { }
    
    saveInstanciaProceso(instancia) {
        return this.http.post<any>(environment.base+'instanciaproceso/',instancia).toPromise().then((data)=> {
            return data;
        });
    }

    getInstancia() {
        return this.http.get<any>(environment.base+'instanciaproceso/all').toPromise().then((data)=> {
            return data;
        });
    }

    getUpdateEstado(formVisita, id){
        return this.http.post<any>(`${this.url}instanciaproceso/estado/${id}`, formVisita).toPromise().then((data) => {
            return data;
        });
    }
}