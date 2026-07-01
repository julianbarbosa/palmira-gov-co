import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class BarrioService {

    url: string = environment.base;

    constructor(private http: HttpClient) { }

    getBarrios() {
        return this.http.get<any>(`${this.url}barrios/1`).toPromise().then((data) => {
            return data;
        });
    }

    getBarriosUrbano() {
        return this.http.get<any>(`${this.url}barrios/1`).toPromise().then((data) => {
            let urbano = [];
            let i;
            for (i = 0; i < data.length; i++) {
                if (data[i].comuna_id <= 7) {
                    urbano.push(data[i]);
                }
            }
            return urbano;
        });
    }
    getBarriosRural() {
        return this.http.get<any>(`${this.url}barrios/1`).toPromise().then((data) => {
            let rural = [];
            let i;
            for (i = 0; i < data.length; i++) {
                if (data[i].comuna_id > 7) {
                    rural.push(data[i]);
                }
            }
            return rural;
        });
    }
    
    search(name) {
        return this.http.get<any>(environment.base+'barrios/'+name).pipe(
            map(response => response)
        );
    }
}
