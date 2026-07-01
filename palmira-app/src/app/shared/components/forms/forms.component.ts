import { Component, forwardRef, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormControl, FormGroup, NG_VALUE_ACCESSOR, Validators } from '@angular/forms';
import { ProcesoService } from '../../../core/services/proceso.service';


@Component({
    selector: 'app-forms',
    templateUrl: './forms.component.html',
    styleUrls: ['./forms.component.scss'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => FormsComponent),
            multi: true
        }
    ]
})
export class FormsComponent implements OnInit, ControlValueAccessor {

    @Input() formJson;
    @Input() id;
    form: FormGroup;
    group = {};
    active = 'start';
    submitted = false;
    form2;

    constructor(private formBuilder: FormBuilder, private procesoService: ProcesoService) {
        this.form = this.formBuilder.group({})
    }

    writeValue(obj: any): void {
        throw new Error('Method not implemented.');
    }
    registerOnChange(fn: any): void {
        throw new Error('Method not implemented.');
    }
    registerOnTouched(fn: any): void {
        throw new Error('Method not implemented.');
    }

    ngOnInit(): void {
        this.form2 = this.formJson[1];
        this.formJson = JSON.parse(JSON.stringify(this.formJson[0]));
        this.createControls(this.formJson);
    }

    createControls(formJson: any) {
        const newGroup = new FormGroup({});
        formJson.map(child => {
            const newFormControl = new FormControl();
            if(child.obligatoriedad == 'required'){
                newFormControl.addValidators([Validators.required]);
            } else {
                newFormControl.addValidators([]);
            }
            newGroup.addControl(child.nombre_campo, newFormControl);
            
        });
        this.form.addControl('formulario', newGroup);
    }

    almacenar() {
        this.submitted = true;
        if(this.form.valid) {
            this.procesoService.almacenarDatosFormulario(Object.assign(this.form.value.formulario,{'proceso_id':this.id}, {'form_persona':this.form2})).subscribe( res => { })
        }
    }

}
