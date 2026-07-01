import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor() { }
  
    get() {
        return [ 
        {
            "name":"Inicio",
            "icon": "bi bi-house",
            "link": "/funcionario"
        },
        {
            "name":"Mis Actividades",
            "icon": "bi bi-activity",
            "permissions": [
                "tramites_mis_tareas"
            ],
            "children": [
                {
                    "name": "Listar",
                    "link": "/funcionario/planeacion/mis-actividades/mis-tareas",
                    "permissions": [
                        "tramites_mis_tareas"
                    ]
                }
            ]
        },
        {
            "name":"Trámites",
            "icon": "bi bi-card-checklist",
            "permissions": [
                "tramites_crear"
            ],
            "children": [
                {
                    "name": "Crear",
                    "link": "/funcionario/planeacion/tramite/crear",
                    "permissions": [
                        "tramites_crear"
                    ]
                },
                {
                    "name": "Listar",
                    "link": "/funcionario/planeacion/tramite/listar",
                    "permissions": [
                        "tramites_listar"
                    ]
                }
            ]
        },
        {
            "name":"Indicador",
            "icon": "bi bi-graph-up-arrow",
            "permissions": [
                "indicador_crear",
                "indicador_listar"
            ],
            "children": [
                {
                    "name": "Crear",
                    "link": "/funcionario/planeacion/indicador/crear",
                    "permissions": [
                        "indicador_crear"
                    ]
                },
                {
                    "name": "Listar",
                    "link": "/funcionario/planeacion/indicador/listar",
                    "permissions": [
                        "indicador_listar"
                    ]
                }
            ]
        },
        {
            "name":"Sisbén",
            "icon": "bi bi-inbox",
            "permissions": [
                "sisben-crear",
                "sisben-empaquetar"
            ],
            "children": [
                {
                    "name": "Crear",
                    "link": "/funcionario/planeacion/sisben/crear",
                    "permissions": [
                        "sisben-crear"
                    ]
                },
                {
                    "name": "Empaquetar",
                    "link": "/funcionario/planeacion/sisben/empaquetar",
                    "permissions": [
                        "sisben-empaquetar"
                    ]
                }
            ]
        },
        {
            "name":"Mi cuenta",
            "icon": "bi bi-person",
            "children": [
                {
                    "name": "Mi perfil",
                    "link": "/funcionario/mi-perfil"
                },
                {
                    "name": "Configuración",
                    "link": "/funcionario/configuracion"
                },
                {
                    "name": "Salir",
                    "link": "/funcionario/salir"
                }
            ]
        },
     ] 
    }
}
