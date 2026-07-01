import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'floor'
})
export class FloorPipe implements PipeTransform {
    transform (input:any) {
        if(!isNaN(input) )
            return Math.floor(input);
        return 0;
    }
}
