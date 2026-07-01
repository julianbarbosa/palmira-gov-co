import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'filter'
})
export class FilterPipe implements PipeTransform {

    transform(array: any[], search: string, page: number, maxItemsPerPage:number, nameSearch:string='nombre') {
        let firstItem = maxItemsPerPage*(page-1);
        let lastItem : number = Number(firstItem) + Number(maxItemsPerPage);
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
            return result.slice(firstItem, lastItem);
        }  
        if(Array.isArray( array)){
            return array.slice(firstItem, lastItem);
        } else {
            return null;
        }
        
    }
}
