import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class EstratificacionService {

    url:string=environment.base;

    constructor(private http: HttpClient) { }
    
    save(objeto) {
        return this.http.post<any>(this.url+'estratificacion', objeto)
    }

    consultarPredioSolicitante(id) {
        return this.http.get<any>(this.url+'estratificacion/' + id)
    }

    descargarDocumentacion(objeto) {
        return this.http.post<any>(this.url + 'estratificacion/download', objeto)
    }

    almacenarRespuestaAsignacion(objeto) {
        return this.http.post<any>(this.url + 'estratificacion/respuesta-asignacion', objeto)
    }
}