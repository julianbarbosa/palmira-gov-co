import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class SolicitudSisbenService {
    
    private readonly url: string = environment.base;

    constructor(private http: HttpClient) { }

    saveSolicitudSisben(objeto: any): Observable<any> {
        return this.http.post<any>(this.url + 'solicitud-sisben', objeto);
    }

    verSolicitudSisben(id: string | null) {
        return this.http.get<any>(this.url + 'solicitud-sisben/' + id);
    }

    saveEmpaquetar(objeto: any): Observable<any> {
        return this.http.post<any>(this.url + 'empaquetar-solicitud-sisben', objeto)
    }

    verEmpaquetacionSisben(id: string | null | number) {
        return this.http.get<any>(this.url + 'empaquetar-solicitud-sisben/' + id);
    }

    saveEstadoPersona(objeto: any): Observable<any> {
        return this.http.post<any>(this.url + 'empaquetar-solicitud-sisben/estado', objeto)
    }
    verPersonaCreacion(id: string) {
        return this.http.get<any>(this.url + 'solicitud-sisben/' + id);
    }

    editarSolicitudSisben(objeto: any, id: string) {
        return this.http.put<any>(this.url + 'planeacion/sisben/' + id, objeto);
    }

    consultarEmpaquetacionSisben(obj: any) {
        return this.http.post<any>(this.url + 'empaquetar-solicitud-sisben/traer-datos', obj)
    }

    consultarEstados() {
        return this.http.get<any>(this.url + 'empaquetar-solicitud-sisben/consultar-estados');
    }

    finalizarPaqueteSisben(id) {
        return this.http.post<any>(this.url + 'empaquetar-solicitud-sisben/finalizar', id);
    }

    datosSolicitudSisbenSinFicha(id) {
        return this.http.get<any>(this.url + 'solicitud-sisben/ficha/'+id);
    }

    descargarDocumentos(documento, instancia_id) {
        return this.http.get<any>(this.url + 'solicitud-sisben/'+documento+'/'+instancia_id);
    }

    validacionFuncionarioParaRadicar(data, instancia_id) {
        return this.http.post<any>(this.url + 'solicitud-sisben/validar-solicitud/funcionario/'+instancia_id, data);
    }

}