import { Component, forwardRef, Input, Optional, ViewEncapsulation } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { of, OperatorFunction } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs/operators';
import { PredioService } from 'src/app/core/services/predio.service';

@Component({
    selector: 'app-input-autocomplete-npn2',
    templateUrl: './input-autocomplete-npn2.component.html',
    styleUrls: ['./input-autocomplete-npn2.component.scss'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => InputAutocompleteNpn2Component),
            multi: true
        }
    ]
})
export class InputAutocompleteNpn2Component implements ControlValueAccessor {

    constructor(@Optional() private controlContainer: ControlContainer, public predioService: PredioService) { }

    @Input() label: string = "";
    @Input() placeholder: string = "";
    @Input() formControlName: string = null;
    @Input() type: string = 'text';
    @Input() submitted: boolean = false;
    @Input() readonly: string = '';

    searching = false;
    searchFailed = false;
    formatter = (x: { npn: string }) => x.npn;

    search: OperatorFunction<string, readonly string[]> = (text$: any) =>

      text$.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => this.searching = true),
        switchMap( (term:string) => term.length > 1 ?
            this.predioService.search2(term).pipe(
                tap(() => this.searchFailed = false),
                catchError(() => {
                    this.searchFailed = true;
                    return of([]);
                }))
                :  of([])
        ) ,
        tap(() => this.searching = false) 
    );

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
