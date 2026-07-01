import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    url:string =  environment.base;

    constructor(private http: HttpClient, private router: Router) { }

    async login(credentials) {
        const navigation = this.router.getCurrentNavigation();
        let url = '/';
        if (navigation) {
            url = navigation.extractedUrl.toString();
        }
        var arrayEntorno = url.split('/');
        var entorno = arrayEntorno[1];
        
        return await this.http.post<any>(`${this.url}auth/login`, credentials).toPromise().then((data)=> {
            data.entorno = entorno;
            return data;
        }, () => {
            return null;
        });
    }
    
    logout() {
        localStorage.setItem('isAuthenticated', null);
        localStorage.setItem('user_id', null);
        localStorage.setItem('persona_id', null); 
        localStorage.setItem('username', null); 
        localStorage.setItem('token', null);
        localStorage.setItem('user_nombre', null); 
        localStorage.setItem('permissions', null);         
    }
    
    getAuthorizationToken() {
        return localStorage.getItem('token');
    }
    
    getIsAuth() {
        return localStorage.getItem('isAuthenticated');
    }
    
    getRoleName(roleName){
        return this.http.get<any>(`${this.url}auth/users-permission/${roleName}`).toPromise().then((data) => {
            return data;
        });
    }
}
