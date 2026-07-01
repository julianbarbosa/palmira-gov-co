import { AfterContentChecked, ChangeDetectionStrategy, Component, EventEmitter, forwardRef, Input, Optional, Output, ViewEncapsulation } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormArray, FormBuilder, FormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { UpdateService } from 'src/app/core/services/update.service';

@Component({
  selector: 'app-table-async',
  templateUrl: './table-async.component.html',
  styleUrls: ['./table-async.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
  encapsulation: ViewEncapsulation.None,
  providers: [
      {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef(() => TableAsyncComponent),
          multi: true
      }
  ]
})
export class TableAsyncComponent implements ControlValueAccessor, AfterContentChecked  {
    @Output() pathAsync = new EventEmitter<string>();
    @Input() arrayLabel = [];
    @Input() arrayActions = [];
    @Input() data = [];
    @Input() searchName = 'nombre';
    @Input() maxItemsPerPage: number = 3;
    @Input() check: number = 0;
    @Input() formControlName: string = null;
    @Input() async: boolean = false; 
    @Input() total: number = 0; 
    
    search:string = null;
    pageNumber: number = 1;
    counter = Array;
    lastSortAttName = '';
    orderSort = 1;
    checkedArray = [];
    checkedDataArray = [];
    sortName = '';
  
    constructor(@Optional() private controlContainer: ControlContainer, private formBuilder: FormBuilder, private udpateService: UpdateService) { }
    
    ngAfterContentChecked(): void {
        let index = 0;
        this.data.forEach((value, key) => {
            this.data[key].index = index;
            index++;
        });
    }

    
    
    setPage(page: number) {
        this.pageNumber = page;
        this.emit();
        let el = document.getElementById('tablaconbusqueda');
        el.scrollIntoView();
    }
    
    emit() {
        this.pathAsync.emit('?page='+this.pageNumber+'&sort='+this.lastSortAttName+'&order='+this.orderSort+'&search='+this.search);
    }
    
    find(): void {
        this.pageNumber = 1;
        this.emit();
    }
    
    sort(attName:string) {
        this.lastSortAttName = attName;   
        this.orderSort *= -1;
        this.pageNumber = 1;
        this.emit();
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

    
    
    writeValue(): void {
        this.form.get(this.formControlName).setValue(this.checkedDataArray);       
    }
    
    setDisabledState() {}
    
    update():void  {
        this.checkedArray.forEach((value, key)=> {
            if(value==true) {
                this.checkedDataArray[key] = this.data[key];
            } else {
                this.checkedDataArray.splice(key, 1);
            }
        });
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
