import { Component, forwardRef, Input, NgModule, Optional, ViewEncapsulation } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';


@Component({
    selector: 'app-input',
    templateUrl: './input.component.html',
    styleUrls: ['./input.component.scss'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => InputComponent),
            multi: true
        }
    ]
})

export class InputComponent implements ControlValueAccessor {

    @Input() label:string;
    @Input() placeholder:string = "";
    @Input() formControlName:string = null;
    @Input() type:string = 'text';
    @Input() readonly:string = '';
    @Input() submitted:boolean = false;
    @Input() hidden:boolean = false;

    constructor(@Optional() private controlContainer: ControlContainer) { }
    
    get form(): FormGroup {
        return this.controlContainer.control as FormGroup;
    }
      
    get control(): FormControl {
        return this.form.get(this.formControlName) as FormControl;
    }

    registerOnChange() {}
  
    registerOnTouched() {} 
    
    writeValue() {}
    
    setDisabledState() {}

}