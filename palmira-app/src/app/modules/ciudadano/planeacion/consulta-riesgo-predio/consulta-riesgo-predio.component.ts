import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';
import { environment } from 'src/environments/environment';
import { LoadingService } from 'src/app/core/services/loading.service';

import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UsoSueloService } from 'src/app/core/services/uso-suelo.service';
import { PredioService } from 'src/app/core/services/predio.service';

@Component({
  selector: 'ngbd-modal-confirm',
  template: `
  <div class="modal-header">
    <h4 class="modal-title" id="modal-title">Información no encontrada</h4>
    <button type="button" class="btn-close" aria-describedby="modal-title" (click)="modal.dismiss('cancel click')"></button>
  </div>
  <div class="modal-body">
    <p>El número predial No se encuentra en nuestra base de datos, por favor verifíquelo o remita su consulta a la Secretaría de Planeación, también puede intentar escribir los primeros números y seleccionar la sugerencia que coincida con su criterio de búsqueda.
    </p>
  </div>
  <div class="modal-footer">
    <button type="button" class="btn btn-outline-secondary" (click)="modal.dismiss('cancel click')">Salir</button>
  </div>
  `
})
export class NgbdModalConfirm {
  constructor(public modal: NgbActiveModal) { }
}

@Component({
  selector: 'app-consulta-riesgo-predio',
  templateUrl: './consulta-riesgo-predio.component.html',
  styleUrls: ['./consulta-riesgo-predio.component.scss']
})
export class ConsultaRiesgoPredioComponent implements OnInit {
  @ViewChild('contenido2') el: ElementRef;
  respuesta_negativa = false;
  estado = false;
  form: FormGroup;
  model: any;
  searching = false;
  searchFailed = false;
  url: string = environment.base;
  arrayActividades: [];
  infoPredio: [];
  npnEncontrado = false;
  predio: any;
  mostrar: string = 'lista-actividades';

  arrayLabel = [
    { name: "tipo_uso", title: "Permiso", width: "10%" },
    { name: "clase_ciiu", title: "CIIU", width: "10%" },
    { name: "actividad_economica_descripcion_ciiu", title: "Descripcion", width: "45%" },
    { name: "sector", title: "Sector", width: "10%" },
    { name: "nombre_uso", title: "Uso", width: "10%" },
    { name: "condicion", title: "Condición", width: "15%" },
    { name: "intensidad", title: "Intensidad", width: "10%" }
  ];

  constructor(private authService: AuthService, private loadingService: LoadingService, private UsoSueloService: UsoSueloService, public predioService: PredioService, private modalService: NgbModal) { }


  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.form = new FormGroup({
      npn: new FormControl(null),
      array_actividad: new FormControl([])
    });
    this.arrayActividades = [];
    this.npnEncontrado = false;
    this.respuesta_negativa = false;
  }

  consultar() {
    let npn;
    if (this.form.get('npn').value.npn) {
      npn = this.form.get('npn').value.npn
    } else {
      npn = this.form.value.npn
    }
    this.loadingService.show();
    fetch(environment.base + 'consulta-riego-de-predio/' + npn, {
      headers: { 'Authorization': 'Bearer ' + this.authService.getAuthorizationToken() },
      method: "POST",
      body: "",
    }).then(async response => {
      var contentType = response.headers.get("Content-Type");
      if (contentType == 'application/pdf') {
        var link = document.createElement('a');
        link.href = window.URL.createObjectURL(await response.blob());
        link.download = "consulta_riesgo_de_predio.pdf";
        link.click();
      }
      this.loadingService.hide();
      this.initForm();
    });    
  }

}
