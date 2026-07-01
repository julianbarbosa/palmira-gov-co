import { Component, forwardRef, Input, Optional, ViewEncapsulation } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { of, OperatorFunction} from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, tap, switchMap} from 'rxjs/operators'

@Component({
    selector: 'app-input-autocomplete',
    templateUrl: './input-autocomplete.component.html',
    styleUrls: ['./input-autocomplete.component.scss'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => InputAutocompleteComponent),
            multi: true
        }
    ]
})
export class InputAutocompleteComponent implements ControlValueAccessor {

    @Input() label: string = "";
    @Input() placeholder: string = "";
    @Input() formControlName: string = null;
    @Input() service = null;

    searching = false;
    searchFailed = false;
    
    constructor(@Optional() private controlContainer: ControlContainer) { }
    
    search: OperatorFunction<string, readonly string[]> = (text$: any) =>
      text$.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => this.searching = true),
        switchMap(term =>
            this.service.search(term).pipe(
            tap(() => this.searchFailed = false),
            catchError(() => {
              this.searchFailed = true;
              return of([]);
            }))
        ),
        tap(() => this.searching = false)
    );
    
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
