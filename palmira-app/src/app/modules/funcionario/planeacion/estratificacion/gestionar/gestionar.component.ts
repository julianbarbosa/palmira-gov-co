import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SolicitudAsignacionService } from 'src/app/core/services/solicitudAsignacion.service';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UpdateService } from 'src/app/core/services/update.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { InstanciaProcesoService } from 'src/app/core/services/instanciaProceso.service';

@Component({
  selector: 'app-estratificacion-gestionar',
  templateUrl: './gestionar.component.html',
  styleUrls: ['./gestionar.component.scss']
})
export class GestionarComponent implements OnInit {

  selected_aprueba: string = ''

  list_question: any = [
    'Si',
    'No'
  ] 
  formVisita: FormGroup;
  formOficio: FormGroup;
  info_solicitud;
  info_file;
  info_mail;
  ciudadano_id;
  instancia_id;
  solicitante_id;
  file: any = '';
  oficio: any = [{
    'document': ''
  }];
  urls: any = [{
    'fotocopia_cc': '',
    'poder': '',
    'licencia_construccion': '',
    'impuesto_predial': '',
    'certificado_nomenclatura': ''
  }]
  arrayTecnicos = <any>[];
  misTareas = '/funcionario/planeacion/mis-actividades/mis-tareas';
  
  list_estrato: any = [
    1, 2 , 3, 4, 5, 6
  ]

  constructor(private fb:FormBuilder, private solicitudAsg:SolicitudAsignacionService, 
     private rutaActiva: ActivatedRoute, protected sanitizer: DomSanitizer,
     private toastService: ToastrService, private updateService: UpdateService, private router: Router,
     private role: AuthService, private estado: InstanciaProcesoService) { }

createForm(){
      this.formVisita = this.fb.group({
        aprueba: ['', Validators.required],
        estado_id: null,
        tecnicos: ['', Validators.required]
      });
      this.formOficio = this.fb.group({
        asunto: [null, [Validators.required, Validators.minLength(3)]],
        carta_oficio: [null, Validators.required],
        estado_id: null
      });
}

 ngOnInit(){
    this.createForm();
    this.rutaActiva.params.subscribe((params: Params)=>{
      this.instancia_id = params.instancia_id;
    });
    /* Consulta información de solicitud asignación */
    this.solicitudAsg.getSolicitudAsignacion(this.formVisita, this.instancia_id).then( (data: any) => {
      this.info_solicitud = data;
      console.log(this.info_solicitud);

      this.info_solicitud.documento_persona.forEach(element => {
        if(element.name == "Cedula_ciudadania"){
          this.urls.fotocopia_cc = element.url;
        }
        if(element.name == "Poder_o_tradicion_vigente"){
          this.urls.poder = element.url;
        }
        if(element.name == "Licencia_construccion"){
          this.urls.licencia_construccion = element.url;
        }
        if(element.name == "Impuesto_predial"){
          this.urls.impuesto_predial = element.url;
        }
        if(element.name == "Certificado_nomenclatura"){
          this.urls.certificado_nomenclatura = element.url;
        }
      });
      localStorage.setItem('tmp_id', data.persona.id);
    });

    this.role.getRoleName('visitador-estratificacion').then((data : any) =>{
      this.arrayTecnicos = data;
    });
  }

  onFileSelected(event){
    this.oficio.document = event.target.files[0];
    console.log(this.oficio.document);
  }

  enviarOficio(){
    if(this.formOficio.valid){
      console.log(this.formOficio.value);
      this.formOficio.value.estado_id = 3;
      this.solicitudAsg.sendMail(this.formOficio.value, this.instancia_id).then( (data:any) =>{
        this.info_mail = data;
      })

      this.toastService.success('Su formato de requerimiento fué enviado.','Éxito');
      this.updateService.sendUpdate("update");
      this.router.navigateByUrl('/funcionario/planeacion/mis-actividades/mis-tareas', {'replaceUrl': true });
    }
  }

  asignarVisita(){
    if(this.formVisita.valid){
      console.log(this.formVisita.value);
      this.formVisita.value.estado_id = 4;
      console.log(this.instancia_id);
      /* Cambiar estado */
      this.estado.getUpdateEstado(this.formVisita.value, this.instancia_id).then((data: any) =>{
        console.log('Estado aprueba');
        console.log(data);
      });
      /* End cambiar estado  */
      this.toastService.success('La visita ha sido asignada.','Éxito');
      this.updateService.sendUpdate("update");
      this.router.navigateByUrl('/funcionario/planeacion/mis-actividades/mis-tareas', {'replaceUrl': true });
    }
  }

  getErrorMessage(field: string): string{
    let message;
    let getCampo = this.formOficio.get(field);
    console.log(field)
    if(getCampo.errors.required){
      message = 'El campo es requerido';
    }else if(getCampo.hasError('pattern')){
      message = 'Caracteres no validos para el campo';
    }else if(getCampo.hasError('minlength')){
      let minLength = getCampo.errors?.['minlength'].requiredLength;
      message = `El campo debe tener mínimo ${minLength} caracteres`;
    }else if(getCampo.hasError('maxlength')){
      let maxLength = getCampo.errors?.['maxlength'].requiredLength;
      message = `El campo debe tener máximo ${maxLength} caracteres`;
    }else if(getCampo.errors.email){
      message = 'Correo invalido';
    }
    return message;
  }

  isValidField(field: string): boolean{
    return ((this.formVisita.get(field).touched || this.formVisita.get(field).dirty) 
    && !this.formVisita.get(field).valid)
  }

  radioChangeHandler(event: any){
  }

}
