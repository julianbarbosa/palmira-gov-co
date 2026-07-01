import { Component, OnInit } from '@angular/core';
import { InstanciaProcesoService } from 'src/app/core/services/instancia-proceso.service';

@Component({
    selector: 'app-listar-tareas',
    templateUrl: './listar-tareas.component.html',
    styleUrls: ['./listar-tareas.component.scss']
})
export class ListarTareasComponent implements OnInit {
    tareas!: any;
    
    constructor(private instanciaService: InstanciaProcesoService) { }

    arrayLabel = [
        { name: "id", title: "Id", width: "10%" },
        { name: "nombre_proceso", title: "Tipo", width: "20%"},
        { name: "nombre", title: "Nombre", width: "15%" },
        { name: "apellido", title: "Apellido", width: "15%" },
        { name: "radicado", title: "Radicado", width: "15%" },
        { name: "nombre_estado", title: "Estado", width: "10%" }
    ];
    
    arrayActions = [
        { icon: "bi bi-gear", link_var: "ruta" }
    ];

    
    ngOnInit(): void {
        this.instanciaService.getTareas().then(result => {
            this.tareas = result;
        })
    }
    
    updateData($event:string) {
        this.instanciaService.getTareas($event).then(result => {
            this.tareas = result;
        })
    }
}
