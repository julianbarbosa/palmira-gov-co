import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { InstanciaProcesoService } from 'src/app/core/services/instanciaProceso.service';

@Component({
  selector: 'app-asignacion-estratificacion-lista-procesos',
  templateUrl: './asignacion-estratificacion-lista-procesos.component.html',
  styleUrls: ['./asignacion-estratificacion-lista-procesos.component.scss']
})
export class AsignacionEstratificacionListaProcesosComponent implements OnInit {

  filterProceso: string = ''
  list_procesos: any[];
  
  constructor(private instancia:InstanciaProcesoService) { }

  ngOnInit(): void {
    this.instancia.getInstancia().then((data: any)=>{
      this.list_procesos = data.data;
      console.log('Instancia proceso:');
      console.log(data.data);
      //console.log(data[0].estado_nombre);
    })
  }

}
