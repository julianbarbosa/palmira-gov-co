import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class PersonaDocumentoService {

    url:string =  environment.base;

    constructor(private http: HttpClient) { }

    saveDocumento(personaDocumento, id, title) {
       /* return this.http.post<any>(environment.base+'file/',personaDocumento).toPromise().then((data : any)=> {
                return data;
        });*/
        const headers = new HttpHeaders({
            'Content-Type': 'multipart/form-data'
        });
        return this.http.post<any>(`${this.url}file/${id}/${title}`, personaDocumento, {
            headers: headers
        });
    }
    
    savePersonaDocumento(personaDocumento) {
        return this.http.post<any>(environment.base+'personadocumento/',personaDocumento).toPromise().then((data : any)=> {
                return data;
        });
    }
}