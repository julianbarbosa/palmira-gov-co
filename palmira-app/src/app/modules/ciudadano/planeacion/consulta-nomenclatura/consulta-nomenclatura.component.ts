import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/core/services/auth.service';
import { LoadingService } from 'src/app/core/services/loading.service';
import { NomenclaturaService } from 'src/app/core/services/nomenclatura.service';
import { PredioService } from 'src/app/core/services/predio.service';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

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
    selector: 'app-consulta-nomenclatura',
    templateUrl: './consulta-nomenclatura.component.html',
    styleUrls: ['./consulta-nomenclatura.component.scss']
})
export class ConsultaNomenclaturaComponent implements OnInit {

    @ViewChild('contenido2') el: ElementRef;
    @ViewChild('contenido3') ell: ElementRef;
    @ViewChild('contenido4') elll: ElementRef;
    form: FormGroup;
    model: any;
    searching = false;
    searchFailed = false;
    url: string = environment.base;
    arrayNomenclaturas: any = [1];
    infoPredio: [];
    npnEncontrado = false;
    predio: any;
    mostrar: string = 'lista-actividades';
    estado = false;
    respuesta_negativa = false;
    activar_boton = false;

    arrayLabel = [
        { name: "direccion", title: "Dirección", width: "80%" }
    ];

    constructor(private authService: AuthService, private loadingService: LoadingService, private nomenclaturaService: NomenclaturaService, public predioService: PredioService, private modalService: NgbModal, public router: Router, private toastService: ToastrService) { }


    ngOnInit(): void {
        this.initForm();
    }

    initForm() {
        this.form = new FormGroup({
            npn: new FormControl('7652000'),
            array_actividad: new FormControl([])
        });
        this.arrayNomenclaturas = [];
        this.estado = false;
        this.npnEncontrado = false;
        this.respuesta_negativa = false;
    }

    consultar() {
        var npn;
        if (this.form.get('npn').value.npn) {
            npn = this.form.get('npn').value.npn
        }
        else {
            npn = this.form.value.npn
        }
        this.nomenclaturaService.get(npn).subscribe(result => {
            if(result.predio == null && result.predio == null) {
                this.estado = true;
                this.npnEncontrado = true;
                this.respuesta_negativa = true;
                this.modalService.open(this.el);
            } else if(result.nomenclaturas.length > 0) {
                this.arrayNomenclaturas = result.nomenclaturas;
                this.npnEncontrado = true;
                // document.getElementById('separador').scrollIntoView();
            }else {
                this.estado = true;
                this.npnEncontrado = true;
                this.respuesta_negativa = true;
                this.modalService.open(this.ell);
            }
        });
    }

    generar() {
        var npn;
        if (this.form.get('npn').value.npn) {
            npn = this.form.get('npn').value.npn;
        } else {
            npn = this.form.get('npn').value;
        }
        var conta = 0;
        this.form.get('array_actividad').value.forEach(element => {
            element? conta++:'';
        });
        if(conta != 0) {
            this.loadingService.show();
            fetch(environment.base + 'nomenclatura/' + npn, {
                headers: { 'Authorization': 'Bearer ' + this.authService.getAuthorizationToken() },
                method: "POST",
                body: JSON.stringify({ "array_actividad": this.form.get('array_actividad').value }),
            })
            .then(async response => {
                var contentType = response.headers.get("Content-Type");
                this.loadingService.hide();
                if (contentType == 'application/pdf') {
                    var link=document.createElement('a');
                    link.href=window.URL.createObjectURL(await response.blob());
                    link.download="consulta_nomenclatura.pdf";
                    link.click();
                    this.initForm();
                }
                this.loadingService.hide();
            });
        } else {
            this.modalService.open(this.elll);
        }
    }


    openWindow(contenido) {
        this.modalService.open(contenido, { windowClass: 'oscuro' });
    }

    goTo(ruta) {
        this.modalService.dismissAll()
        window.scroll(0, 0);
        window.open(ruta, '_blank');
    }
}
