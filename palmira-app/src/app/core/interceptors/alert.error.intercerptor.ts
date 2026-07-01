import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { catchError, map } from 'rxjs/operators';
import { EMPTY, Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class AlertErrorInterceptor implements HttpInterceptor {

    constructor(private auth: AuthService, public toastService: ToastrService) { }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(req).pipe(
            map((event: HttpResponse<any>) => {
                if(event.body!==undefined && event.body.success==true) {
                    let msg = event.body.msg!==undefined ? event.body.msg : 'Hecho';
                    this.toastService.success('Hecho', msg);
                    return event;
                }
                return event;
            }),
            catchError((error: HttpErrorResponse) => {
                if(error == undefined || error.error == undefined) {
                    this.toastService.error('Error indefinido', 'Error');
                } else if(error.error.message) {
                    this.toastService.error(error.error.message, 'Error');
                } else if (error.status == 401) {
                    this.toastService.error('Este es un error 401','Error');
                }
                else if (error.status == 404) {
                    this.toastService.error('Este es un error 404','Error');
                }
                else if (error.status == 0) {
                    this.toastService.error('Este es un error desconocido','Error');
                } else{
                   // do nothing
                }
                return EMPTY;
            })
        )
    }
    handleError(handleError: any): Observable<never> {
        throw new Error('Method not implemented.');
    }
}
