import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs/internal/Subscription';
import { MapService } from 'src/app/core/services/map.service';
import { UpdateService } from 'src/app/core/services/update.service';
import { SolicitudSisbenService } from 'src/app/core/services/solicitud-sisben.service';
import { PersonaService } from 'src/app/core/services/persona.service';
import { TipoIdentificacionService } from 'src/app/core/services/tipo-identificacion.service';
import { DominioService } from 'src/app/core/services/dominio.service';
import { Router } from '@angular/router';
import { environment } from '../../../../../../environments/environment';

@Component({
    selector: 'app-crear-sisben',
    templateUrl: './crear-sisben.component.html',
    styleUrls: ['./crear-sisben.component.scss']
})
export class CrearSisbenComponent implements OnInit {

    @ViewChild('esriMap', { static: true }) private mapViewEl!: ElementRef;
    public subscriptionName: Subscription;
    public latitud: string;
    public longitud: string;
    public respuesta!: any;
    public conta: number = 0;
    public solicitud_sisben_id: string = '';
    public array_tipo_identificacion = [];
    public array_tipo_solicitud = [];
    public form: FormGroup;
    public form2: FormGroup;
    public data: [];
    public esPersonaValida: boolean;
    public submitted: boolean = false;
    public esPersonaExistente: boolean = false;
    public es_funcionario: boolean;
    public ciudadano_id: string = null;
    public almacenar_barrio:any;

    constructor(
        private formBuilder: FormBuilder,
        private mapService: MapService,
        private updateService: UpdateService,
        private solicitudSisbenService: SolicitudSisbenService,
        private tipoIdentificacionService: TipoIdentificacionService,
        public dominioService: DominioService,
        public router: Router
    ) {
        this.mapService.enableCoordinatesEvent = true;
        this.esPersonaValida = true;
        this.form = this.formBuilder.group({
            personaId: new FormControl(localStorage.getItem('persona_id')),
            nombre: new FormControl(null, Validators.required),
            apellido: new FormControl(null, Validators.required),
            tipoIdentificacionId: new FormControl(null, Validators.required),
            barrioId: new FormControl(null, Validators.required),
            direccion: new FormControl(null, Validators.required),
            identificacion: new FormControl(null, Validators.required),
        });

        var conta = 0;
        localStorage.getItem('permissions').split(',').forEach(permiso => {
            if (permiso === 'funcionario') {
                conta++;
            }
        });

        if (conta > 0) {
            this.form2 = this.formBuilder.group({
                tipo_solicitud_sisben_id: new FormControl(null,),
                latitud: new FormControl(null, Validators.required),
                longitud: new FormControl(null, Validators.required),
                numero_ficha: new FormControl(null, Validators.required)
            });
        } else {
            this.form2 = this.formBuilder.group({
                tipo_solicitud_sisben_id: new FormControl(null,),
                latitud: new FormControl(null, Validators.required),
                longitud: new FormControl(null, Validators.required),
                identificacion2: new FormControl(null, Validators.required),
                recibo2: new FormControl(null),
            });
        }
    }

    ngOnInit(): void {
        var conta = 0;
        localStorage.getItem('permissions').split(',').forEach(permiso => {
            if (permiso === 'funcionario') {
                conta++;
            }
        });
        if (conta > 0) {
            this.es_funcionario = true;
            this.almacenar_barrio = true;
        } else {
            this.es_funcionario = false;
            this.ciudadano_id = localStorage.getItem('persona_id');

        }
        if (localStorage.getItem('token') == 'null') {
            this.router.navigate(['iniciar-sesion']);
        } else {
            this.tipoIdentificacionService.getAll().then((data) => {
                this.array_tipo_identificacion = data;
            });

            this.dominioService.get('tipo-solicitud-sisben').then((data) => {
                this.array_tipo_solicitud = data;
            });
            
            const container = this.mapViewEl.nativeElement;
            this.mapService.createMap(container);
            
            this.subscriptionName = this.updateService.getUpdate().subscribe
                (message => {
                    this.form2.get('latitud').setValue(message.text.lat);
                    this.form2.get('longitud').setValue(message.text.lon);
                });
        }
    }



    registarForm(form) {
        if (form.personaId !== null) {
            this.esPersonaValida = true;
            this.form = form;
        }
    }

    almacenar() {
        if (this.form2.valid && this.form.valid) {
            this.submitted = true;
            this.solicitudSisbenService.saveSolicitudSisben({ ...this.form2.value, ...this.form.value, ...{ "funcionario": this.es_funcionario }, ...{ "persona_id": this.ciudadano_id } }).subscribe(() => {
                this.router.navigate([environment.app])
                this.clear();
            });
        }
    }

    clear() {
        this.form.reset();
        this.form2.reset();
        this.esPersonaValida = true;
        this.submitted = false;
        this.esPersonaExistente = false;
        this.mapService.clear();
        window.scrollTo(0, 0);
    }
}