import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Observable, of, OperatorFunction, Subscription } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, tap, switchMap } from 'rxjs/operators';
import { PredioService } from 'src/app/core/services/predio.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { environment } from 'src/environments/environment';
import { LoadingService } from 'src/app/core/services/loading.service';

import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UpdateService } from 'src/app/core/services/update.service';
import { NomenclaturaService } from '../../../../core/services/nomenclatura.service';

@Component({
    selector: 'ngbd-modal-confirm',
    template: `
  <div class="modal-header">
    <h4 class="modal-title" id="modal-title">Estratificación no encontrada</h4>
    <button type="button" class="btn-close" aria-describedby="modal-title" (click)="modal.dismiss('Cross click')"></button>
  </div>
  <div class="modal-body">
    <p>No se encontó estratificación para el predio.
    <p>Puede continuar con el trámite de Asignación de Estratificación.
    </p>
  </div>
  <div class="modal-footer">
    <button type="button" class="btn btn-outline-secondary" (click)="modal.dismiss('cancel click')">Salir</button>
    <a class="btn btn-primary" href="https://palmira.gov.co/planeacion/tramites/#/detalle-proceso/5" target="_blank" (click)="modal.close('Ok click');">Ir al trámite</a>
  </div>
  `
})
export class NgbdModalConfirm {
    constructor(public modal: NgbActiveModal) { }

    // goTo() {
    //     this.modal.close('Ok click');
    //     window.open();
    // }
}

@Component({
    selector: 'ngbd-modal-nomenclatura',
    template: `
    <div class="modal-header">
    <h4 class="modal-title" id="modal-title">Asignación de Nomenclatura</h4>
    <button type="button" class="btn-close" aria-describedby="modal-title" (click)="modal.dismiss('Cross click')"></button>
  </div>
  <div class="modal-body">
    <p>Si la dirección de su predio no aparece en la lista es porque no se encuentra en la base de datos de Nomenclatura Municipal, el cual es un requisito para continuar con este trámite.
    <p>Puede continuar con el trámite de Asignación de Nomenclatura.
    </p>
  </div>
  <div class="modal-footer">
    <button type="button" class="btn btn-outline-secondary" (click)="modal.dismiss('cancel click')">Salir</button>
    <a class="btn btn-primary" href="https://palmira.gov.co/planeacion/tramites/#/detalle-proceso/10" target="_blank" (click)="modal.close('Ok click');">Ir al trámite</a>
  </div>
  `
})
export class NgbdModalNomenclatura {
    constructor(public modal: NgbActiveModal) { }
}

@Component({
    selector: 'app-certificado-estratificacion',
    templateUrl: './certificado-estratificacion.component.html',
    styleUrls: ['./certificado-estratificacion.component.css']
})

export class CertificadoEstratificacionComponent implements OnInit {

    @ViewChild('contenido4') elll: ElementRef;
    @ViewChild('contenido3') ell: ElementRef;
    @ViewChild('contenido2') el: ElementRef;
    form: FormGroup;
    model: any;
    searching = false;
    searchFailed = false;
    url: string = environment.base;
    predioConEstrato = false;
    arrayNomenclaturas = [];
    subscriptionName: Subscription;
    estado = false;
    npnEncontrado = false;
    respuesta_negativa = false;
    boton_consulta = true;


    arrayLabel = [
        { name: "direccion", title: "Dirección", width: "70%" }
    ];

    arrayActions = [
        { icon: "bi bi-download", click: "generar" }
    ];

    constructor(private _service: PredioService, private authService: AuthService, private loadingService: LoadingService, private modalService: NgbModal, private updateService: UpdateService, private nomenclaturaService: NomenclaturaService) {
        this.subscriptionName = this.updateService.getUpdate().subscribe
            (message => {
                this[message.text.functionName](message.text.id);
            });
    }

    search: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) =>
        text$.pipe(
            debounceTime(300),
            distinctUntilChanged(),
            tap(() => this.searching = true),
            switchMap(term =>
                this._service.search(term).pipe(
                    tap(() => this.searchFailed = false),
                    catchError(() => {
                        this.searchFailed = true;
                        return of([]);
                    }))
            ),
            tap(() => this.searching = false)
        );

    ngOnInit(): void {
        this.form = new FormGroup({
            npn: new FormControl(null)
        });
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
            if (result.predio == null && result.predio == null) {
                this.estado = true;
                this.npnEncontrado = true;
                this.boton_consulta = false;
                this.modalService.open(this.el);
            } else if (result.nomenclaturas.length > 0) {
                this.boton_consulta = false;
                this.arrayNomenclaturas = result.nomenclaturas;
                this.npnEncontrado = true;
            } else {
                this.estado = true;
                this.npnEncontrado = true;
                this.boton_consulta = false;
                this.modalService.open(this.ell);
            }
        });
    }

    generar(id) {
        var npn;
        if (this.form.get('npn').value.npn) {
            npn = this.form.get('npn').value.npn;
        } else {
            npn = this.form.get('npn').value;
        }
        this.loadingService.show();
        fetch(environment.base + 'certificado-estratificacion/' + npn + '/' + id, {
            headers: { 'Authorization': 'Bearer ' + this.authService.getAuthorizationToken() },
            method: "POST"
        }).then(async response => {
            if (response[0] == 'no-estrato-predio') {
                this.estado = true;
                this.npnEncontrado = false;
                this.respuesta_negativa = true;
                this.modalService.open(this.el);
            } else {
                var contentType = response.headers.get("Content-Type");
                if (contentType == 'application/pdf') {
                    var link = document.createElement('a');
                    link.href = window.URL.createObjectURL(await response.blob());
                    link.download = "consulta_estratificacion.pdf";
                    link.click();
                } else {
                    this.modalService.open(NgbdModalConfirm);
                }
            }
            // this.initForm();
            this.loadingService.hide();

        });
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
        this.boton_consulta = true;
    }

    nomenclaturaNoEncontrada() {
        this.modalService.open(NgbdModalNomenclatura);
    }

}
