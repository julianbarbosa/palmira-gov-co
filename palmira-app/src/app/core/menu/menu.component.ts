import { Component, OnInit, EventEmitter, Output, Input } from '@angular/core';
import { MenuService } from '../services/menu.service';

@Component({
    selector: 'app-menu',
    templateUrl: './menu.component.html',
    styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {
    @Output() toggle = new EventEmitter<boolean>();
    @Input() toggleState:boolean = true;
    dataMenu;
    estado = true;
    isMenuCollapsed = [];
    
    constructor(private menuService: MenuService) { 
    }

    ngOnInit(): void {
        this.dataMenu = this.menuService.get();
    }

    enviarPadre() {
        this.toggleState = !this.toggleState;
        this.toggle.emit(this.toggleState);
    }
    
    userHasPermission(permissions) { 
        if(permissions==undefined) {
            return true;
        }       
        let permissions_assigned = [];
        let access = false;
        if(localStorage.getItem('permissions')!==null) {
            permissions_assigned = localStorage.getItem('permissions').split(',');
        }
        permissions_assigned.forEach(permission_asg => {
            permissions.forEach(permission => {
                if(permission==permission_asg) {
                    access = true;
                }
            });
        })
        return access;
    }

}
