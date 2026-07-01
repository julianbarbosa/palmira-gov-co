import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs/internal/Subscription';
import { ActivatedRoute, Router } from '@angular/router';
import { SolicitudSisbenService } from 'src/app/core/services/solicitud-sisben.service';
import { environment } from 'src/environments/environment';
import { UpdateService } from 'src/app/core/services/update.service';
import { MapService } from 'src/app/core/services/map.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-ficha',
  templateUrl: './ficha.component.html',
  styleUrls: ['./ficha.component.scss']
})
export class FichaComponent implements OnInit {

  @ViewChild('esriMap') mapViewEl: ElementRef;
  instancia_id: string;
  editar = true;
  mensaje = '';
  public subscriptionName: Subscription;
  form: FormGroup = this._fb.group({
    identificacion: [''],
    nombre: [''],
    apellido: [''],
    tipo_solicitud: ['', Validators.required]
  });
  form_send: FormGroup = this._fb.group({
    peronsa_id: [''],
    direccion: ['', Validators.required],
    telefono: [''],
    celular: ['', Validators.required],
    barrio: ['', Validators.required],
    numero_ficha: [''],
    radicar: [false, Validators.required],
    solicitud_sisben_id: [''],
    instancia_id: [''],
    latitud: [null, Validators.required],
    longitud: [null, Validators.required],
  });
  constructor(
    private route: ActivatedRoute,
    private sisben_service: SolicitudSisbenService,
    private mapService: MapService,
    private updateService: UpdateService,
    private _fb: FormBuilder, 
    public toastService: ToastrService,
    private router:Router
  ) {
    this.mapService.enableCoordinatesEvent = true;
  }

  ngOnInit(): void {
    this.instancia_id = this.route.snapshot.paramMap.get('id');
    this.sisben_service.datosSolicitudSisbenSinFicha(this.instancia_id).subscribe(res => {
      const container = this.mapViewEl.nativeElement;
      this.mapService.createMap(container);
      this.mapService.addLocation(res.object.latitud, res.object.longitud);
      if (res.success) {
        this.form.get('identificacion').setValue(res.object.identificacion);
        this.form.get('nombre').setValue(res.object.nombre);
        this.form.get('apellido').setValue(res.object.apellido);
        this.form_send.get('peronsa_id').setValue(res.object.ciudadanos_id);
        this.form_send.get('solicitud_sisben_id').setValue(res.object.solicitud_sisben_id);
        this.form_send.get('instancia_id').setValue(res.object.instancia_id);
        this.form_send.get('direccion').setValue(res.object.direccion);
        this.form_send.get('telefono').setValue(res.object.telefono_fijo);
        this.form_send.get('celular').setValue(res.object.telefono);
        this.form_send.get('latitud').setValue(res.object.latitud);
        this.form_send.get('longitud').setValue(res.object.longitud);
        this.form_send.get('barrio').setValue(res.object.barrio_id);
        this.form.get('tipo_solicitud').setValue(res.object.dominio_codigo);
        this.editar = true;
      } else {
        this.editar = false;
        this.mensaje = res.mensaje;
      }

      this.subscriptionName = this.updateService.getUpdate().subscribe
        (message => {
          this.form_send.get('latitud').setValue(message.text.lat);
          this.form_send.get('longitud').setValue(message.text.lon);
        });
    })
  }

  verDocumento(documento) {
    this.sisben_service.descargarDocumentos(documento, this.instancia_id).subscribe(res => {
      if (res.mensaje == 'El documento no fue cargado') {
        this.toastService.error('El documento no fue cargado', 'Documento');
        
      } else {
        window.open(environment.base + 'solicitud-sisben/descargar-documento/' + documento + '/' + this.instancia_id, 'Documento');
      }
    });
  }

  save() {
    if (typeof (this.form_send.value.barrio) == 'object') {
      if(this.form_send.value.radicar) {
        if(this.form_send.value.numero_ficha) {
          if (this.form_send.valid) {
            this.sisben_service.validacionFuncionarioParaRadicar(this.form_send.value, this.instancia_id).subscribe(res => {
              this.router.navigate(['funcionario/planeacion/mis-actividades/mis-tareas']);
            })
          }
        } else {
          this.toastService.error('Escriba número de ficha por favor', 'Número de ficha');
        }
      } else {
        if (this.form_send.valid) {
          this.sisben_service.validacionFuncionarioParaRadicar(this.form_send.value, this.instancia_id).subscribe(res => {
            this.router.navigate(['funcionario/planeacion/mis-actividades/mis-tareas']);
          })
        }
      }
    } else {
      this.toastService.error('Por favor que dar clic sobre las opciones del barrio, no puede ser solamente escrito', 'Campo barrio');
    }

  }

}
