import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-predio',
  templateUrl: './form-predio.component.html',
  styleUrls: ['./form-predio.component.scss']
})
export class FormPredioComponent implements OnInit {

    @Output() enviar1 = new EventEmitter<any>()
    @Input() permiso: ["funcionario"];
    @Input() soloLectura: false;
    @Input() submitted: false;
    form: FormGroup;
    
    constructor(private _fb: FormBuilder) { }

    ngOnInit(): void {
        this.form = this._fb.group({
            npn: [null, Validators.required],
            direccion_predio: [null, Validators.required],
            barrioId: [null, Validators.required]
        })    
    }
    
    focusout() {
        this.form.get('barrioId').patchValue({'id':this.form.value.npn.barrio_id, 'nombre':this.form.value.npn.nombre, 'codigo':this.form.value.npn.nombre})
        this.form.get('direccion_predio').patchValue(this.form.value.npn.direccion)
    }

}
