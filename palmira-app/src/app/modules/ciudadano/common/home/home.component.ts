import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { InstanciaProcesoService } from 'src/app/core/services/instancia-proceso.service';
import { ProcesoService } from 'src/app/core/services/proceso.service';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

    filterTramite: string = '';
    pageNumber: number = 1;
    maxItemsPerPage: number = 3;
    counter = Array;
    api = environment.base;
    arrayProceso = Array;
    arrayInstanciaProceso = [];
    isAuth;
    accion = 'realizar';
    
    constructor(private procesoService: ProcesoService, private authService: AuthService, private instanciaProcesoService: InstanciaProcesoService) { 
        this.isAuth = this.authService.getIsAuth();
    }

    ngOnInit(): void {
        this.procesoService.getAll().then(data => {
            this.arrayProceso = data;
        });
        if(this.isAuth==true) {
            this.instanciaProcesoService.getAllFormCiudadano().then((data)=> {
                this.arrayInstanciaProceso = data; 
            });
        }
      }

    setPage(page: number) {
        this.pageNumber = page;
    }
    
    proceso:any;
    
 
  
  

  
}
