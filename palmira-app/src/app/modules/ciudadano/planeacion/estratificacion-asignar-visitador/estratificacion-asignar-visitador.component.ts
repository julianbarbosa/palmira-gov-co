import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { EstratificacionService } from '../../../../core/services/estratificacion.service';
import { PersonaService } from '../../../../core/services/persona.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-estratificacion-asignar-visitador',
  templateUrl: './estratificacion-asignar-visitador.component.html',
  styleUrls: ['./estratificacion-asignar-visitador.component.scss']
})
export class EstratificacionAsignarVisitadorComponent implements OnInit {
  instancia_id = null;
  mostrat_todo=false;
  array_visitadores;
  aprobacion: FormGroup = this._fb.group({
    aprobacion_solicitud: [null, Validators.required]
  });
  form: FormGroup = this._fb.group({
    asunto: [null],
    archivo: [null, Validators.required],
  });
  form1: FormGroup = this._fb.group({
    visitador: [null, Validators.required]
  })
  constructor(private route: ActivatedRoute, private _fb: FormBuilder, private estratificacionServices:EstratificacionService, private personaService: PersonaService, public toastService: ToastrService) { }

  ngOnInit(): void {
    this.personaService.getUsuariosPorPermiso('visitador-estratificacion').then(res => {
      this.array_visitadores = res;
    });
    if(this.route.snapshot.paramMap.get('id')){
      this.instancia_id = this.route.snapshot.paramMap.get('id')
    }
    this.mostrat_todo=true
  }

  almacenar() {
    if(this.aprobacion.value.aprobacion_solicitud == 'no') {
      if(this.form.value.archivo) {
        this.estratificacionServices.almacenarRespuestaAsignacion({'instancia_id': this.instancia_id, 'archivo':this.form.value, 'respuesta':this.aprobacion.value.aprobacion_solicitud}).subscribe( res => {
          this.form1.reset()
          this.form.reset()
          this.aprobacion.reset()
          window.scroll(0, 0)
        })
      } else {
        this.toastService.error('Cargar archivo por favor', 'Error');
      }
    } else {
      if(this.form1.valid) {
        this.estratificacionServices.almacenarRespuestaAsignacion({'instancia_id': this.instancia_id, 'visitador':this.form1.value.visitador, 'respuesta':this.aprobacion.value.aprobacion_solicitud}).subscribe( res => {
          this.form1.reset()
          this.form.reset()
          this.aprobacion.reset()
          window.scroll(0, 0)
        })
      } else {
        this.toastService.error('Escoger un visitador', 'Error');
      }
    }
  }
}
