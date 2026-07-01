import { Component, forwardRef, Input, OnInit, Optional, ViewEncapsulation } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'app-input-rich',
    templateUrl: './input-rich.component.html',
    styleUrls: ['./input-rich.component.scss'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => InputRichComponent),
            multi: true
        }
    ]
})
export class InputRichComponent implements ControlValueAccessor {

    @Input() label: string = "";
    @Input() placeholder: string = "Ingrese el texto";
    @Input() formControlName: string = null;
    @Input() type: string = 'text';
    
    constructor(@Optional() private controlContainer: ControlContainer) { }
    
    ngAfterViewInit() {
        let arrayButtonsToHide = ['strikeThrough-', 'subscript-', 'superscript-',  'justifyLeft-', 'justifyCenter-', 'justifyRight-', 'justifyFull-', 'indent-', 'outdent-', 'foregroundColorPicker-',  'backgroundColorPicker-', 'link-', 'unlink-', 'insertImage-', 'insertVideo-', 'insertHorizontalRule-', 'toggleEditorMode-', 'clearFormatting-', 'Undo', 'Redo'];
        let arraySelectToHide = ['select-font', 'select-heading', 'select-font-size' ]
        const buttons = document.getElementsByClassName('angular-editor-button') as HTMLCollectionOf<HTMLElement>;
        for (let i = 0; i < buttons.length; i++) {
            if(arrayButtonsToHide.includes(buttons[i].id) || arrayButtonsToHide.includes(buttons[i].title)) {
                buttons[i].style.display = "none";
            } 
        }
        for (let i = 0; i < arraySelectToHide.length; i++) {
            const arrayElementToolbar = document.getElementsByClassName(arraySelectToHide[i]) as HTMLCollectionOf<HTMLElement>;
            for (let i = 0; i < arrayElementToolbar.length; i++) {
                arrayElementToolbar[i].style.display = "none";
            }
        }
    }

    get form(): FormGroup {
        return this.controlContainer.control as FormGroup;
    }

    get control(): FormControl {
        return this.form.get(this.formControlName) as FormControl;
    }

    registerOnChange() { }

    registerOnTouched() { }

    writeValue() { }

    setDisabledState() { }
    
}
