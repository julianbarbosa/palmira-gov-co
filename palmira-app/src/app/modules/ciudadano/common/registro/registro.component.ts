import { FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { PersonaService } from 'src/app/core/services/persona.service';
import { UpdateService } from 'src/app/core/services/update.service';
import { Router } from '@angular/router';
import { ValidationService } from 'src/app/core/services/validation.service';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-registro',
    templateUrl: './registro.component.html',
    styleUrls: ['./registro.component.scss']
})
export class RegistroComponent implements OnInit {

    minDate: Date;
    maxDate: Date;
    today: Date;
    
    constructor(private personaService: PersonaService, private updateService: UpdateService, private router: Router, private validatorService: ValidationService, private formBuilder: FormBuilder, private toastService: ToastrService) { }
    
    ngOnInit(): void {
        this.today = new Date();
        this.maxDate = new Date(this.today.getFullYear() - 18, this.today.getMonth(), this.today.getDate());
        this.minDate = new Date(this.today.getFullYear() - 110, this.today.getMonth(), this.today.getDate());
    }

    registroForm = this.formBuilder.group({
        tipoIdentificacionId: new FormControl(1, Validators.required),
        identificacion: new FormControl(null,[Validators.required,Validators.minLength(4)]),
        nombre: new FormControl(null,[Validators.required,Validators.minLength(3)]),
        apellido: new FormControl(null,[Validators.required,Validators.minLength(3)]),
        razonSocial: new FormControl(),
        sexoId: new FormControl(null,[Validators.required]),
        fechaNacimiento: new FormControl(null,[Validators.required, this.validatorService.mayorDeEdadValidator()]),
        telefonoMovil: new FormControl(null,Validators.compose([Validators.required,this.validatorService.cellPhoneValidator()])),
        correoElectronico: new FormControl(null,[Validators.required,Validators.email]),
        direccion: new FormControl(null,[Validators.required,Validators.minLength(5)]),
        barrioId: new FormControl(null,[Validators.required]),
        contrasena: new FormControl(null,Validators.compose([Validators.required,Validators.minLength(8),this.validatorService.patternValidator()])),
        confirmarContrasena: new FormControl(null,Validators.compose([Validators.required,Validators.minLength(8)]))
    },
    {
        validator: this.validatorService.MatchPassword('contrasena', 'confirmarContrasena'),
    });

    arrayTipoIdentificacion = [{ "id": 1, "nombre": "Cédula de Ciudadanía" }, { "id": 2, "nombre": "Tarjeta de Identidad" }, { "id": 3, "nombre": "Registro Civil" }];

    arraySexo = [{ "id": 1, "nombre": "Femenino", "codigo": "femenino" }, 
                    { "id": 2, "nombre": "Masculino", "codigo": "masculino" }];

    arrayBarrio = [{ "id": 1, "nombre": "Alameda" }, { "id": 2, "nombre": "Beltrán" }, { "id": 3, "nombre": "Bicentenario" }];

    submit() {
        this.personaService.savePersona(this.registroForm.value).then((data)=> {
            if(data!==undefined && data.user.id>0) {
                localStorage.setItem('isAuthenticated', '1'); 
                localStorage.setItem('username', data.email); 
                localStorage.setItem('token', data.access_token);
                localStorage.setItem('user_id', data.user.id);
                localStorage.setItem('persona_id', data.user.persona_id);
                localStorage.setItem('user_nombre', data.user.nombre);
                localStorage.setItem('user_apellido', data.user.apellido);
                localStorage.setItem('user_direccion', data.user.direccion);
                localStorage.setItem('user_telefono', data.user.telefono);
                localStorage.setItem('user_email', data.user.email);    
                localStorage.setItem('permissions', data.permissions); 
                this.toastService.success('Su registro fué satisfactorio.','Éxito');
                this.updateService.sendUpdate("update");
                this.router.navigateByUrl('', {'replaceUrl': true });
            } 
        });
    }
}
