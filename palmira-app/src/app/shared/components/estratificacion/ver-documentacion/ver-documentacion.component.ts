import { Component, Input, OnInit } from '@angular/core';
import { EstratificacionService } from '../../../../core/services/estratificacion.service';
import { environment } from '../../../../../environments/environment.prod';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-ver-documentacion',
  templateUrl: './ver-documentacion.component.html',
  styleUrls: ['./ver-documentacion.component.scss']
})
export class VerDocumentacionComponent implements OnInit {
  @Input() cantidad = 3;
  @Input() instancia_id = 3;
  constructor(private estratificacionService: EstratificacionService, private authService: AuthService) { }

  ngOnInit(): void {
  }

  verDocumento(documento) {
    // this.estratificacionService.descargarDocumentacion({'tipo_documento':documento, 'instancia_id': this.instancia_id}).subscribe(async res => {
    //   window.open(URL.createObjectURL(new Blob(res)));
    // })
    console.log(this.instancia_id)
    fetch(environment.base + 'estratificacion/download', {
      headers: { 'Authorization': 'Bearer ' + this.authService.getAuthorizationToken() },
      method: "POST",
      body: JSON.stringify({'tipo_documento':documento, 'instancia_id': this.instancia_id}),
  })
  .then(async response => {
      var contentType = response.headers.get("Content-Type");
      window.open(URL.createObjectURL(await response.blob()), "_blank");
      // if (contentType == 'application/pdf') {
      // }
  });
  }


}
