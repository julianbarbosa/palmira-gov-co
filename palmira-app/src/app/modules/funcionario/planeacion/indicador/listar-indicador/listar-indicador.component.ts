import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute, RouterStateSnapshot } from '@angular/router';
import { IndicadorService } from '../../../../../core/services/indicador.service';

@Component({
  selector: 'app-listar-indicador',
  templateUrl: './listar-indicador.component.html',
  styleUrls: ['./listar-indicador.component.scss']
})
export class ListarIndicadorComponent implements OnInit {

  array_indicadores = [];
  arrayLabel = [
    { name: "nombre", title: "Nombre", width: "40%" },
    { name: "estado", title: "Estado", width: "20%" },
    { name: "dependencia", title: "Organismo", width: "30%" }
  ];
  arrayActions = [
    { icon: "icon bi bi-check2-circle text-secondary", link: "funcionario/planeacion/indicador/datos/", class:"text-secondary" }
  ];

  constructor(private router: Router, private indicadorServices: IndicadorService) { }

  ngOnInit(): void {
    var array_idicador
    this.indicadorServices.obtenerIndicadorDependencia({'id': 'todos'}).subscribe( res => {
      array_idicador = res
      this.array_indicadores = array_idicador;
    })
  }


}
