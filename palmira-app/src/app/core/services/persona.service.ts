import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class PersonaService {

    constructor(private http: HttpClient) { }
    
    async get(tipoIdentificacion: string, identificacion:string ){
        return await this.http.get<any>(`${environment.base}persona/${tipoIdentificacion}/${identificacion}`).toPromise().then((data)=>{
           return data;
        });
    }
        
    async savePersona(persona) {
        const data = await this.http.post<any>(`${environment.base}persona`, persona).toPromise();
        return data;
    }
    async updatePersona(persona, id) {
        const data = await this.http.post<any>(`${environment.base}persona/${id}`, persona).toPromise();
        return data;
    }
    
    async getUsuariosPorPermiso(permiso:string ){
        return await this.http.get<any>(`${environment.base}auth/users-permission/${permiso}`).toPromise().then((data)=>{
           return data;
        });
    }
}
