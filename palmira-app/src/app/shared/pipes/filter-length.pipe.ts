import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'filterlength'
})
export class FilterLengthPipe implements PipeTransform {

    transform(array: any[], search: string, page: number, maxItemsPerPage:number, nameSearch:string='nombre') {
        if(array && search) {
            var result =  array.filter((d) => {
                var keys = Object.keys(d);
                var validFilter = false;
                keys.forEach(key=> {
                    if(d[key]!=='' && d[key]!==null && d[key]!==undefined) {
                        if(d[key].toString().toLowerCase().indexOf(search.toString().toLowerCase())>-1) {
                            validFilter = true;
                        }
                    }
                });
                return validFilter;
            });
            return result.length;
        }   
        return array.length;
    }
}
