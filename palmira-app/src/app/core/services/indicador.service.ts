import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class IndicadorService {
  url:string=environment.base;

  constructor(private http: HttpClient) { }

  getAll(){
    return this.http.get<any>(this.url+'indicador').toPromise().then((data)=> {
      return data;
  });
  }

  getVariable(objeto) {
    return this.http.post<any>(this.url+'indicador/variable', objeto)
  }

  save(id: any) {
    return this.http.post<any>(this.url+'indicador', id)
  }

  obtenerIndicadorDependencia(objeto) {
    return this.http.post(this.url+'indicador/indicador-dependencia', objeto)
  }

  ingresoIndicadorOpcion(objeto) {
    return this.http.post(this.url+'indicador/ingreso-indicador-opcion',objeto)
  }

  existeIndicadorSiglas(objeto) {
    return this.http.post(this.url+'indicador/existe-indicador', objeto)
  }

  consultarIngresoDatosIndicador(objeto) {
    return this.http.post(this.url+'indicador/consultar-ingreso-indicador-opcion', objeto)
  }

  descargarArchivo(id) {
    return this.http.get(this.url+'indicador/descargar-ejemplo/'+id)
  }

  consultarIndicador(id) {
    return this.http.get(this.url+'indicador/datos/'+id);
  }
  consultarIndicadorPorSector() {
    return this.http.get(this.url+'indicador/sector');
  }
}
