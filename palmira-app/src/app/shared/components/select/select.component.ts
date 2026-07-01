import { Component, forwardRef, Input, Optional } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'app-select',
    templateUrl: './select.component.html',
    styleUrls: ['./select.component.scss'],
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef(() => SelectComponent),
          multi: true
        }
      ]
})
export class SelectComponent implements ControlValueAccessor {
    
    @Input() label = "";
    @Input() output = "id";
    @Input() target = "nombre";
    @Input() options = Array;
    @Input() formControlName = null;
    @Input() readonly = false;
    @Input() submitted:boolean = false;
 
    constructor(@Optional() private controlContainer: ControlContainer) {
    }
    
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
