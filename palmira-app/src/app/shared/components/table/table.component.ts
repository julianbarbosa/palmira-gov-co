import { AfterContentChecked, ChangeDetectionStrategy, Component, forwardRef, Input, Optional, ViewEncapsulation } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormArray, FormBuilder, FormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { UpdateService } from 'src/app/core/services/update.service';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
  encapsulation: ViewEncapsulation.None,
  providers: [
      {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef(() => TableComponent),
          multi: true
      }
  ]
})
export class TableComponent implements ControlValueAccessor, AfterContentChecked  {
    @Input() arrayLabel = [];
    @Input() arrayActions = [];
    @Input() data = [];
    @Input() searchName = 'nombre';
    @Input() maxItemsPerPage: number = 3;
    @Input() check: number = 0;
    @Input() formControlName: string = null;
    
    search:string = null;
    pageNumber: number = 1;
    counter = Array;
    lastSortAttName = '';
    orderSort = 1;
    checkedArray = [];
    checkedDataArray = [];
  
    constructor(@Optional() private controlContainer: ControlContainer, private formBuilder: FormBuilder, private udpateService: UpdateService) { }
    
    ngAfterContentChecked(): void {
        if(this.formControlName!==null) {
            let index = 0;
            this.data.forEach((value, key) => {
                this.data[key].index = index;
                index++;
            });
        }
    }

    setPage(page: number) {
        this.pageNumber = page;
        let el = document.getElementById('tablaconbusqueda');
        el.scrollIntoView();
    }
    
    resetPageNumber() {
        this.pageNumber = 1;
    }
    
    sort(attName:string) {
        let sort = {};
        this.lastSortAttName = attName;
        if(this.orderSort==-1) {
            sort = this.data.sort((a,b) => (b[attName] ?? "").localeCompare(a[attName]  ?? ""));
        } else {
            sort = this.data.sort((a,b) => (a[attName] ?? "").localeCompare(b[attName] ?? ""));
        }
        this.orderSort *= -1;
        this.data = JSON.parse(JSON.stringify(sort))
        this.pageNumber = 1;
    }
    
    get form(): FormControl {
        return this.controlContainer.control as FormControl;
    }
      
    get control(): FormControl {
        return this.form.get(this.formControlName) as FormControl;
    }
    
    registerOnChange() {
        return this.form.get(this.formControlName) as FormControl;
    }

    registerOnTouched() {}

    writeValue(value: any): void {
        if(this.formControlName!==null) {
            this.form.get(this.formControlName).setValue(this.update(), { emitEvent: false });
        }
    }
    
    setDisabledState() {}
    
    update()  {       
        if(this.formControlName!==null) {
            this.checkedArray.forEach((value, key)=> {
                if(value==true) {                    
                    this.checkedDataArray[key] = this.data[key];
                } else {
                    this.checkedDataArray[key] = null;
                }
            });
        }
        return this.checkedDataArray;
    }
    
    // assign the values
    patchValues(id, value) {
        return {
            id: [id],
            value: [value]
        }   
    }
    
    callFunction(functionName: string, id: number) {
        this.udpateService.sendUpdate({"functionName":functionName, "id": id});
    }

    
}
