import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-box-dependencia',
  templateUrl: './box-dependencia.component.html',
  styleUrls: ['./box-dependencia.component.scss']
})
export class BoxDependenciaComponent implements OnInit {
  
  @Input() img: string = "../../../assets/planeacion/img/Educacion.webp";
  @Input() nombre: string;
  @Input() organismo: string;
  @Input() color: string = 'secondary';

  constructor() { }

  ngOnInit(): void {
  }

}
