import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ceil'
})
export class CeilPipe implements PipeTransform {

    transform (input:any) {
        if(!isNaN(input) )
            return Math.ceil(input);
        return 1;
    }

}
