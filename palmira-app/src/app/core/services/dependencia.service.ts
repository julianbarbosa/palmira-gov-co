import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class DependenciaService {

    url: string = environment.base;

    constructor(private http: HttpClient) { }

    getByRole(rolName) {
        return this.http.get<any>(`${this.url}dependencia/${rolName}`).toPromise().then((data) => {
            return data;
        });
    }
}
