import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SolicitudSisbenService } from '../../../../../core/services/solicitud-sisben.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DominioService } from '../../../../../core/services/dominio.service';
import { Subscription } from 'rxjs/internal/Subscription';
import { UpdateService } from 'src/app/core/services/update.service';

@Component({
    selector: 'app-registro-visita',
    templateUrl: './registro-visita.component.html',
    styleUrls: ['./registro-visita.component.scss'],
    providers: [NgbModal]
})
export class RegistroVisitaComponent implements OnInit {
    @ViewChild('contenido') contenido: ElementRef;
    
    id: number | string;
    array_encuestador: Array<any> = [];
    array_solicitantes: Array<any> = [];
    estado: boolean = false;
    array_estado: Array<any> = [];
    array_motivo: Array<any> = [];
    persona: any = null;
    conta = 0;
    estado_mensaje = false;
    mensaje;
    subscriptionName: Subscription;

    arrayLabel = [
        { name: "id", title: "Id", width: "10%" },
        { name: "nombre", title: "Nombre", width: "20%" },
        { name: "apellido", title: "Apellido", width: "20%" },
        { name: "numero_ficha", title: "Número de Ficha", width: "30%" },
        { name: "direccion", title: "Dirección", width: "30%" },
        { name: "barrio", title: "Barrio", width: "10%" }
    ];

    arrayActions = [
        { icon: "bi bi-gear", click: "openModal" }
    ];

    form: FormGroup = this.formBuilder.group({
        fecha_entrega: [null, Validators.required],
        fecha_notificacion: [null],
        estado: [null, Validators.required],
        motivo: [null],
        observacion: [null],
        instancia_id: [null],
    });

    constructor(
        private route: ActivatedRoute,
        private service: SolicitudSisbenService,
        public modalService: NgbModal,
        private formBuilder: FormBuilder,
        public dominioService: DominioService,
        private updateService: UpdateService
    ) {
        this.subscriptionName = this.updateService.getUpdate().subscribe
            (message => {
                this[message.text.functionName](message.text.id);
            });
    }

    openModal(id) {
        this.persona = this.array_solicitantes.find(solicitante => solicitante.id==id);
        this.conta = 1;
        this.modalService.open(this.contenido);
    }

    ngOnInit(): void {
        this.dominioService.get('registro-visita-estados').then((data) => {
            this.array_estado = data;
        });
        this.dominioService.get('registro-visita-motivos').then((data) => {
            this.array_motivo = data;
        });
        var dd = new Date().getDate();
        var mm = new Date().getMonth() + 1;
        var yy = new Date().getFullYear();
        this.form.get('fecha_entrega').setValue(yy + '-' + mm + '-' + dd);
        this.form.get('fecha_notificacion').setValue(yy + '-' + mm + '-' + dd);
        this.id = this.route.snapshot.paramMap.get('id');
        this.service.verEmpaquetacionSisben(this.id).subscribe(res => {
            this.array_encuestador.push(res.encuestador[0]);
            let array = [];
            res.solicitante.forEach(function (element) {
                if (element.motivo_id != '4') {
                    array.push(element);
                }
            });
            this.array_solicitantes = array;
            this.estado = true;
        });
    }

    almacenar() {
        this.form.value.instancia_id = this.persona.instancia_id;
        this.service.saveEstadoPersona(this.form.value).subscribe(res => {
            this.form = this.formBuilder.group({
                fecha_entrega: [null, Validators.required],
                fecha_notificacion: [null],
                estado: [null, Validators.required],
                motivo: [null],
                observacion: [null],
                instancia_id: [null]
            });
            this.service.verEmpaquetacionSisben(this.id).subscribe(res => {
                this.array_encuestador.push(res.encuestador[0]);
                let array = [];
                res.solicitante.forEach(function (element) {
                    if (element.motivo_id != '4') {
                        array.push(element);
                    }
                });
                this.array_solicitantes = array;
            });
        });
    }
}
