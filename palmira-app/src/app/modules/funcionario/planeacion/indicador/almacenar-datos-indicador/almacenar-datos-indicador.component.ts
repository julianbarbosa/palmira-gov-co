import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IndicadorService } from '../../../../../core/services/indicador.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { environment } from 'src/environments/environment';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-almacenar-datos-indicador',
  templateUrl: './almacenar-datos-indicador.component.html',
  styleUrls: ['./almacenar-datos-indicador.component.scss']
})
export class AlmacenarDatosIndicadorComponent implements OnInit {
  public datos_indicador = {'nombre': '', 'codigo': null};
  public array_ciclos = [];
  public years = [];
  public submitted = false;
  public id;
  constructor(private router: Router,
              private activatedRoute: ActivatedRoute, 
              private indicadorServices: IndicadorService, 
              private _fB: FormBuilder,
              private authService: AuthService) { }

  form: FormGroup = this._fB.group({
    indicador_id: [null, Validators.required],
    year: [null, Validators.required],
    ciclo: [null],
    fuente_datos: [null, Validators.required],
    archivo_formulario: [null, Validators.required]
  })

  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.paramMap.get('id')
    this.form.controls['indicador_id'].setValue(this.id);
    var year = new Date().getFullYear();
    for (let i = year - 1; i > 2004; i--) {
      this.years.push({'id': i, 'nombre': i})
    }
    this.indicadorServices.consultarIngresoDatosIndicador({'id':this.id}).subscribe( res => {
      console.log(res);
      var arrayYears = [];
      var index = 0;
      for (let i = 0; i < this.years.length; i++) {
        for (let j = 0; j < Object.keys(res).length; j++ ) {
          if(res[j].fecha == parseInt(this.years[i-index].nombre)) {
            this.years.splice(i-index, 1)
            index++;
            console.log(this.years[i-index], res[j])
          }
        }
      }
      console.log(this.years);
      
    })
    this.indicadorServices.obtenerIndicadorDependencia({'id': this.id}).subscribe( res => {
      this.datos_indicador = res[0];
      this.array_ciclos = res['tiempos'];
    })
  }

  almacenar() {
    this.submitted = true;
    if(this.form.valid) {
      this.indicadorServices.ingresoIndicadorOpcion(this.form.value).subscribe( res => {
        console.log(res);
      })
    }
  }

  cancelar() {
    this.form.reset();
    window.scrollTo(0, 0);
    this.router.navigate(['funcionario/planeacion/indicador/listar']);
  }

  descargarArchivo() {
    fetch(environment.base + 'indicador/descargar-ejemplo/'+this.id, {
        headers: { 'Authorization': 'Bearer ' + this.authService.getAuthorizationToken() },
        method: "GET" 
    })
    .then(async response => {
      var link=document.createElement('a');
      link.href=window.URL.createObjectURL(await response.blob());
      link.download="example.csv";
      link.click();
    });
  }

}
