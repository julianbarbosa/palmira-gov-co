import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PersonaService } from 'src/app/core/services/persona.service';
import { PersonaDocumentoService } from 'src/app/core/services/personaDocumento.service';
import { PredioService } from 'src/app/core/services/predio.service';
import { UpdateService } from 'src/app/core/services/update.service';
import { BarrioService } from 'src/app/core/services/barrio.service';

@Component({
  selector: 'app-revision-estratificacion',
  templateUrl: './revision-estratificacion.component.html',
  styleUrls: ['./revision-estratificacion.component.scss']
})
export class RevisionEstratificacionComponent implements OnInit {

  selectedZona: string = ''
  selectedBarrio: string = ''

  list_zona: any = [
    'Urbano',
    'Rural'
  ] 
  list_estrato: any = [
    1, 2 , 3, 4, 5, 6
  ]
  barrios = []
  files: any;
  data: any;
  form: FormGroup;
  ciudadano_id = '';

  constructor(private personaService: PersonaService, private predioService: PredioService,
    private personaDocumentoService: PersonaDocumentoService,
    private toastService: ToastrService, private updateService: UpdateService, private router: Router,
    private barrio: BarrioService, private fb:FormBuilder) { 
  }

  createForm(){
    this.form = this.fb.group({
      /* Info ciudadano */
      nombre: localStorage.getItem('user_nombre'),
      apellido: localStorage.getItem('user_apellido'),
      identificacion: localStorage.getItem('ciudadano_id'),
      tipoIdentificacionId: 1,
      fechaNacimiento: "2000-03-25",
      correoElectronico: localStorage.getItem('user_email'),
      sexoId: "femenino",
      direccion: [localStorage.getItem('user_direccion'), Validators.required],
      tel_fijo: [null,[Validators.pattern(/^[0-9]+$/), Validators.minLength(7)]],
      telefonoMovil: [localStorage.getItem('user_telefono'), [Validators.pattern(/^[0-9]+$/), Validators.minLength(10), Validators.required]],
      /* End info ciudadano */
      /* Datos predio */
      numeroPredial: ['', [Validators.pattern(/^[0-9]+$/), Validators.minLength(15), 
      Validators.maxLength(15), Validators.required]],
      manzana: null,
      barrioId: ['Seleccione el barrio o Corregimiento', Validators.required],
      latitud: null,
      longitud: null,
      matricula: null,
      predialLocal: null,
      direccionPredio: ['', Validators.required],
      zona: ['', Validators.required],
      estrato: ['', Validators.required],
      /* End datos predio */
      tipoDocumentoId: 1,
      personaId: null, // No deja con id user ni id ciudadano
      name_file: [null, Validators.required],
    });
  }

  ngOnInit(): void {
    this.createForm();
    /* Consulta lista de barrios */
    this.barrio.getBarrios().then( (data: any) => {
      this.barrios = data;
    })
  }

  get f(){
    return this.form.controls;
  }

  onFileSelected(event){
    //name_file: event.target.files[0];
    this.files = event.target.files[0];
    console.log(this.files);
    //let cc;
    console.log(event);
   /* let title = event.target.title;
    if("fotocopia_cc" == title){
      localStorage.setItem('fotocopia_cc', event.target.files[0].name);
      //this.selectedFile = event.target.files[0];
      //this.nombre_cedula.nombre = event.target.files[0].name;
      //return this.nombre_cedula;
      //this.nombre_cedula = event.target.files[0].name
    }
    if("poder" == title){
      localStorage.setItem('poder', event.target.files[0].name);
      //this.nombre_poder = event.target.files[0].name
    }
    if("licencia_construccion" == title){
      localStorage.setItem('licencia_construccion', event.target.files[0].name);
      //this.nombre_licencia = event.target.files[0].name
    }
    if("impuesto_predial" == title){
      localStorage.setItem('impuesto_predial', event.target.files[0].name);
      //this.nombre_impuesto = event.target.files[0].name
    }
    if("certificado_nomenclatura" == title){
      localStorage.setItem('certificado_nomenclatura', event.target.files[0].name);
      //this.nombre_nomenclatura = event.target.files[0].name
    }
    */
  }

  guardar(){
    if(this.form.valid){
      this.ciudadano_id = localStorage.getItem('persona_id');
      //alert('Se ha guardado correctamente')
      const formData = new FormData();
      formData.append("name_file", this.files, this.files.name);
      //debugger
      console.log('Archivo y nombre:');
      console.log(this.files);
      console.log(this.files.name);
      console.log(formData);
      this.personaDocumentoService.saveDocumento(formData, this.ciudadano_id, 'fotocopia_cc').subscribe( res => {
        this.data = res;
        console.log('data:');
        console.log(this.data);
      });
      /*this.personaDocumentoService.saveDocumento(formData).then((data)=>{
        this.data = data;
        console.log('data:');
        console.log(this.data);
      });*/
      this.personaService.updatePersona(this.form.value, 3).then((data)=>{
        if(data!==undefined){
          console.log('data persona: ');
          console.log(data);
          //localStorage.setItem('user_nombre', data.user.nombre);
          //localStorage.setItem('ciudadano_id', data.user.ciudadano_id);
          localStorage.setItem('user_direccion', data.direccion);
          localStorage.setItem('user_telefono', data.telefono);
          //localStorage.setItem('telefonoMovil', data.telefonoMovil);
        }
      });
      this.predioService.savePredio(this.form.value).then((data)=> {
        if(data!==undefined && data.barrioId>0) {
          //localStorage.setItem('isAuthenticated', '1'); 
          /* Info predio */
            //console.log("Data: "+data.numeroPredial);
            localStorage.setItem('numeroPredial', data.numero_predial); 
            localStorage.setItem('manzana', data.manzana);
            localStorage.setItem('barrio', data.barrio_id);
            //localStorage.setItem('barrio', data.barrioId);
            localStorage.setItem('latitud', data.latitud);
            localStorage.setItem('longitud', data.longitud);
            localStorage.setItem('matricula', data.matricula);
            localStorage.setItem('predial_local', data.predial_local);
            /* End info predio */
        } 
    });
        this.toastService.success('Su registro fué satisfactorio.','Éxito');
        this.updateService.sendUpdate("update");
        this.router.navigateByUrl('', {'replaceUrl': true });
        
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
    this.selectedZona = event.target.value;
  }
  selectedChangeBarrio(event: any){
    this.selectedBarrio = event.target.value;
  }

}
