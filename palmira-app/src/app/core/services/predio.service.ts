import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class PredioService {

    constructor(private http: HttpClient) { }
    
    savePredio(predio) {
        return this.http.post<any>(environment.base+'predio/',predio).toPromise().then((data)=> {
            return data;
        });
    }

    search(npn) {
        return this.http.get<any>(environment.base+'predio/search/'+npn).pipe(
            map(response => response[1])
        );
    }
    
    search2(npn) {
        return this.http.get<any>(environment.base+'predio/search2/'+npn).pipe(
            map(response => response)
        );
    }
    
    get(npn) {
        return this.http.get<any>(environment.base+'predio/find/'+npn);
    }
}