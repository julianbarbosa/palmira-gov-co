import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DependenciaService } from 'src/app/core/services/dependencia.service';
import { ProcesoService } from '../../../../../core/services/proceso.service';
import { DominioService } from '../../../../../core/services/dominio.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
    selector: 'app-crear',
    templateUrl: './crear.component.html',
    styleUrls: ['./crear.component.scss']
})
export class CrearComponent implements OnInit {

    arrayDependencias = <any>[];
    arrayTipo = <any>[];
    arrayTipoGestion = <any>[];
    arrayUnidadTiempo = <any>[];
    arrayTieneCosto = <any>[];
    form: FormGroup;
    id!: string;

    constructor(private formBuilder: FormBuilder, private procesoService: ProcesoService, private dependenciaService: DependenciaService, private dominioService: DominioService, private route: ActivatedRoute, private router: Router) {
        this.dependenciaService.getByRole('tramites').then(result => this.arrayDependencias = result);
        this.dominioService.get('tipo-proceso').then(result=>this.arrayTipo=result);
        this.dominioService.get('tipo-gestion').then(result=>this.arrayTipoGestion=result);
        this.dominioService.get('unidad-tiempo').then(result=>this.arrayUnidadTiempo=result);
        this.dominioService.get('tiene-costo').then(result=>this.arrayTieneCosto=result);
        this.form = this.formBuilder.group({
            tipoProceso: new FormControl(null, Validators.required),
            modoGestion: new FormControl(null, Validators.required),
            rutaAlTramite: new FormControl('', [Validators.minLength(3)]),
            dependencia: new FormControl(null, Validators.required),
            nombre: new FormControl(null, [Validators.required, Validators.minLength(3)]),
            otrosNombres: new FormControl(null, [Validators.minLength(3)]),
            descripcionCorta: new FormControl(null, [Validators.required, Validators.minLength(3), Validators.maxLength(150)]),
            descripcion: new FormControl(null, [Validators.required, Validators.minLength(3)]),
            procedimiento: new FormControl(null, [Validators.required, Validators.minLength(3)]),
            requisitos: new FormControl(null, [Validators.required, Validators.minLength(3)]),
            dirigidoA: new FormControl(null, Validators.required),
            cargoResponsable: new FormControl(null, Validators.required),
            unidadTiempoRespuesta: new FormControl(null, Validators.required),
            tiempoRespuesta: new FormControl(null, [Validators.min(1)]),
            tieneCosto: new FormControl(null, Validators.required),
            costoDelProceso: new FormControl(null),
            puntoDeAtencion: new FormControl(null, Validators.required),
            archivoFormulario: new FormControl(null, Validators.required),
            archivoProcedimiento: new FormControl(null, Validators.required),
            urlTutorial: new FormControl(null, null),
            urlVideoTutorial: new FormControl(null, null)
        });
        
    }

    ngOnInit(): void {
        if(this.route.snapshot.paramMap.get('id')) {
            this.id = this.route.snapshot.paramMap.get('id');
            this.procesoService.getProceso(this.id).then( res => {
                console.log(res);
                console.log(res.tiene_costo);
                var Form = this.formBuilder.group({
                    tipoProceso: new FormControl(this.arrayTipo[res.tipo_proceso_id-9], Validators.required),
                    modoGestion: new FormControl(this.arrayTipoGestion[res.modo_gestion_id-12], Validators.required),
                    rutaAlTramite: new FormControl(res.ruta_al_tramite, [Validators.minLength(3)]),
                    dependencia: new FormControl(this.arrayDependencias[res.dependencia_id-1], Validators.required),
                    nombre: new FormControl(res.nombre, [Validators.required, Validators.minLength(3)]),
                    otrosNombres: new FormControl(res.otros_nombres, [Validators.minLength(3)]),
                    descripcionCorta: new FormControl(res.descripcion_corta, [Validators.required, Validators.minLength(3), Validators.maxLength(150)]),
                    descripcion: new FormControl(res.descripcion, [Validators.required, Validators.minLength(3)]),
                    procedimiento: new FormControl(res.procedimiento, [Validators.required, Validators.minLength(3)]),
                    requisitos: new FormControl(res.requisitos, [Validators.required, Validators.minLength(3)]),
                    dirigidoA: new FormControl(res.dirigido_a, Validators.required),
                    cargoResponsable: new FormControl(res.cargo_responsable, Validators.required),
                    unidadTiempoRespuesta: new FormControl(this.arrayUnidadTiempo[res.unidad_tiempoRespuesta_id-15], Validators.required),
                    tiempoRespuesta: new FormControl(res.tiempo_respuesta, [Validators.min(1)]),
                    tieneCosto: new FormControl(this.arrayTieneCosto[res.tiene_costo-18], Validators.required),
                    costoDelProceso: new FormControl(res.costo_del_proceso),
                    puntoDeAtencion: new FormControl(res.punto_de_atencion, Validators.required),
                    archivoFormulario: new FormControl(''),
                    archivoProcedimiento: new FormControl(''),
                    urlTutorial: new FormControl(res.url_tutorial, null),
                    urlVideoTutorial: new FormControl(res.url_video_tutorial, null)
                });
                this.form = Form;
            })
        }
    }

    submit() {
        this.procesoService.save(this.form.value).then((data: any) => {
            this.form.reset();
        });
    }

    update() {
        console.log(this.form.value);
        this.procesoService.update(this.form.value, this.id).then((data: any) => {
            setTimeout(() => {
                this.router.navigate(['funcionario/planeacion/tramite/listar']);
            }, 1000);
            //En la tabla proceso, el campo tiempo_respuesta debe ser nullable;
        });
    }
}
