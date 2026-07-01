import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InstanciaProcesoService {

    url:string =  environment.base;
    
    constructor(private http: HttpClient) { }
  
    getAllFormCiudadano() {
        return this.http.get<any>(`${this.url}instanciaproceso`).toPromise().then((data)=>{
            return data;
        });
    }
    
    getTareas($event: string = '') {
        return this.http.get<any>(`${this.url}instanciaproceso/tareas${$event}`).toPromise().then((data)=>{
            return data;
        });
    }
}
