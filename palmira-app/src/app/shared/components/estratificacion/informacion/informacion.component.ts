import { Component, OnInit, EventEmitter, Output, DoCheck, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { EstratificacionService } from '../../../../core/services/estratificacion.service';

@Component({
  selector: 'app-informacion',
  templateUrl: './informacion.component.html',
  styleUrls: ['./informacion.component.scss']
})
export class InformacionComponent implements OnInit, DoCheck {

  @Output() enviar1 = new EventEmitter<any>()
  @Input() soloLectura  = false;
  @Input() instancia_id = null;

  submitted = false;

  form: FormGroup = this._fb.group({
    direccion: [localStorage.getItem('user_direccion'), Validators.required],
    telefono: [null],
    celular: [localStorage.getItem('user_telefono'), Validators.required],
    npn: [null, Validators.required],
    direccion_predio: [null, Validators.required],
    barrioId: [null, Validators.required],
    ciudadano_id: [localStorage.getItem('persona_id')]
  })

  constructor(private _fb: FormBuilder, private estratificacionService: EstratificacionService) { }

  ngOnInit(): void { 
    if(this.instancia_id) {
      this.estratificacionService.consultarPredioSolicitante(this.instancia_id).subscribe( res => {
        var formulario: FormGroup = this._fb.group({
          direccion: [res.solicitante_direccion],
          telefono: [res.solicitante_telefono],
          celular: [res.solicitante_celular],
          npn: [{'id': res.predio_id, 'npn': res.predio_numero, 'codigo': res.predio_numero}],
          direccion_predio: [res.predio_direccion],
          barrioId: [{'id': res.predio_barrio_id, 'nombre': res.predio_barrio, 'codigo': res.predio_barrio}],
          ciudadano_id: [res.solicitante_direccion]
        })
        this.form = formulario;
      })
    }
  }

  ngDoCheck(): void {
    this.enviar1.emit({'estado': this.form.valid, 'formulario': this.form.value, 'proceso': 'almacenar_asignacion'})
  }

  prueba() {
    this.form.get('barrioId').patchValue({'id':this.form.value.npn.barrio_id, 'nombre':this.form.value.npn.nombre, 'codigo':this.form.value.npn.nombre})
    this.form.get('direccion_predio').patchValue(this.form.value.npn.direccion)
  }

}
