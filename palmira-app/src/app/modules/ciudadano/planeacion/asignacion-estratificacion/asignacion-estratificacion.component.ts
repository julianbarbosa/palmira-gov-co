import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PersonaService } from 'src/app/core/services/persona.service';
import { PersonaDocumentoService } from 'src/app/core/services/personaDocumento.service';
import { SolicitudAsignacionService } from 'src/app/core/services/solicitudAsignacion.service';
import { UpdateService } from 'src/app/core/services/update.service';
import { BarrioService } from 'src/app/core/services/barrio.service';
import { asignacionDocumentoPdfService } from 'src/app/core/services/asignacionDocumentoPdf.service';
import { InstanciaProcesoService } from 'src/app/core/services/instanciaProceso.service';
import { DatePipe } from '@angular/common';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'ngbd-modal-confirm',
    template: `
  <div class="modal-header">
    <h4 class="modal-title" id="modal-title">Asignación de Nomenclatura</h4>
    <button type="button" class="btn-close" aria-describedby="modal-title" (click)="modal.dismiss('Cross click')"></button>
  </div>
  <div class="modal-body">
    <p>Si la dirección de su predio no aparece en la lista es porque no se encuentra en la base de datos de Nomenclatura Municipal, el cual es un requisito para continuar con este trámite.
    <p>Puede continuar con el trámite de Asignación de Nomenclatura.
    </p>
  </div>
  <div class="modal-footer">
    <button type="button" class="btn btn-outline-secondary" (click)="modal.dismiss('cancel click')">Salir</button>
    <button type="button" class="btn btn-primary" (click)="modal.close('Ok click');goTo();">Ir al trámite</button>
  </div>
  `
})
export class NgbdModalConfirm {
    constructor(public modal: NgbActiveModal, public router: Router) { }

    goTo() {
        this.router.navigate(['/planeacion/asignacion-nomenclatura']);
        //window.open('http://localhost:4200/planeacion/asignacion-nomenclatura');
    }
}

@Component({
  selector: 'app-asignacion-estratificacion',
  templateUrl: './asignacion-estratificacion.component.html',
  styleUrls: ['./asignacion-estratificacion.component.scss']
})
export class AsignacionEstratificacionComponent implements OnInit {

  selectedZona: string = ''
  selectedBarrio: string = ''

  list_zona: any = [
    'Urbano',
    'Rural'
  ] 
  
  barrios;
  //files: any = [];
  files: any = [{
    'fotocopia_cc': '',
    'poder': '',
    'licencia_construccion': '',
    'impuesto_predial': '',
    'certificado_nomenclatura': ''
  }];
  data: any;
  form: FormGroup;
  ciudadano_id = '';
  fecha_actual;
  fecha_respuesta;
  direccionEncontrada = false; 

  constructor(private datePipe: DatePipe, 
    private personaService: PersonaService, 
    private asignacionService: SolicitudAsignacionService,
    private personaDocumentoService: PersonaDocumentoService,
    private toastService: ToastrService, 
    private updateService: UpdateService, 
    private router: Router,
    private barrio: BarrioService, 
    private fb:FormBuilder,
    private asignacionPdf: asignacionDocumentoPdfService, 
    private instancia: InstanciaProcesoService, 
    private modalService: NgbModal) { 
  }
  
  validarNomenclatura() {
    this.direccionEncontrada=true;
    this.form.get('direccionPredio').setValue(this.form.get('numeroPredial').value.direccion_predio);
  }
  
  nomenclaturaNoEncontrada() {
    this.modalService.open(NgbdModalConfirm);
  }

  createForm(){
    let today = new Date();
    let mlsegToday = today.getTime();
    let horas = 240; // 10 días
    let addDays = (horas*60)*60000;
    let nextDay = new Date(addDays+mlsegToday)
    this.fecha_respuesta = this.datePipe.transform(nextDay, 'yyyy-MM-dd');
    console.log(this.fecha_respuesta)
    this.fecha_actual = this.datePipe.transform(today, 'yyyy-MM-dd');
    console.log(this.fecha_actual)
    this.form = this.fb.group({
      /* Info ciudadano */
      /*nombre: localStorage.getItem('user_nombre'),
      apellido: localStorage.getItem('user_apellido'),
      identificacion: localStorage.getItem('ciudadano_id'),
      tipoIdentificacionId: 1,
      fechaNacimiento: "2000-03-25",
      correoElectronico: localStorage.getItem('user_email'),
      sexoId: "femenino",*/
      direccion: [localStorage.getItem('user_direccion'), Validators.required],
      telefonoFijo: [null,[Validators.pattern(/^[0-9]+$/), Validators.minLength(7)]],
      telefonoMovil: [localStorage.getItem('user_telefono'), [Validators.pattern(/^[0-9]+$/), Validators.minLength(10), Validators.required]],
      /* End info ciudadano */
      /* Datos predio */
      instanciaId: null,
      predioId: null,
      numeroPredial:null,
      barrioId: ['Seleccione el barrio o Corregimiento', Validators.required],
      direccionPredio: ['', Validators.required],
      zona: ['', Validators.required],
      /* End datos predio */
      tipoDocumentoId: 1,
      personaId: null, // No deja con id user ni id ciudadano
      file_cc: [null, Validators.required],
      file_licencia: [null, Validators.required],
      file_impuesto: [null, Validators.required],
      file_nomenclatura: [null, Validators.required],
      /* Instancia proceso */
      procesoId: null,
      solicitanteId: localStorage.getItem('persona_id'),
      radicadorId: null,
      fechaRadicacion: this.fecha_actual,
      radicado: null,
      latitud: null,
      longitud: null,
      fechaRespuesta: this.fecha_respuesta,
      radicadoRespuesta: null,
      estadoId: 1
      /* End instancia proceso */
    });
  }

  ngOnInit(): void {
    this.createForm();
  }

  get f(){
    return this.form.controls;
  }

  onFileSelected(event){
    //name_file: event.target.files[0];
    let title = event.target.title;
    if("fotocopia_cc" == title){
      this.files[0].fotocopia_cc = event.target.files[0]; 
      console.log(this.files);
    }
    if("poder" == title){
      this.files[0].poder = event.target.files[0];
      console.log(this.files);
    }
    if("licencia_construccion" == title){
      this.files[0].licencia_construccion = event.target.files[0];
      console.log(this.files);
    }
    if("impuesto_predial" == title){
      this.files[0].impuesto_predial = event.target.files[0];
      console.log(this.files);
    }
    if("certificado_nomenclatura" == title){
      this.files[0].certificado_nomenclatura = event.target.files[0];
      console.log(this.files);
    }
  }

  guardar(){
    if(true){
      this.ciudadano_id = localStorage.getItem('persona_id');
      /* Actualización información solicitante */ 
      this.personaService.updatePersona(this.form.value, this.ciudadano_id).then((data)=>{
        if(data!==undefined){
          console.log('data persona: ');
          console.log(data);
          localStorage.setItem('user_direccion', data.direccion);
          localStorage.setItem('user_telefono', data.telefono);
        }
      });
       /* End Actualización información solicitante */ 
      /* Archivo cédula */
      const dataCC: any = new FormData();
      dataCC.append("name_file", this.files[0].fotocopia_cc, this.files[0].fotocopia_cc.name);
      //debugger
      console.log('Archivo y nombre:');
      console.log(this.files[0].fotocopia_cc);
      console.log(this.files[0].fotocopia_cc.name);
      //console.log(dataCC);
      this.personaDocumentoService.saveDocumento(dataCC, this.ciudadano_id, 'fotocopia_cc').subscribe( res => {
        this.data = res;
        console.log('data:');
        console.log(this.data);
      });
      /* End archivo cédula */ 
      // Archivo poder
      if(this.files[0].poder != ''){
        const dataPoder: any = new FormData();
        dataPoder.append("name_file", this.files[0].poder, this.files[0].poder.name);
        //debugger
        console.log('Archivo y nombre:');
        console.log(this.files[0].poder);
        console.log(this.files[0].poder.name);
        this.personaDocumentoService.saveDocumento(dataPoder, this.ciudadano_id, 'poder').subscribe( res => {
          this.data = res;
          console.log('data:');
          console.log(this.data);
        });
      }
      /* End archivo poder */
      /* Archivo Licencia de construcción */
      const dataLicencia: any = new FormData();
      dataLicencia.append("name_file", this.files[0].licencia_construccion, this.files[0].licencia_construccion.name);
      //debugger
      console.log('Archivo y nombre:');
      console.log(this.files[0].licencia_construccion);
      console.log(this.files[0].licencia_construccion.name);
      this.personaDocumentoService.saveDocumento(dataLicencia, this.ciudadano_id, 'licencia_construccion').subscribe( res => {
        this.data = res;
        console.log('data:');
        console.log(this.data);
      });
      /* End archivo Archivo Licencia de construcción */
       /* Archivo Impuesto predial */
       const dataImpuesto: any = new FormData();
       dataImpuesto.append("name_file", this.files[0].impuesto_predial, this.files[0].impuesto_predial.name);
       //debugger
       console.log('Archivo y nombre:');
       console.log(this.files[0].impuesto_predial);
       console.log(this.files[0].impuesto_predial.name);
       this.personaDocumentoService.saveDocumento(dataImpuesto, this.ciudadano_id, 'impuesto_predial').subscribe( res => {
         this.data = res;
         console.log('data:');
         console.log(this.data);
       });
       /* End archivo Impuesto predial */
       /* Archivo Certificado nomenclatura */
       const dataNomenclatura: any = new FormData();
       dataNomenclatura.append("name_file", this.files[0].certificado_nomenclatura, this.files[0].certificado_nomenclatura.name);
       //debugger
       console.log('Archivo y nombre:');
       console.log(this.files[0].certificado_nomenclatura);
       console.log(this.files[0].certificado_nomenclatura.name);
       this.personaDocumentoService.saveDocumento(dataNomenclatura, this.ciudadano_id, 'certificado_nomenclatura').subscribe( res => {
         this.data = res;
         console.log('data:');
         console.log(this.data);
       });
       /* End archivo Certificado nomenclatura */

        /* Almacenamiento información predio */ 
      this.asignacionService.saveSolicitudAsignacion(this.form.value).then((data)=> {
        if(data!==undefined && data.barrioId>0) {
          /* Info predio */
            localStorage.setItem('numeroPredial', data.numero_predial); 
            //localStorage.setItem('barrio', data.barrio_id);
            /* End info predio */
        } 
    });
    /* End Almacenamiento información predio */ 

    /* Almacenamiento instancia proceso */
      this.instancia.saveInstanciaProceso(this.form.value).then((data)=>{
        if(data!==undefined){
          console.log('Instancia proceso');
          console.log(data);
        }
      });
    /* End Almacenamiento instancia proceso */
    
        this.toastService.success('Su registro fué satisfactorio.','Éxito');
        this.updateService.sendUpdate("update");
        this.router.navigateByUrl('', {'replaceUrl': true });
        
        /* Generar pdf solicitud asignación */ 
      this.asignacionPdf.generarDocumento(this.form.value, this.ciudadano_id).then((data)=>{
        if(data!==undefined){
          this.data = data;
          console.log('Pdf');
          console.log(this.data);
        }
      });
    /* End Generar pdf solicitud asignación */
    }
    else{
      alert('Completa todos los campos')
    }
  }  

  getErrorMessage(field: string): string{
    let message;
    let getCampo = this.form.get(field);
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
    return ((this.form.get(field).touched || this.form.get(field).dirty) 
    && !this.form.get(field).valid)
  }

  radioChangeHandler(event: any){
    //this.selectedZona = event.target.value;
    let activo;
    activo = event.target.value;
    if(activo == 'on'){
      this.form.controls['barrioId'].enable();
      if(this.selectedZona == 'Urbano'){
      /* Consulta lista de barrios */
        this.barrio.getBarriosUrbano().then( (data: any) => {
          this.barrios = data;
        });
      }
      if(this.selectedZona == 'Rural'){
        /* Consulta lista de barrios */
        this.barrio.getBarriosRural().then( (data: any) => {
          this.barrios = data;
        });
      }
    }
  }
  selectedChangeBarrio(event: any){
    this.selectedBarrio = event.target.value;
  }

}
