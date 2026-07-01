import { Component, OnInit } from '@angular/core';
import { EstratificacionService } from '../../../../core/services/estratificacion.service';
import { environment } from '../../../../../environments/environment.prod';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-estratificacion-asignacion',
  templateUrl: './estratificacion-asignacion.component.html',
  styleUrls: ['./estratificacion-asignacion.component.scss']
})
export class EstratificacionAsignacionComponent implements OnInit {

  constructor(private estratificacionService: EstratificacionService, private authService: AuthService,  public toastService: ToastrService, private route: ActivatedRoute) { }
  enviar = true;
  instancia_id = null;
  mostrat_todo=true;
  formulario1
  formulario2
  estado_formularios=[false, false]

  ngOnInit(): void { }

  validarFormText(form1) {
    this.estado_formularios[0] = form1.estado
    if(form1.estado) {
      if(this.estado_formularios[0] && this.estado_formularios[1]) {
        this.enviar = false
        this.formulario1 = form1.formulario
      } else {
        this.enviar = true
      }
    } else {
      this.enviar = true
    }
  }

  validarFormDocuments(form2) {
    this.estado_formularios[1] = form2.estado
    if (form2.estado) {
      if(this.estado_formularios[0] && this.estado_formularios[1]){ 
        this.enviar = false
        this.formulario2 = form2.formulario
      } else {
        this.enviar = true
      }
    } else {
      this.enviar = true
    }
  }

  almacenar() {
    setTimeout(() => {
      var objeto = Object.assign(this.formulario1, this.formulario2)
      this.estratificacionService.save(objeto).subscribe( res => {
        if(res.mensaje == 'Almacenado correctamente') {
          // fetch(environment.base + 'estratificacion/documento/' + res.instancia_id, {
          //     headers: { 'Authorization': 'Bearer ' + this.authService.getAuthorizationToken() },
          //     method: "GET",
          // })
          // .then(async response => {
          //     var contentType = response.headers.get("Content-Type");
          //     if (contentType == 'application/pdf') {
          //         window.open(URL.createObjectURL(await response.blob()), "_blank");
          //     }
          // });
          // location.reload();
        } else {
          this.toastService.error(res.mensaje, 'Error');
        }
      })
    }, 300);
  }
}
