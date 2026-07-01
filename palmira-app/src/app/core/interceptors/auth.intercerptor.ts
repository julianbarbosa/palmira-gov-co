import { HttpErrorResponse, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class AuthInterceptor implements HttpInterceptor {

    constructor(private auth: AuthService) { }

    intercept(req: HttpRequest<any>, next: HttpHandler) {
        const authToken = this.auth.getAuthorizationToken();
        if(authToken!==null &&authToken!==undefined) {
            const authReq = req.clone({
                headers: req.headers.set('Authorization-x', "Bearer "+authToken).set('Authorization', "Bearer "+authToken).set('Content-type', 'application/json').set('Accept', 'application/json')
            });
            return next.handle(authReq);
        } else {
            const authReq = req.clone({
                headers: req.headers.set('Content-type', 'application/json')
            });
            return next.handle(authReq);
        }
    }
}
