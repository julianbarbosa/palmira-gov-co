import { Component, forwardRef, Input, Optional, ViewEncapsulation } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { of, OperatorFunction } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs/operators';
import { BarrioService } from 'src/app/core/services/barrio.service';

@Component({
    selector: 'app-input-autocomplete-barrio',
    templateUrl: './input-autocomplete-barrio.component.html',
    styleUrls: ['./input-autocomplete-barrio.component.scss'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => InputAutocompleteBarrioComponent),
            multi: true
        }
    ]
})
export class InputAutocompleteBarrioComponent  implements ControlValueAccessor {
    
    constructor(@Optional() private controlContainer: ControlContainer, public barrioService: BarrioService) { }
    
    // @Input() formControlName: string = null;


    @Input() label:string = "";
    @Input() placeholder:string = "";
    @Input() formControlName:string = null;
    @Input() type:string = 'text';
    @Input() submitted:boolean = false;
    @Input() reaadonly: string = '';
    
    searching = false;
    searchFailed = false;
    formatter = (x: {nombre: string}) => x.nombre;
    
    search: OperatorFunction<string, readonly string[]> = (text$: any) =>
      text$.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => this.searching = true),
        switchMap(term =>
            this.barrioService.search(term).pipe(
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
