import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class SolicitudAsignacionService {

    url:string =  environment.base;

    constructor(private http: HttpClient) { }
    
    saveSolicitudAsignacion(solicitudAsignacion) {
        return this.http.post<any>(environment.base+'solicitudasignacion/',solicitudAsignacion).toPromise().then((data)=> {
            return data;
        });
    }

    getSolicitudAsignacion(solicitudAsignacion, id){
        return this.http.get<any>(`${this.url}solicitudasignacion/${id}`,solicitudAsignacion).toPromise().then((data)=> {
            return data;
        });
    }

    getFiles(id){
        const headers = new HttpHeaders;
        return this.http.get<any>(`${this.url}file/${id}`, {
            headers: headers
        });
    }

    getDownloadFile(id, title, name): Observable<any>{
        const headers = new HttpHeaders;
       /* return this.http.get<Blob>(environment.base+'file/', {headers, observe: 'response', responseType: 'blob' as 'json'}).toPromise().then((data: any)=> {
            let file = [];
            file.push(data);
            return file;
            //headers: headers
        });*/
       /* return this.http.get(environment.base+'file/download/', {
            headers: headers, responseType: 'blob'
        });*/
        return this.http.get<any>(`${this.url}file/download/${id}/${title}/${name}`, {
            headers: headers
        });
    }

    sendMail(solicitudAsignacion, id){
        return this.http.post<any>(`${this.url}mail/${id}`,solicitudAsignacion).toPromise().then((data)=> {
            return data;
        });
    }

    getBaseUrl(){
        return this.url+'download/';
    }
}