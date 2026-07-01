import { Component, OnInit, EventEmitter, Output, DoCheck, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { PersonaService } from 'src/app/core/services/persona.service';
import { TipoIdentificacionService } from 'src/app/core/services/tipo-identificacion.service';

@Component({
    selector: 'app-form-informacion-persona',
    templateUrl: './form-informacion-persona.component.html',
    styleUrls: ['./form-informacion-persona.component.scss']
})
export class FormInformacionPersonaComponent implements OnInit, DoCheck {

    @Output() enviar1 = new EventEmitter<any>()
    @Input() permiso: null;
    @Input() almacenar_barrio: null;
    @Input() submitted: false;
    @Input() soloLectura: true;
    esPersonaValida = false;
    esPersonaExistente = false;
    array_tipo_identificacion = [];
    form: FormGroup;
    esFuncionario= false;
    existencia_persona= true;

    constructor(private _fb: FormBuilder, public personaService: PersonaService, public tipoIdentificacionService: TipoIdentificacionService) { }
    
    ngOnInit(): void { 
        this.tipoIdentificacionService.getAll().then((data)=> {
            this.array_tipo_identificacion = data; 
        });
        if(this.permiso!==null && this.userHasPermission([this.permiso])) {
            this.setFormFuncionario();
        } else {
            this.setFormCiudadano();
        }
    }
    
    setFormCiudadano() {
        this.esFuncionario = false;
        this.esPersonaValida = true;
        this.form = this._fb.group({
            personaId: [null],
            direccion: [localStorage.getItem('user_direccion'), Validators.required],
            telefono: [null],
            celular: [localStorage.getItem('user_telefono'), Validators.required]
        })    
    }
    
    setFormFuncionario() {
        this.esFuncionario = true;
        this.form  = this._fb.group({
            personaId: [null],
            tipoIdentificacionId: [null, Validators.required],
            identificacion: [null, Validators.required],
            nombre: [null, Validators.required],
            apellido: [null, Validators.required],
            direccion: [localStorage.getItem('user_direccion'), Validators.required],
            telefono: [null],
            barrio: [null],
            celular: [localStorage.getItem('user_telefono'), Validators.required],
        })    
    }

    ngDoCheck(): void {
        if(this.form.valid) {
            this.enviar1.emit(this.form)
        }
    }

    obtener_persona() {
        this.esPersonaValida = true;
        this.personaService.get(this.form.value.tipoIdentificacionId, this.form.value.identificacion).then(response=>{          
            if(response.id!==undefined) {
                this.esPersonaExistente = true;    
                this.existencia_persona = true;
            } else {
                this.existencia_persona = false;
            }
            this.form.get('personaId').setValue(response.id);
            this.form.get('nombre').setValue(response.nombre);
            this.form.get('apellido').setValue(response.apellido);
            this.form.get('direccion').setValue(response.direccion);
            this.form.get('telefono').setValue(response.telefono_fijo);
            this.form.get('celular').setValue(response.telefono);
            this.esPersonaValida = true;            
        });
    }
    
    limpiar_persona() {
        this.form.reset();
        this.esPersonaValida = false;
        this.esPersonaExistente = false;    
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
