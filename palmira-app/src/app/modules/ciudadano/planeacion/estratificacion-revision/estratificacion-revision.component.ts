import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { EstratificacionService } from '../../../../core/services/estratificacion.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-estratificacion-revision',
  templateUrl: './estratificacion-revision.component.html',
  styleUrls: ['./estratificacion-revision.component.scss']
})
export class EstratificacionRevisionComponent implements OnInit {
  instancia_id = null;
  mostrat_todo=false;
  aprobacion: FormGroup = this._fb.group({
    aprobacion_solicitud: [null, Validators.required]
  });
  form: FormGroup = this._fb.group({
    asunto: [null],
    archivo: [null, Validators.required],
  });
  constructor(private route: ActivatedRoute, private _fb: FormBuilder, private estratificacionServices:EstratificacionService, public toastService: ToastrService) { }

  ngOnInit(): void {
    if(this.route.snapshot.paramMap.get('id')){
      this.instancia_id = this.route.snapshot.paramMap.get('id')
    }
    this.mostrat_todo=true
  }

  almacenar() {
    if(this.aprobacion.value.aprobacion_solicitud == 'no') {
      if(this.form.value.archivo) {
        this.estratificacionServices.almacenarRespuestaAsignacion({'instancia_id': this.instancia_id, 'archivo':this.form.value, 'respuesta':this.aprobacion.value.aprobacion_solicitud}).subscribe( res => {
          this.form.reset()
          this.aprobacion.reset()
          window.scroll(0, 0)
        })
      } else {
        this.toastService.error('Cargar archivo por favor', 'Error');
      }
    } else {
      this.estratificacionServices.almacenarRespuestaAsignacion({'instancia_id': this.instancia_id, 'respuesta':this.aprobacion.value.aprobacion_solicitud}).subscribe( res => {
        this.form.reset()
        this.aprobacion.reset()
        window.scroll(0, 0)
      })
    }
  }

}
