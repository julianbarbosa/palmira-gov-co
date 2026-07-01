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
    selector: 'app-consulta-uso-suelo',
    templateUrl: './consulta-uso-suelo.component.html',
    styleUrls: ['./consulta-uso-suelo.component.scss']
})


export class ConsultaUsoSueloComponent implements OnInit {

    @ViewChild('contenido2') el: ElementRef;
    @ViewChild('contenido3') ell: ElementRef;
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
    public_base: string = '';

    arrayLabel = [
        { name: "permitido_tx", title: "Permiso", width: "10%" },
        { name: "clas", title: "CIIU", width: "10%" },
        { name: "acti", title: "Descripcion", width: "45%" },
        { name: "sector", title: "Sector", width: "10%" },
        { name: "tipo", title: "Uso", width: "10%" },
        { name: "nuso", title: "Grupo Uso", width: "10%" },
        { name: "condi", title: "Condición", width: "15%" },
        { name: "inten", title: "Intensidad", width: "10%" }
    ];

    constructor(private authService: AuthService, private loadingService: LoadingService, private UsoSueloService: UsoSueloService, public predioService: PredioService, private modalService: NgbModal) { }


    ngOnInit(): void {
        this.public_base = environment.public_base
        this.initForm();
    }

    initForm() {
        this.form = new FormGroup({
            npn: new FormControl(null),
            array_actividad: new FormControl([])
        });
        this.arrayActividades = [];
        this.infoPredio = [];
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
        this.UsoSueloService.get(npn).then(result => {
            if (result.length == 0) {
                this.estado = true;
                this.npnEncontrado = true;
                this.respuesta_negativa = true;
                this.modalService.open(this.el);
            } else {
                if (result.infoPredio.length > 0) {
                    this.infoPredio = result.infoPredio;
                    this.arrayActividades = result.infoActividades;
                    this.npnEncontrado = true;
                    document.getElementById('separador').scrollIntoView();
                } else {
                    this.estado = true;
                    this.npnEncontrado = true;
                    this.respuesta_negativa = true;
                    this.modalService.open(this.el);
                }
            }
        });
    }

    generar() {
        let npn;
        if (this.form.get('npn').value.npn) {
            npn = this.form.get('npn').value.npn
        } else {
            npn = this.form.value.npn
        }
        var array_actividades = [];
        this.form.value.array_actividad.forEach(element => {
            array_actividades.push(element)
        });
        if(array_actividades.length > 0){
            this.loadingService.show();
            fetch(environment.base + 'consulta-uso-suelo/' + npn, {
                headers: { 'Authorization': 'Bearer ' + this.authService.getAuthorizationToken() },
                method: "POST",
                body: JSON.stringify({ "array_actividad": array_actividades }),
            }).then(async response => {
                var contentType = response.headers.get("Content-Type");
                if (contentType == 'application/pdf') {
                    var link=document.createElement('a');
                    link.href=window.URL.createObjectURL(await response.blob());
                    link.download="consulta_uso_de_suelo.pdf";
                    link.click();
                }
                this.loadingService.hide();
                this.initForm();
            });
        } else {
            this.modalService.open(this.ell);
        }
    }
}