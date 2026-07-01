import { Component } from '@angular/core';
import { Subscription } from 'rxjs/internal/Subscription';
import { AuthService } from '../services/auth.service';
import { UpdateService } from '../services/update.service';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
})
export class HeaderComponent {

    // @Input() authService: AuthService;
    
    isAuthenticated: string = null;
    user_nombre: string = null;
    messageReceived: any;
    private subscriptionName: Subscription;

    constructor(private authService: AuthService, private updateService: UpdateService) {
        
        this.subscriptionName= this.updateService.getUpdate().subscribe
             (message => { 
                this.isAuthenticated = localStorage.getItem('isAuthenticated'); 
                this.user_nombre = localStorage.getItem('user_nombre'); 
            });
        this.isAuthenticated = localStorage.getItem('isAuthenticated');
        this.user_nombre = localStorage.getItem('user_nombre');
    }

    logout() {
        this.authService.logout();
    }

}
