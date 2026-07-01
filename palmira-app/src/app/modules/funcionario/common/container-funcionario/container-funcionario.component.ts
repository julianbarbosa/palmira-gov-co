import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-container-funcionario',
  templateUrl: './container-funcionario.component.html',
  styleUrls: ['./container-funcionario.component.scss']
})
export class ContainerFuncionarioComponent implements OnInit {

  constructor() { }
  toggle = false;
  ngOnInit(): void {
  }

  toggleMenu(estado) {
    this.toggle = estado;
  }

}
