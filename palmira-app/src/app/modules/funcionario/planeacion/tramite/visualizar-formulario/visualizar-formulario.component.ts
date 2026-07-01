import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProcesoService } from '../../../../../core/services/proceso.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-visualizar-formulario',
  templateUrl: './visualizar-formulario.component.html',
  styleUrls: ['./visualizar-formulario.component.scss']
})
export class VisualizarFormularioComponent implements OnInit {

  id;
  formJson = null;
  permiso;
  ver_formulario2 = false;
  stteper;
  form1 = null;
  submitted = false

  constructor(private _fb: FormBuilder,private route: ActivatedRoute, private procesoService: ProcesoService) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.permiso = this.userHasPermission('funcionario');
    if (this.permiso) {
      this.form1 = this._fb.group({
        identificacion: ['', Validators.required],
        tipo_identificacion: ['', Validators.required],
        nombre: ['', Validators.required],
        apellido: ['', Validators.required],
        telefono: ['', Validators.required],
        email: ['', Validators.required],
        direccion: ['', Validators.required],
        barrio: ['', Validators.required],
      });
      this.stteper = 1;
    } else {
      this.ver_formulario2 = true
      this.stteper = 2;
    }
    var array1 = [];
    var array2 = [];
    this.procesoService.getProceso(this.id).then(res => {
      array1 = res.formulario.split('},')
      array1.forEach(element => {
        if (element == array1[array1.length - 1]) {
          array2.push(JSON.parse(element))
        } else {
          array2.push(JSON.parse(element + '}'))
        }
      });
      this.formJson = array2;
    })
  }

  siguiente() {
    console.log(this.form1.value);
    this.stteper = 2;
    this.ver_formulario2 = true
  }

  userHasPermission(permission: string) {
    let permissions_assigned = [];
    let access = false;
    if (localStorage.getItem('permissions') !== null) {
      permissions_assigned = localStorage.getItem('permissions').split(',');
    }
    permissions_assigned.forEach(permission_asg => {
      if (permission == permission_asg) {
        access = true;
      }
    })
    return access;
  }
}
