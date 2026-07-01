import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-indicador-crear',
  templateUrl: './indicador-crear.component.html',
  styleUrls: ['./indicador-crear.component.scss']
})
export class IndicadorCrearComponent implements OnInit {
  position_stepper = 1;
  constructor(private _fb: FormBuilder) { }

  ngOnInit(): void {
  }
  form : FormGroup = this._fb.group({
    indicador: this._fb.group({
      nombre: [null, Validators.required],
      sigla: [null, Validators.required],
      dimension: [null, Validators.required],
      tematica: [null, Validators.required],
      justificacion: [null, Validators.required],
      definicion_concepto: [null, Validators.required],
      unidad_medida: [null, Validators.required],
      valor_referencia: [null, Validators.required],
      linea_base: [null, Validators.required],
      periodicidad: [null, Validators.required],
      fuente_datos: [null, Validators.required],
      fecha: [null, Validators.required],
      nombre_campo_valor: [null, Validators.required]
    }),
    atributos: this._fb.group({
      
    })
  })

  changeStepper(num: number){
    this.position_stepper += num;
  }

  almacenar(){
    console.log(this.form.value);
      
  }
}
