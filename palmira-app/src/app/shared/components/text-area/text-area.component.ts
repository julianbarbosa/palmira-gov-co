import { Component, forwardRef, Input, Optional, ViewEncapsulation } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';


@Component({
    selector: 'app-text-area',
    templateUrl: './text-area.component.html',
    styleUrls: ['./text-area.component.scss'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => TextAreaComponent),
            multi: true
        }
    ]
})

export class TextAreaComponent implements ControlValueAccessor {

    @Input() label = "";
    @Input() placeholder = "";
    @Input() formControlName = null;
    @Input() submitted:boolean = false;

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
