import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-indicador',
  templateUrl: './indicador.component.html',
  styleUrls: ['./indicador.component.scss']
})
export class IndicadorComponent implements OnInit {

  public indicador_id: string;

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.indicador_id = this.route.snapshot.paramMap.get('id');
  }

}
