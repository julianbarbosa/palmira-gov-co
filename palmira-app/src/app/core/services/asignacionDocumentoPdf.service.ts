import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class asignacionDocumentoPdfService {

    url:string =  environment.base;

    constructor(private http: HttpClient) { }

    generarDocumento(asignacion, id) {
        return this.http.post<any>(`${this.url}asignaciondocumento/${id}`,asignacion).toPromise().then((data)=> {
            return data;
        });
    }
}
