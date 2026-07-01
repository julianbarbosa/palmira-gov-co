import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProcesoService } from '../../../../../core/services/proceso.service';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.scss']
})
export class FormularioComponent implements OnInit {
  id;
  nombre_campo = '';
  descripcion_campo = '';
  obligatoriedad = 'required'
  size_campo = null;
  tipo_campo = null;
  array_campos = [];
  editable = true;
  objeto;

  constructor(private route:ActivatedRoute, private procesoService: ProcesoService) { }

  ngOnInit(): void { 
    this.id = this.route.snapshot.paramMap.get('id');
    this.procesoService.getProceso(this.id).then(res => {
      var array1 = [];
      var array2 = [];
      if(res.formulario){
        this.editable = false;
        array1 = res.formulario.split('},')
        array1.forEach(element => {
          if(element == array1[array1.length-1]){
            array2.push(JSON.parse(element))
          } else {
            array2.push(JSON.parse(element+'}'))
          }
        });
        this.array_campos = array2;
      }else{
        this.editable = true;
      }
    })
  }

  agregarCampo ( ) {
    if(this.nombre_campo != '' && this.nombre_campo.length > 2 && this.size_campo != null && this.tipo_campo != null) {
      this.array_campos.push(
        {
          'nombre_campo' : this.nombre_campo,
          'size_campo' : this.size_campo,
          'tipo_campo': this.tipo_campo,
          'descripcion_campo' : this.descripcion_campo,
          'obligatoriedad' : this.obligatoriedad
        }
      )
      this.nombre_campo = '';
      this.size_campo = null;
      this.tipo_campo = null;
      this.descripcion_campo = '';
      this.obligatoriedad = 'required';
    }
    
  }

  almacenar() {
    var prueba = [];
    this.array_campos.forEach(element => {
      prueba.push(JSON.stringify(element))
    });
    this.procesoService.almacenarFormulario({
      'tramite_id':this.id,
      'formulario':prueba.toString()
    }).subscribe(res => { })
    
  }

  cambiarPosicion(index, direccion) {
    var variable;
    console.log('indes: '+index, 'posicion: '+direccion);
    
    switch (direccion) {
      case 'subir':
          variable = this.array_campos[index-1];
          this.array_campos[index-1] = this.array_campos[index];
          this.array_campos[index] = variable;
        break;
      case 'bajar':
        variable = this.array_campos[index+1];
        this.array_campos[index+1] = this.array_campos[index];
        this.array_campos[index] = variable;
        break;
    }
  }

  eliminar(index) {
    this.array_campos.splice(index, 1)
  }

  editar(index) {
    this.nombre_campo = this.array_campos[index].nombre_campo;
    this.descripcion_campo = this.array_campos[index].descripcion_campo;
    this.size_campo = this.array_campos[index].size_campo;
    this.tipo_campo = this.array_campos[index].tipo_campo;
    this.obligatoriedad = this.array_campos[index].obligatoriedad;

    this.array_campos.splice(index, 1);
  }

}
