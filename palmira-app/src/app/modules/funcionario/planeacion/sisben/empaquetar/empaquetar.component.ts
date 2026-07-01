import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SolicitudSisbenService } from '../../../../../core/services/solicitud-sisben.service';
import { environment } from 'src/environments/environment'
import { PersonaService } from 'src/app/core/services/persona.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { LoadingService } from 'src/app/core/services/loading.service';

@Component({
    selector: 'app-empaquetar',
    templateUrl: './empaquetar.component.html',
    styleUrls: ['./empaquetar.component.scss']
})
export class EmpaquetarComponent implements OnInit {
    
    array_encuestadores: Array<any> = [];
    dataInstancia: Array<any> = [];
    url:string =  environment.base;
    form: FormGroup;
    
    arrayLabel = [
        { name: "numero_ficha", title: "Número Ficha", width: "10%" },
        { name: "nombre_completo", title: "Nombre", width: "20%" },
        { name: "tipo_solicitud_sisben", title: "Tipo Solicitud", width: "10%" },
        { name: "nombre_comuna", title: "Comuna", width: "10%" },
        { name: "nombre_barrio", title: "Barrio", width: "15%" },
        { name: "direccion", title: "Dirección", width: "20%" }
    ];

    constructor(private formBuilder: FormBuilder, private service: SolicitudSisbenService, private personaService: PersonaService, private authService: AuthService, private loadingService: LoadingService) { }

    ngOnInit(): void {
        this.personaService.getUsuariosPorPermiso('visitador-sisben').then(res => {
            this.array_encuestadores = res;
        });
        this.service.consultarEmpaquetacionSisben({'page':1, 'order_by': 'numero_ficha'}).subscribe(res => {
            this.dataInstancia = res;
        });
        this.form = this.formBuilder.group({
            fecha_visita: new FormControl(null, Validators.required),
            encuestador_id: new FormControl(null, Validators.required),
            array_instancia_id: new FormControl([])
        });
    }
    
    
    almacenar() {
        this.loadingService.show();
        this.service.saveEmpaquetar(this.form.value).subscribe( res => {
            fetch(environment.base + 'solicitud-sisben/imprimir/' + res.id, {
                headers: { 'Authorization': 'Bearer ' + this.authService.getAuthorizationToken() },
                method: "POST"
            })
            .then(async response => {
                var contentType = response.headers.get("Content-Type");
                if (contentType == 'application/pdf') {
                    window.open(URL.createObjectURL(await response.blob()), "_blank");                        
                    this.loadingService.hide();
                    window.location.reload();
                } 
                this.loadingService.hide();                    
            });
        })
    }
    
    clearFormArray = (formArray: FormArray) => {
        while (formArray.length !== 0) {
            formArray.removeAt(0);
        }
    }
}
