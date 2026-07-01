import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProcesoService } from 'src/app/core/services/proceso.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-detalle-proceso',
  templateUrl: './detalle-proceso.component.html',
  styleUrls: ['./detalle-proceso.component.scss']
})
export class DetalleProcesoComponent implements OnInit {

  proceso:any;
  api = environment.base;
  
  constructor(private procesoService: ProcesoService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    var proceso_id = this.route.snapshot.paramMap.get('proceso_id');
    this.procesoService.getProceso(proceso_id).then((data)=> {
        this.proceso = data; 
    });
  }
}
