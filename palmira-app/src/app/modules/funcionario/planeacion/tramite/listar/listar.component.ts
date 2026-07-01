import { Component, OnInit } from '@angular/core';
import { ProcesoService } from 'src/app/core/services/proceso.service';

@Component({
    selector: 'app-listar',
    templateUrl: './listar.component.html',
    styleUrls: ['./listar.component.scss']
})
export class ListarComponent implements OnInit {

    constructor(private procesoService: ProcesoService) { }
    
    data=[];
    nombre: string = '';
    page: number = 1;
    order_by: string = 'id';
    max_item:number = 0;

    ngOnInit(): void {
        this.procesoService.filterAllPage({'page': this.page, 'name': this.nombre, 'order_by': this.order_by }).then((data)=> {
            this.data = data[1].data;
            this.max_item = data[0];
        });
    }

    arrayLabel = [
        { name: "nombre", title: "Nombre", width: "20%" },
        { name: "descripcion_corta", title: "Descripción", width: "40%" },
        { name: "cargo_responsable", title: "Cargo del Responsable", width: "40%" },
    ];
    
    arrayActions = [
        { icon: "bi bi-gear", link: "/funcionario/planeacion/tramite/crear/" },
        // { "icon": "fas fa-edit", "link": "/funcionario/planeacion/tramite/crear/" },
        { "icon": "bi bi-ui-checks", "link": "/funcionario/planeacion/tramite/formulario/" },
    ];

    changePage(orderBy: string | null) {
        setTimeout(() => {
            if(orderBy != '') {
                this.order_by = orderBy;
            }
            this.procesoService.filterAllPage({'page': this.page, 'name': this.nombre, 'order_by': this.order_by }).then((data)=> {
                this.data = data[1].data;
                this.max_item = data[0];
            });
        }, 100);
    }

    ordenarBy(orderByy: string) {
        switch(orderByy) {
            case 'Nombre':
                this.order_by = 'nombre';
                break;
            case 'Descripción':
                    this.order_by = 'descripcion';
                break;
            case 'Cargo del Responsable':
                this.order_by = 'cargo_responsable';
                break;
        }
        this.changePage(this.order_by);
    }
}
