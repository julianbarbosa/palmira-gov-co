import { Component, Input, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-image-button',
  templateUrl: './image-button.component.html',
  styleUrls: ['./image-button.component.scss']
})
export class ImageButtonComponent implements OnInit {

    @Input() title:string = "Titulo";
    @Input() urlImage:string = "http://palmira.gov.co/planeacion2/wp-content/uploads/2022/07/estudios.webp";
    @Input() color:string = "text-primary";
    base = '';
    
    constructor() { 
        this.base = environment.app;
    }

    ngOnInit(): void {
    }

}
