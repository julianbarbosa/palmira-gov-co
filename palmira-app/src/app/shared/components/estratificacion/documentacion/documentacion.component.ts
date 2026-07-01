import { Component, Input, OnInit, Output, EventEmitter, OnChanges, SimpleChanges, DoCheck } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-documentacion',
  templateUrl: './documentacion.component.html',
  styleUrls: ['./documentacion.component.scss']
})
export class DocumentacionComponent implements OnInit, DoCheck {
  @Input() cantidad = 3;
  @Output() enviar = new EventEmitter<any>()

  form: FormGroup;
  submitted = false;
  estado = false;


  constructor(private _fb: FormBuilder) { }

  ngOnInit(): void {
    if(this.cantidad == 5){
      this.estado = true
      this.form = this._fb.group({
        cedula_propietario: [null, Validators.required],
        tradicion_vigente: [null],
        licencia_construccion: [null, Validators.required],
        impuesto_predial: [null, Validators.required],
        nomenclatura: [null, Validators.required],
      }) 
    }else{
      this.estado = false
      this.form = this._fb.group({
        cedula_propietario: [null, Validators.required],
        tradicion_vigente: [null],
        impuesto_predial: [null, Validators.required]
      }) 
    }
  }
  
  ngDoCheck(): void {
    this.enviar.emit({'estado': this.form.valid, 'formulario': this.form.value})
  }
}
