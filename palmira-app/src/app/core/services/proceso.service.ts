import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProcesoService {

    url:string =  environment.base;
    
  constructor(private http: HttpClient) { }
  
  getProceso(proceso_id) {
    return this.http.get<any>(`${this.url}proceso/${proceso_id}`).toPromise().then((data)=>{
        return data;
    });
  }
  
  async getAll() {
    return await this.http.get<any>(`${this.url}proceso`).toPromise().then((data)=> {
        return data;
    });
  }
  
  save(data) {
    return this.http.post<any>(`${this.url}proceso/`, data).toPromise().then((data) => {
        return data;
    });
  }

  update(data, proceso_id) {
    return this.http.post<any>(`${this.url}proceso/${proceso_id}`, data).toPromise().then((data) => {
        return data;
    });
  }

  filterAllPage(obj) {
    return this.http.post<any>(`${this.url}proceso/allPage`, obj).toPromise().then((data) => {
      return data;
  });
  }

  almacenarFormulario(objeto) {
    return this.http.post<any>(this.url+'proceso/formulario', objeto)
  }

  almacenarDatosFormulario(objeto) {
    return this.http.post<any>(this.url+'proceso/datos-formulario', objeto)
  }
  
}
