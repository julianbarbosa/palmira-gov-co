import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { UpdateService } from 'src/app/core/services/update.service';

@Component({
    selector: 'app-iniciar-sesion',
    templateUrl: './iniciar-sesion.component.html',
    styleUrls: ['./iniciar-sesion.component.scss']
})
export class IniciarSesionComponent implements OnInit {

    loginForm: FormGroup;

    constructor(private authService: AuthService, private router: Router, private updateService: UpdateService, private route: ActivatedRoute) { 
    }

    ngOnInit(): void {
        this.loginForm = new FormGroup({
            email: new FormControl(null),
            password: new FormControl(null)
        });
    }

    login() {
        this.authService.login(this.loginForm.value).then((data: any) => {
            localStorage.setItem('isAuthenticated', '1'); 
            localStorage.setItem('username', data.email); 
            localStorage.setItem('token', data.access_token);
            localStorage.setItem('user_id', data.user.id);
            localStorage.setItem('persona_id', data.user.persona_id);
            localStorage.setItem('user_nombre', data.user.nombre);
            localStorage.setItem('user_apellido', data.user.apellido);
            localStorage.setItem('user_direccion', data.user.direccion);
            localStorage.setItem('user_telefono', data.user.telefono);
            localStorage.setItem('user_email', data.user.email);
            localStorage.setItem('permissions', data.permissions); 
            this.updateService.sendUpdate("update");
            var returnto = this.route.snapshot.queryParamMap.get('returnto');
            if(returnto == null) {
                console.log("return null")
                if(this.userHasPermission('funcionario')){
                    returnto = '/funcionario';
                }                 
            }
            this.router.navigateByUrl(returnto, {'replaceUrl': true });
        }); 
    }
    
    userHasPermission(permission: string) {        
        let permissions_assigned = [];
        let access = false;
        console.info("permissions=>",localStorage.getItem('permissions'));
        if(localStorage.getItem('permissions')!==null) {
            permissions_assigned = localStorage.getItem('permissions').split(',');
        }
        permissions_assigned.forEach(permission_asg => {
            console.log("assigned=>"+permission_asg);
            if(permission==permission_asg) {
                access = true;
            }
        })
        return access;
    }
}
