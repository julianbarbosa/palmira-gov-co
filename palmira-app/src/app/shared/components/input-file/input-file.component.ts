import { Component, forwardRef, Input, Optional, ViewEncapsulation } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'app-input-file',
    templateUrl: './input-file.component.html',
    styleUrls: ['./input-file.component.scss'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => InputFileComponent),
            multi: true
        }
    ]
})
export class InputFileComponent implements ControlValueAccessor {
    @Input() label:string = "";
    @Input() placeholder:string = "";
    @Input() formControlName:string = null;
    @Input() type:string = 'text';
    @Input() submitted:boolean = false;

    constructor(@Optional() private controlContainer: ControlContainer) { }
    
    changeFile(event) {
        const file = event.target.files[0];
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            this.form.get(this.formControlName).setValue(reader.result);
        };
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

    onClick() {
        this.control.markAsTouched()
    }

}
