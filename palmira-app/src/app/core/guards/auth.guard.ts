import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanLoad, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanLoad, CanActivate {

    constructor(private router: Router, public toastService: ToastrService) {
    }

    canLoad() {
        const isAuthenticated = !!(+localStorage.getItem('isAuthenticated'));
        if (isAuthenticated) {
            return true;
        } else {
            const navigation = this.router.getCurrentNavigation();
            let url = '/';
            if (navigation) {
                url = navigation.extractedUrl.toString();
            }
            this.router.navigate(['/login/url']);
            return false;
        }
    }

    canActivate(
        route: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
        
        const isAuthenticated = !!(+localStorage.getItem('isAuthenticated'));
        let permissions_assigned = null;
        if(localStorage.getItem('permissions')!==null) {
            permissions_assigned = localStorage.getItem('permissions').split(',');
        }
        let permissions_authorized = route.data.permissions as Array<string>;
        let permissionLocated = false;
        if(permissions_authorized!==undefined && permissions_assigned!==null) {
            permissions_authorized.forEach(permission_auth => {
                permissions_assigned.forEach(permission_asg => {
                    if(permission_auth==permission_asg) {
                        permissionLocated = true;
                    }
                })
            });
        }        
        if (isAuthenticated) {
            if(permissionLocated==false) {
                this.toastService.error('Usted no tiene permisos para acceder a este recurso. ', 'Error');
                this.router.navigate(['/']);
            } else {
                return true;
            }
        }
        else {
            const navigation = this.router.getCurrentNavigation();
            let url = '/';
            if (navigation) {
                url = navigation.extractedUrl.toString();
            }
            var arrayEntorno = url.split('/');
            if (arrayEntorno[1] == 'funcionario') {
                this.router.navigate(['/funcionario/iniciar-sesion'], { queryParams: { returnto: url } });
            } else {
                this.router.navigate(['/iniciar-sesion'], { queryParams: { returnto: url } });
            }
            return false;
        }
    }


}
