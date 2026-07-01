import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DominioService } from '../../../../../core/services/dominio.service';
import { IndicadorService } from '../../../../../core/services/indicador.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DependenciaService } from '../../../../../core/services/dependencia.service';

@Component({
  selector: 'app-indicador-crear',
  templateUrl: './indicador-crear.component.html',
  styleUrls: ['./indicador-crear.component.scss']
})
export class IndicadorCrearComponent implements OnInit {
  public array_datos_variables = [];
  public array_dependencias = [];
  public array_desagregacion_geografica = [];
  public array_nombres_variables = [];
  public array_opciones = [];
  public array_periodicidad = [];
  public array_sectores = [];
  public array_unidad_medida = [];
  public array_tipo_grafico = [];
  public cambiar_index;
  public datos_editar;
  public datos_variables = '';
  public estado_agregar = false;
  public estado_editar = false;
  public nombres_variables = '';
  public position_stepper = 1;
  public submitted: boolean = false;


  constructor(private dependenciaService: DependenciaService, public toastService: ToastrService, private _fb: FormBuilder, private modal: NgbModal, private dominioServices: DominioService, private indicadorService: IndicadorService, private router: Router) { }

  ngOnInit(): void {
    this.dependenciaService.getByRole('creacion_indicador').then(res => {
      this.array_dependencias = res
    }) ;
   
    this.dominioServices.get('indicador-sector').then(res => {
      this.array_sectores = res
    })
    this.dominioServices.get('indicador-unidad-medida').then(res => {
      this.array_unidad_medida = res
    })
    this.dominioServices.get('indicador-periodicidad').then(res => {
      this.array_periodicidad = res
    })
    this.dominioServices.get('indicador-tipo-grafico').then(res => {
      this.array_tipo_grafico = res
    })
    this.dominioServices.get('indicador-desagregacion-geografica').then(res => {
      this.array_desagregacion_geografica = res
    })
  }


  form: FormGroup = this._fb.group({
    nombre: [null, Validators.required],
    sigla: [null, Validators.pattern('[A-Z]*')],   
    sector: [null, Validators.required],   
    definicion_concepto: [null, Validators.required],
    unidad_medida: [null, Validators.required],
    tematica: [null, Validators.required],   
    linea_base: [null],
    periodicidad: [null, Validators.required],
    metodologia: [null, Validators.required],
    formula: [null, Validators.required],
    marco_temporal: [null, Validators.required],
    meta: [null],
    desagregacion_geografica: [null, Validators.required],
    dependencia: [null, Validators.required],
    tipo_grafico: [null, Validators.required],
  })

  changeStepper(num: number) {
    console.log("num="+num);
    this.submitted = true;
    if ((num == 1 || num == -1) && !this.form.invalid) {
      console.info("entro a condicional");
      this.position_stepper += num;
      window.scrollTo(0, 0);
      console.log("final");
    }
  }

  almacenar() {
    this.indicadorService.save({ 'indicador': this.form.value, 'variable_indicador': this.array_nombres_variables }).subscribe(res => {
      this.array_nombres_variables = [];
      this.reiniciar();
      this.position_stepper = 1;
      this.form.reset();
      this.submitted = false;
      // this.router.navigate(['funcionario/planeacion/indicador/listar']);
    })
  }

  crearVariable(estado) {
    switch (estado) {
      case 'datos':
        var conta = 0;
        this.array_datos_variables.forEach(item => {
          item.nombre == this.datos_variables ? conta++ : conta;
        });
        if (conta == 0) {
          this.array_datos_variables.push({ 'nombre': this.datos_variables })
          this.datos_variables = '';
        } else {
          this.toastService.error('No se puede almacenar, ya existe', 'Error');
          this.datos_variables = '';
        }
        break;
      case 'agregar':
        this.array_nombres_variables.push({ 'nombre': this.nombres_variables, 'datos_variables': this.array_datos_variables });
        this.nombres_variables = '';
        this.array_datos_variables = [];
        break;
    }
  }

  eliminar(estado, index) {
    switch (estado) {
      case 'datos':
        this.array_datos_variables.splice(index, 1);
        break;
      case 'variables':
        this.array_nombres_variables.splice(index, 1);
        break;
    }
  }

  abrir(index, text) {
    if (index != null) {
      this.datos_editar = this.array_nombres_variables[index];
      this.array_datos_variables = this.array_nombres_variables[index].datos_variables.slice();
      this.nombres_variables = this.array_nombres_variables[index].nombre;
      this.cambiar_index = index;
    } else {
      if (text == 'no_borrar') {
        this.array_nombres_variables[this.cambiar_index] = this.datos_editar
        this.reiniciar();
      } else if (text == 'borrar') {
        this.array_nombres_variables[this.cambiar_index] = { 'nombre': this.nombres_variables, 'datos_variables': this.array_datos_variables }
        this.reiniciar();
      }
    }
  }

  reiniciar() {
    this.nombres_variables = '';
    this.datos_variables = '';
    this.array_datos_variables = [];
  }

  escribiendo() {
    if (this.nombres_variables.length > 2) {
      this.indicadorService.getVariable({ 'name': this.nombres_variables, 'estado': false }).subscribe(res => {
        this.array_opciones = res;
      })
    }
  }

  consultarOpcionesVariables() {
    this.estado_editar = false
    this.array_datos_variables = [];
    this.indicadorService.getVariable({ 'name': this.nombres_variables, 'estado': true }).subscribe(res => {
      this.array_datos_variables = res;
    })
    var contaa = 0;
    this.array_nombres_variables.forEach(item => {
      item.nombre == this.nombres_variables ? contaa++ : contaa;
    });
    if (contaa > 0) {
      this.modal.dismissAll();
      this.nombres_variables = '';
      this.toastService.error('No se puede almacenar, nombre de variable ya existente', 'Error');
    }
  }

  bajar(index) {
    var ordenar = this.array_datos_variables[index + 1];
    this.array_datos_variables[index + 1] = this.array_datos_variables[index];
    this.array_datos_variables[index] = ordenar;
  }

  clear() {
    this.form.reset();
    this.array_nombres_variables = []
    window.scrollTo(0, 0);
  //  this.router.navigate(['funcionario/planeacion/indicador/listar']);
  }

  consultarExistenciaIndicadorSiglas(caso) {
    switch (caso) {
      case 'uno':
        if(this.form.value.nombre.length > 2) {
          this.indicadorService.existeIndicadorSiglas({'tipo': 'nombre', 'nombre': this.form.value.nombre}).subscribe( res => {
            if(res['mensaje'] == 'existe') {
              this.toastService.error('El indicador con nombre '+this.form.value.nombre+' ya existe', 'Error');
            }
          })
        }
      break;
      case 'dos':
        this.indicadorService.existeIndicadorSiglas({'tipo': 'sigla', 'nombre': this.form.value.sigla}).subscribe( res => {
          if(res['mensaje'] == 'existe') {
            this.toastService.error('Las siglas '+ this.form.value.sigla +' ya estan siendo utilizadas', 'Error');
          }
        })
      break;
    }
  }
}


