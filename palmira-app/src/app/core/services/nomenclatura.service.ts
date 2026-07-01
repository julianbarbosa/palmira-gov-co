import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class NomenclaturaService {

    constructor(private http: HttpClient) { }
    
    get(npn) {
        return this.http.get<any>(environment.base+'predio/find/'+npn);
    }
}
